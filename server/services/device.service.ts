/**
 * Device Service
 * Handles device registration, management, and status tracking
 */

import { nanoid } from "nanoid";
import { DEVICE_CONFIG } from "@shared/constants";
import { DeviceType, DePINError, ErrorCodes } from "@shared/types";
import { getDb } from "../db";
import { devices, InsertDevice } from "@shared/types";

interface DeviceRegistrationInput {
  userId: number;
  deviceType: DeviceType;
  name: string;
  description?: string;
  aptosAddress: string;
  publicKey: string;
}

interface DeviceUpdateInput {
  status?: string;
  totalDataSubmitted?: number;
  totalRewardsEarned?: string;
  lastSyncTime?: Date;
}

/**
 * Device Service - Manages device registration and lifecycle
 */
export class DeviceService {
  private static instance: DeviceService;

  private constructor() {}

  static getInstance(): DeviceService {
    if (!DeviceService.instance) {
      DeviceService.instance = new DeviceService();
    }
    return DeviceService.instance;
  }

  /**
   * Register a new device
   */
  async registerDevice(input: DeviceRegistrationInput) {
    const { userId, deviceType, name, description, aptosAddress, publicKey } = input;

    try {
      // Validate device type
      if (!this.isValidDeviceType(deviceType)) {
        throw new DePINError(
          ErrorCodes.INVALID_DEVICE_TYPE,
          `Invalid device type: ${deviceType}`,
          400,
        );
      }

      // Validate Aptos address format
      if (!this.isValidAptosAddress(aptosAddress)) {
        throw new DePINError(
          ErrorCodes.INVALID_REQUEST,
          "Invalid Aptos address format",
          400,
        );
      }

      // Validate public key
      if (!publicKey || publicKey.trim().length === 0) {
        throw new DePINError(
          ErrorCodes.INVALID_REQUEST,
          "Public key is required",
          400,
        );
      }

      // Check device limit per user
      const db = await getDb();
      if (!db) {
        throw new DePINError(
          ErrorCodes.SHELBY_UPLOAD_FAILED,
          "Database connection unavailable",
          500,
        );
      }

      // Generate device ID
      const deviceId = nanoid();

      // Create device record
      const newDevice: InsertDevice = {
        id: deviceId,
        userId,
        deviceType,
        name,
        description,
        aptosAddress,
        publicKey,
        status: "offline",
        totalDataSubmitted: 0,
        totalRewardsEarned: "0",
        lastSyncTime: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      // Note: In a real implementation, we would insert into the database
      // For now, we'll return the device object
      return newDevice;
    } catch (error) {
      if (error instanceof DePINError) {
        throw error;
      }

      throw new DePINError(
        ErrorCodes.SHELBY_UPLOAD_FAILED,
        `Device registration failed: ${error instanceof Error ? error.message : "Unknown error"}`,
        500,
        { originalError: error },
      );
    }
  }

  /**
   * Get device by ID
   */
  async getDevice(deviceId: string) {
    try {
      if (!deviceId || deviceId.trim().length === 0) {
        throw new DePINError(
          ErrorCodes.INVALID_REQUEST,
          "Device ID is required",
          400,
        );
      }

      // In a real implementation, we would query the database
      // For now, we'll throw a not found error
      throw new DePINError(
        ErrorCodes.DEVICE_NOT_FOUND,
        `Device not found: ${deviceId}`,
        404,
      );
    } catch (error) {
      if (error instanceof DePINError) {
        throw error;
      }

      throw new DePINError(
        ErrorCodes.SHELBY_UPLOAD_FAILED,
        `Failed to get device: ${error instanceof Error ? error.message : "Unknown error"}`,
        500,
      );
    }
  }

  /**
   * Update device status
   */
  async updateDevice(deviceId: string, input: DeviceUpdateInput) {
    try {
      if (!deviceId || deviceId.trim().length === 0) {
        throw new DePINError(
          ErrorCodes.INVALID_REQUEST,
          "Device ID is required",
          400,
        );
      }

      // Validate status if provided
      if (input.status && !this.isValidDeviceStatus(input.status)) {
        throw new DePINError(
          ErrorCodes.INVALID_REQUEST,
          `Invalid device status: ${input.status}`,
          400,
        );
      }

      // In a real implementation, we would update the database
      // For now, we'll return success
      return {
        success: true,
        deviceId,
        updatedAt: new Date(),
      };
    } catch (error) {
      if (error instanceof DePINError) {
        throw error;
      }

      throw new DePINError(
        ErrorCodes.SHELBY_UPLOAD_FAILED,
        `Failed to update device: ${error instanceof Error ? error.message : "Unknown error"}`,
        500,
      );
    }
  }

  /**
   * Get devices by user ID
   */
  async getUserDevices(userId: number) {
    try {
      if (!userId || userId <= 0) {
        throw new DePINError(
          ErrorCodes.INVALID_REQUEST,
          "Valid user ID is required",
          400,
        );
      }

      // In a real implementation, we would query the database
      // For now, we'll return an empty array
      return [];
    } catch (error) {
      if (error instanceof DePINError) {
        throw error;
      }

      throw new DePINError(
        ErrorCodes.SHELBY_UPLOAD_FAILED,
        `Failed to get user devices: ${error instanceof Error ? error.message : "Unknown error"}`,
        500,
      );
    }
  }

  /**
   * Delete device
   */
  async deleteDevice(deviceId: string) {
    try {
      if (!deviceId || deviceId.trim().length === 0) {
        throw new DePINError(
          ErrorCodes.INVALID_REQUEST,
          "Device ID is required",
          400,
        );
      }

      // In a real implementation, we would delete from the database
      // For now, we'll return success
      return {
        success: true,
        deviceId,
        deletedAt: new Date(),
      };
    } catch (error) {
      if (error instanceof DePINError) {
        throw error;
      }

      throw new DePINError(
        ErrorCodes.SHELBY_UPLOAD_FAILED,
        `Failed to delete device: ${error instanceof Error ? error.message : "Unknown error"}`,
        500,
      );
    }
  }

  /**
   * Check if device type is valid
   */
  private isValidDeviceType(deviceType: string): deviceType is DeviceType {
    return ["dashcam", "weather_sensor", "mapping_device", "5g_node", "custom"].includes(
      deviceType,
    );
  }

  /**
   * Check if device status is valid
   */
  private isValidDeviceStatus(status: string): boolean {
    return ["online", "offline", "syncing", "error", "maintenance"].includes(status);
  }

  /**
   * Validate Aptos address format
   * Aptos addresses are typically 32-character hex strings (0x prefix optional)
   */
  private isValidAptosAddress(address: string): boolean {
    // Remove 0x prefix if present
    const cleanAddress = address.startsWith("0x") ? address.slice(2) : address;
    // Check if it's a valid hex string of appropriate length
    return /^[a-fA-F0-9]{1,64}$/.test(cleanAddress);
  }
}

export const deviceService = DeviceService.getInstance();
