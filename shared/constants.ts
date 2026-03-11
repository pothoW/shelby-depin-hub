/**
 * Shared constants for Shelby-DePIN-Hub ecosystem
 */

/**
 * Shelby Protocol Configuration
 */
export const SHELBY_CONFIG = {
  // Sub-second read performance target (milliseconds)
  READ_TIMEOUT_MS: 1000,
  // Maximum chunk size for data uploads (100MB)
  MAX_CHUNK_SIZE: 100 * 1024 * 1024,
  // Minimum chunk size (1MB)
  MIN_CHUNK_SIZE: 1 * 1024 * 1024,
  // Default chunk size (10MB)
  DEFAULT_CHUNK_SIZE: 10 * 1024 * 1024,
  // Maximum file size (10GB)
  MAX_FILE_SIZE: 10 * 1024 * 1024 * 1024,
  // Retry attempts for failed uploads
  RETRY_ATTEMPTS: 3,
  // Retry delay in milliseconds
  RETRY_DELAY_MS: 1000,
} as const;

/**
 * Aptos Configuration
 */
export const APTOS_CONFIG = {
  // Network: mainnet, testnet, devnet
  NETWORK: (process.env.APTOS_NETWORK || "testnet") as "mainnet" | "testnet" | "devnet",
  // Gas price in octas
  GAS_PRICE: 100,
  // Maximum gas amount
  MAX_GAS: 100000,
  // Transaction timeout in seconds
  TX_TIMEOUT_SECONDS: 30,
} as const;

/**
 * Reward Configuration
 */
export const REWARD_CONFIG = {
  // Base reward per GB of data (in APT tokens)
  BASE_REWARD_PER_GB: 0.1,
  // Quality score multiplier (0-100)
  QUALITY_MULTIPLIER: 0.01,
  // Device reputation multiplier (0-100)
  REPUTATION_MULTIPLIER: 0.005,
  // Market demand multiplier (0-100)
  DEMAND_MULTIPLIER: 0.01,
  // Minimum reward threshold (in APT tokens)
  MIN_REWARD: 0.001,
  // Maximum reward per submission (in APT tokens)
  MAX_REWARD_PER_SUBMISSION: 100,
  // Reward calculation interval (hours)
  CALCULATION_INTERVAL_HOURS: 1,
} as const;

/**
 * Data Quality Thresholds
 */
export const DATA_QUALITY_THRESHOLDS = {
  // Minimum quality score to accept data (0-100)
  MINIMUM_QUALITY: 50,
  // Quality score for video data (0-100)
  VIDEO_QUALITY_BASELINE: 80,
  // Quality score for sensor data (0-100)
  SENSOR_QUALITY_BASELINE: 70,
  // Quality score for image data (0-100)
  IMAGE_QUALITY_BASELINE: 75,
} as const;

/**
 * Device Configuration
 */
export const DEVICE_CONFIG = {
  // Maximum devices per user
  MAX_DEVICES_PER_USER: 100,
  // Device registration fee (in APT tokens)
  REGISTRATION_FEE: 0,
  // Device sync interval (seconds)
  SYNC_INTERVAL_SECONDS: 300,
  // Device offline timeout (seconds)
  OFFLINE_TIMEOUT_SECONDS: 3600,
  // Maximum submissions per device per day
  MAX_SUBMISSIONS_PER_DAY: 1000,
} as const;

/**
 * Data Type Configuration
 */
export const DATA_TYPE_CONFIG = {
  video_4k: {
    maxFileSize: 5 * 1024 * 1024 * 1024, // 5GB
    expectedQuality: 85,
    rewardMultiplier: 1.5,
  },
  sensor_log: {
    maxFileSize: 100 * 1024 * 1024, // 100MB
    expectedQuality: 70,
    rewardMultiplier: 0.5,
  },
  image_360: {
    maxFileSize: 1024 * 1024 * 1024, // 1GB
    expectedQuality: 80,
    rewardMultiplier: 1.2,
  },
  network_log: {
    maxFileSize: 500 * 1024 * 1024, // 500MB
    expectedQuality: 75,
    rewardMultiplier: 0.8,
  },
  raw_data: {
    maxFileSize: 2 * 1024 * 1024 * 1024, // 2GB
    expectedQuality: 60,
    rewardMultiplier: 1.0,
  },
} as const;

