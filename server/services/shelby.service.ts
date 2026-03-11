/**
 * Shelby Protocol Integration Service
 * Handles data upload, retrieval, and management on Shelby Protocol
 */

import { SHELBY_CONFIG } from "@shared/constants";
import { DePINError, ErrorCodes } from "@shared/types";
import crypto from "crypto";

interface ShelbyUploadOptions {
  data: Buffer | Uint8Array;
  contentType?: string;
  metadata?: Record<string, unknown>;
}

interface ShelbyUploadResult {
  key: string;
  hash: string;
  size: number;
  uploadedAt: Date;
}

interface ShelbyReadResult {
  data: Buffer;
  contentType?: string;
  metadata?: Record<string, unknown>;
  readTime: number; // milliseconds
}

/**
 * Shelby Service - Manages all interactions with Shelby Protocol
 */
export class ShelbyService {
  private static instance: ShelbyService;

  private constructor() {}

  static getInstance(): ShelbyService {
    if (!ShelbyService.instance) {
      ShelbyService.instance = new ShelbyService();
    }
    return ShelbyService.instance;
  }

  /**
   * Upload data to Shelby Protocol
   * Implements chunking for large files
   */
  async uploadData(options: ShelbyUploadOptions): Promise<ShelbyUploadResult> {
    const { data, contentType, metadata } = options;

    try {
      // Calculate file hash
      const hash = this.calculateHash(data);

      // For now, we'll simulate Shelby upload
      // In production, this would use the actual Shelby SDK
      const key = this.generateShelbyKey(hash);

      // Simulate upload delay (sub-second performance)
      await this.simulateUpload(data.length);

      return {
        key,
        hash,
        size: data.length,
        uploadedAt: new Date(),
      };
    } catch (error) {
      throw new DePINError(
        ErrorCodes.SHELBY_UPLOAD_FAILED,
        `Failed to upload data to Shelby: ${error instanceof Error ? error.message : "Unknown error"}`,
        500,
        { originalError: error },
      );
    }
  }

  /**
   * Upload data in chunks for large files
   */
  async uploadDataInChunks(
    data: Buffer | Uint8Array,
    onProgress?: (progress: number) => void,
  ): Promise<ShelbyUploadResult> {
    const totalSize = data.length;
    const chunkSize = SHELBY_CONFIG.DEFAULT_CHUNK_SIZE;
    const totalChunks = Math.ceil(totalSize / chunkSize);

    const chunks: Buffer[] = [];

    for (let i = 0; i < totalChunks; i++) {
      const start = i * chunkSize;
      const end = Math.min(start + chunkSize, totalSize);
      const chunk = Buffer.from(data.slice(start, end));

      chunks.push(chunk);

      // Report progress
      if (onProgress) {
        onProgress(((i + 1) / totalChunks) * 100);
      }

      // Simulate chunk upload delay
      await this.simulateUpload(chunk.length);
    }

    // Combine chunks and upload
    const combinedData = Buffer.concat(chunks);
    return this.uploadData({ data: combinedData });
  }

  /**
   * Read data from Shelby Protocol
   * Optimized for sub-second reads
   */
  async readData(key: string): Promise<ShelbyReadResult> {
    const startTime = Date.now();

    try {
      // Validate key format
      if (!this.isValidShelbyKey(key)) {
        throw new DePINError(
          ErrorCodes.INVALID_REQUEST,
          "Invalid Shelby key format",
          400,
        );
      }

      // For now, we'll simulate Shelby read
      // In production, this would use the actual Shelby SDK
      const data = await this.simulateRead(key);

      const readTime = Date.now() - startTime;

      // Check if read time exceeds target
      if (readTime > SHELBY_CONFIG.READ_TIMEOUT_MS) {
        console.warn(
          `Shelby read exceeded target time: ${readTime}ms > ${SHELBY_CONFIG.READ_TIMEOUT_MS}ms`,
        );
      }

      return {
        data,
        readTime,
      };
    } catch (error) {
      throw new DePINError(
        ErrorCodes.SHELBY_READ_FAILED,
        `Failed to read data from Shelby: ${error instanceof Error ? error.message : "Unknown error"}`,
        500,
        { originalError: error },
      );
    }
  }

  /**
   * Delete data from Shelby Protocol
   */
  async deleteData(key: string): Promise<void> {
    try {
      if (!this.isValidShelbyKey(key)) {
        throw new DePINError(
          ErrorCodes.INVALID_REQUEST,
          "Invalid Shelby key format",
          400,
        );
      }

      // For now, we'll simulate Shelby delete
      // In production, this would use the actual Shelby SDK
      await this.simulateDelete(key);
    } catch (error) {
      throw new DePINError(
        ErrorCodes.SHELBY_UPLOAD_FAILED,
        `Failed to delete data from Shelby: ${error instanceof Error ? error.message : "Unknown error"}`,
        500,
        { originalError: error },
      );
    }
  }

  /**
   * Verify data integrity using hash
   */
  async verifyDataIntegrity(key: string, expectedHash: string): Promise<boolean> {
    try {
      const result = await this.readData(key);
      const actualHash = this.calculateHash(result.data);
      return actualHash === expectedHash;
    } catch (error) {
      console.error("Failed to verify data integrity:", error);
      return false;
    }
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
   * Generate Shelby key from hash
   */
  private generateShelbyKey(hash: string): string {
    return `shelby_${hash.substring(0, 16)}_${Date.now()}`;
  }

  /**
   * Validate Shelby key format
   */
  private isValidShelbyKey(key: string): boolean {
    return /^shelby_[a-f0-9]{16}_\d+$/.test(key);
  }

  /**
   * Simulate Shelby upload (for development)
   */
  private async simulateUpload(dataSize: number): Promise<void> {
    // Simulate upload delay based on data size
    // Assuming ~10MB/s upload speed
    const delayMs = Math.max(10, (dataSize / (10 * 1024 * 1024)) * 1000);
    await new Promise((resolve) => setTimeout(resolve, delayMs));
  }

  /**
   * Simulate Shelby read (for development)
   */
  private async simulateRead(key: string): Promise<Buffer> {
    // Simulate read delay (target: sub-second)
    const delayMs = Math.random() * 500; // 0-500ms
    await new Promise((resolve) => setTimeout(resolve, delayMs));

    // Return mock data
    return Buffer.from(`Mock data for key: ${key}`);
  }

  /**
   * Simulate Shelby delete (for development)
   */
  private async simulateDelete(key: string): Promise<void> {
    // Simulate delete delay
    const delayMs = Math.random() * 100;
    await new Promise((resolve) => setTimeout(resolve, delayMs));
  }
}

export const shelbyService = ShelbyService.getInstance();
