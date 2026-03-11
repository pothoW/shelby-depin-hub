/**
 * Unified type exports
 * Import shared types from this single entry point.
 */

export type * from "../drizzle/schema";
export * from "./_core/errors";

/**
 * DePIN Ecosystem Types
 */

export type DeviceType = "dashcam" | "weather_sensor" | "mapping_device" | "5g_node" | "custom";

export type DataType = "video_4k" | "sensor_log" | "image_360" | "network_log" | "raw_data";

export type DeviceStatus = "online" | "offline" | "syncing" | "error" | "maintenance";

export type RewardStatus = "pending" | "claimed" | "failed";

/**
 * Device Registration
 */
export interface Device {
  id: string;
  userId: string;
  deviceType: DeviceType;
  name: string;
  description?: string;
  aptosAddress: string;
  publicKey: string;
  status: DeviceStatus;
  totalDataSubmitted: number;
  totalRewardsEarned: number;
  lastSyncTime: Date;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Data Submission Record
 */
export interface DataSubmission {
  id: string;
  deviceId: string;
  dataType: DataType;
  shelbyKey: string;
  fileSize: number;
  fileHash: string;
  quality: number;
  submittedAt: Date;
  proofOfSubmission: {
    txHash: string;
    timestamp: Date;
    blockHeight: number;
  };
}

/**
 * Reward Record
 */
export interface Reward {
  id: string;
  deviceId: string;
  submissionId: string;
  amount: number;
  status: RewardStatus;
  calculatedAt: Date;
  claimedAt?: Date;
  transactionHash?: string;
}

/**
 * Data Marketplace Listing
 */
export interface DataListing {
  id: string;
  submissionId: string;
  deviceId: string;
  dataType: DataType;
  pricePerUnit: number;
  description?: string;
  isAvailable: boolean;
  accessCount: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * API Request/Response Types
 */
export interface DataIngestionRequest {
  deviceId: string;
  dataType: DataType;
  fileSize: number;
  fileHash: string;
  quality?: number;
  metadata?: Record<string, unknown>;
}

export interface DataIngestionResponse {
  submissionId: string;
  shelbyKey: string;
  uploadUrl?: string;
  chunkSize: number;
  totalChunks: number;
  expiresIn: number;
}

export interface DeviceDashboardData {
  device: Device;
  recentSubmissions: DataSubmission[];
  totalDataStored: number;
  totalRewardsEarned: number;
  pendingRewards: number;
  submissionStats: {
    today: number;
    thisWeek: number;
    thisMonth: number;
  };
  performanceMetrics: {
    averageQuality: number;
    successRate: number;
    averageUploadTime: number;
  };
}

export interface RewardCalculationParams {
  dataSize: number;
  dataQuality: number;
  deviceReputation: number;
  marketDemand: number;
  baseRewardPerGB: number;
}

export interface RewardCalculationResult {
  baseReward: number;
  qualityBonus: number;
  reputationBonus: number;
  demandMultiplier: number;
  totalReward: number;
  breakdown: {
    dataVolumeReward: number;
    qualityBonus: number;
    reputationBonus: number;
    demandBonus: number;
  };
}

/**
 * Error Types
 */
export class DePINError extends Error {
  constructor(
    public code: string,
    message: string,
    public statusCode: number = 500,
    public details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = "DePINError";
  }
}

export const ErrorCodes = {
  DEVICE_NOT_FOUND: "DEVICE_NOT_FOUND",
  INVALID_DEVICE_TYPE: "INVALID_DEVICE_TYPE",
  INVALID_DATA_TYPE: "INVALID_DATA_TYPE",
  SHELBY_UPLOAD_FAILED: "SHELBY_UPLOAD_FAILED",
  SHELBY_READ_FAILED: "SHELBY_READ_FAILED",
  APTOS_TX_FAILED: "APTOS_TX_FAILED",
  INVALID_PROOF: "INVALID_PROOF",
  INSUFFICIENT_BALANCE: "INSUFFICIENT_BALANCE",
  RATE_LIMIT_EXCEEDED: "RATE_LIMIT_EXCEEDED",
  UNAUTHORIZED: "UNAUTHORIZED",
  INVALID_REQUEST: "INVALID_REQUEST",
} as const;