/**
 * API Rate Limiting
 */
export const RATE_LIMIT_CONFIG = {
  // Requests per minute for data ingestion
  DATA_INGESTION_RPM: 100,
  // Requests per minute for data retrieval
  DATA_RETRIEVAL_RPM: 200,
  // Requests per minute for device registration
  DEVICE_REGISTRATION_RPM: 10,
  // Requests per minute for reward claiming
  REWARD_CLAIMING_RPM: 30,
} as const;

/**
 * Cache Configuration
 */
export const CACHE_CONFIG = {
  // Device data cache TTL (seconds)
  DEVICE_CACHE_TTL: 300,
  // Submission data cache TTL (seconds)
  SUBMISSION_CACHE_TTL: 600,
  // Reward data cache TTL (seconds)
  REWARD_CACHE_TTL: 300,
  // Marketplace listing cache TTL (seconds)
  LISTING_CACHE_TTL: 1800,
} as const;

/**
 * Pagination Configuration
 */
export const PAGINATION_CONFIG = {
  // Default page size
  DEFAULT_PAGE_SIZE: 20,
  // Maximum page size
  MAX_PAGE_SIZE: 100,
  // Minimum page size
  MIN_PAGE_SIZE: 5,
} as const;

/**
 * Error Messages
 */
export const ERROR_MESSAGES = {
  DEVICE_NOT_FOUND: "Device not found",
  INVALID_DEVICE_TYPE: "Invalid device type",
  INVALID_DATA_TYPE: "Invalid data type",
  SHELBY_UPLOAD_FAILED: "Failed to upload data to Shelby Protocol",
  SHELBY_READ_FAILED: "Failed to read data from Shelby Protocol",
  APTOS_TX_FAILED: "Aptos transaction failed",
  INVALID_PROOF: "Invalid proof of data submission",
  INSUFFICIENT_BALANCE: "Insufficient balance for this operation",
  RATE_LIMIT_EXCEEDED: "Rate limit exceeded",
  UNAUTHORIZED: "Unauthorized access",
  INVALID_REQUEST: "Invalid request parameters",
  DEVICE_OFFLINE: "Device is currently offline",
  MAX_SUBMISSIONS_EXCEEDED: "Maximum submissions per day exceeded",
  INVALID_FILE_SIZE: "File size exceeds maximum allowed",
  INVALID_QUALITY_SCORE: "Quality score must be between 0 and 100",
} as const;

/**
 * Success Messages
 */
export const SUCCESS_MESSAGES = {
  DEVICE_REGISTERED: "Device registered successfully",
  DATA_SUBMITTED: "Data submitted successfully",
  REWARD_CLAIMED: "Reward claimed successfully",
  DATA_PURCHASED: "Data purchased successfully",
  DEVICE_UPDATED: "Device updated successfully",
} as const;

/**
 * Feature Flags
 */
export const FEATURE_FLAGS = {
  // Enable Shelby Protocol integration
  ENABLE_SHELBY: process.env.ENABLE_SHELBY !== "false",
  // Enable Aptos integration
  ENABLE_APTOS: process.env.ENABLE_APTOS !== "false",
  // Enable reward distribution
  ENABLE_REWARDS: process.env.ENABLE_REWARDS !== "false",
  // Enable data marketplace
  ENABLE_MARKETPLACE: process.env.ENABLE_MARKETPLACE !== "false",
  // Enable real-time updates
  ENABLE_REALTIME: process.env.ENABLE_REALTIME !== "false",
} as const;
