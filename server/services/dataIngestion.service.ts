/**
 * Data Ingestion Service
 * Handles receiving, validating, and processing data from DePIN devices
 */

import { nanoid } from "nanoid";
import { SHELBY_CONFIG, DATA_TYPE_CONFIG, DATA_QUALITY_THRESHOLDS } from "@shared/constants";
import { DataType, DePINError, ErrorCodes } from "@shared/types";
import { shelbyService } from "./shelby.service";
import crypto from "crypto";

interface DataIngestionInput {
  deviceId: string;
  dataType: DataType;
  data: Buffer | Uint8Array;
  quality?: number;
  metadata?: Record<string, unknown>;
}

interface DataIngestionResult {
  submissionId: string;
  shelbyKey: string;
  fileSize: number;
  fileHash: string;
  quality: number;
  uploadedAt: Date;
}

/**
 * Data Ingestion Service - Manages data reception from DePIN devices
 */
export class DataIngestionService {
  private static instance: DataIngestionService;

  private constructor() {}

  static getInstance(): DataIngestionService {
    if (!DataIngestionService.instance) {
      DataIngestionService.instance = new DataIngestionService();
    }
    return DataIngestionService.instance;
  }

  /**
   * Ingest data from a DePIN device
   */
  async ingestData(input: DataIngestionInput): Promise<DataIngestionResult> {
    const { deviceId, dataType, data, quality = 75, metadata } = input;

    try {
      // Validate device ID
      if (!deviceId || deviceId.trim().length === 0) {
        throw new DePINError(
          ErrorCodes.INVALID_REQUEST,
          "Device ID is required",
          400,
        );
      }

      // Validate data type
      if (!this.isValidDataType(dataType)) {
        throw new DePINError(
          ErrorCodes.INVALID_DATA_TYPE,
          `Invalid data type: ${dataType}`,
          400,
        );
      }

      // Validate data
      this.validateData(data, dataType);

      // Validate quality score
      this.validateQualityScore(quality);

      // Calculate file hash
      const fileHash = this.calculateHash(data);

      // Determine if data needs chunking
      const needsChunking = data.length > SHELBY_CONFIG.DEFAULT_CHUNK_SIZE;

      // Upload to Shelby
      let uploadResult;
      if (needsChunking) {
        uploadResult = await shelbyService.uploadDataInChunks(
          Buffer.from(data),
          (progress) => {
            console.log(`Upload progress for ${deviceId}: ${progress.toFixed(2)}%`);
          },
        );
      } else {
        uploadResult = await shelbyService.uploadData({
          data: Buffer.from(data),
          contentType: this.getContentType(dataType),
          metadata: {
            deviceId,
            dataType,
            ...metadata,
          },
        });
      }

      // Generate submission ID
      const submissionId = nanoid();

      return {
        submissionId,
        shelbyKey: uploadResult.key,
        fileSize: data.length,
        fileHash,
        quality,
        uploadedAt: new Date(),
      };
    } catch (error) {
      if (error instanceof DePINError) {
        throw error;
      }

      throw new DePINError(
        ErrorCodes.SHELBY_UPLOAD_FAILED,
        `Data ingestion failed: ${error instanceof Error ? error.message : "Unknown error"}`,
        500,
        { originalError: error },
      );
    }
  }

  /**
   * Validate data size against data type limits
   */
  private validateData(data: Buffer | Uint8Array, dataType: DataType): void {
    const dataSize = data.length;
    const config = DATA_TYPE_CONFIG[dataType];

    if (!config) {
      throw new DePINError(
        ErrorCodes.INVALID_DATA_TYPE,
        `Unknown data type: ${dataType}`,
        400,
      );
    }

    if (dataSize > config.maxFileSize) {
      throw new DePINError(
        ErrorCodes.INVALID_REQUEST,
        `File size exceeds maximum for ${dataType}: ${dataSize} > ${config.maxFileSize}`,
        400,
      );
    }

    if (dataSize === 0) {
      throw new DePINError(
        ErrorCodes.INVALID_REQUEST,
        "File size cannot be empty",
        400,
      );
    }
  }

  /**
   * Validate quality score
   */
  private validateQualityScore(quality: number): void {
    if (quality < 0 || quality > 100) {
      throw new DePINError(
        ErrorCodes.INVALID_REQUEST,
        "Quality score must be between 0 and 100",
        400,
      );
    }

    if (quality < DATA_QUALITY_THRESHOLDS.MINIMUM_QUALITY) {
      throw new DePINError(
        ErrorCodes.INVALID_REQUEST,
        `Quality score below minimum threshold: ${quality} < ${DATA_QUALITY_THRESHOLDS.MINIMUM_QUALITY}`,
        400,
      );
    }
  }

  /**
   * Check if data type is valid
   */
  private isValidDataType(dataType: string): dataType is DataType {
    return ["video_4k", "sensor_log", "image_360", "network_log", "raw_data"].includes(dataType);
  }

  /**
   * Get content type for data type
   */
  private getContentType(dataType: DataType): string {
    const contentTypes: Record<DataType, string> = {
      video_4k: "video/mp4",
      sensor_log: "application/json",
      image_360: "image/jpeg",
      network_log: "application/json",
      raw_data: "application/octet-stream",
    };

    return contentTypes[dataType] || "application/octet-stream";
  }

  /**
   * Calculate SHA256 hash of data
   */
  private calculateHash(data: Buffer | Uint8Array): string {
    return crypto
      .createHash("sha256")
      .update(Buffer.from(data))
      .digest("hex");
  }

  /**
   * Calculate chunk information for large files
   */
  calculateChunkInfo(fileSize: number): {
    chunkSize: number;
    totalChunks: number;
  } {
    let chunkSize = SHELBY_CONFIG.DEFAULT_CHUNK_SIZE;

    // Adjust chunk size based on file size
    if (fileSize > 1024 * 1024 * 1024) {
      // > 1GB
      chunkSize = SHELBY_CONFIG.MAX_CHUNK_SIZE;
    } else if (fileSize < 100 * 1024 * 1024) {
      // < 100MB
      chunkSize = SHELBY_CONFIG.MIN_CHUNK_SIZE;
    }

    const totalChunks = Math.ceil(fileSize / chunkSize);

    return {
      chunkSize,
      totalChunks,
    };
  }

  /**
   * Retry failed upload with exponential backoff
   */
  async retryUpload(
    input: DataIngestionInput,
    maxRetries: number = SHELBY_CONFIG.RETRY_ATTEMPTS,
  ): Promise<DataIngestionResult> {
    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await this.ingestData(input);
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
        console.warn(
          `Upload attempt ${attempt}/${maxRetries} failed for device ${input.deviceId}:`,
          lastError.message,
        );

        if (attempt < maxRetries) {
          // Exponential backoff
          const delay = SHELBY_CONFIG.RETRY_DELAY_MS * Math.pow(2, attempt - 1);
          await new Promise((resolve) => setTimeout(resolve, delay));
        }
      }
    }

    throw new DePINError(
      ErrorCodes.SHELBY_UPLOAD_FAILED,
      `Data ingestion failed after ${maxRetries} attempts: ${lastError?.message || "Unknown error"}`,
      500,
      { attempts: maxRetries },
    );
  }
}

export const dataIngestionService = DataIngestionService.getInstance();
