/**
 * Reward Calculator Service
 * Calculates rewards based on data volume, quality, and device reputation
 */

import { REWARD_CONFIG, DATA_TYPE_CONFIG } from "@shared/constants";
import { RewardCalculationParams, RewardCalculationResult, DataType } from "@shared/types";

/**
 * Reward Calculator Service - Computes reward amounts for data submissions
 */
export class RewardCalculatorService {
  private static instance: RewardCalculatorService;

  private constructor() {}

  static getInstance(): RewardCalculatorService {
    if (!RewardCalculatorService.instance) {
      RewardCalculatorService.instance = new RewardCalculatorService();
    }
    return RewardCalculatorService.instance;
  }

  /**
   * Calculate reward for a data submission
   */
  calculateReward(params: RewardCalculationParams): RewardCalculationResult {
    const {
      dataSize,
      dataQuality,
      deviceReputation,
      marketDemand,
      baseRewardPerGB,
    } = params;

    // Convert bytes to GB
    const dataSizeGB = dataSize / (1024 * 1024 * 1024);

    // Base reward: size * base rate
    const baseReward = dataSizeGB * baseRewardPerGB;

    // Quality bonus: 0-100% based on quality score
    const qualityMultiplier = 1 + (dataQuality / 100) * REWARD_CONFIG.QUALITY_MULTIPLIER;
    const qualityBonus = baseReward * (qualityMultiplier - 1);

    // Reputation bonus: 0-100% based on device reputation
    const reputationMultiplier = 1 + (deviceReputation / 100) * REWARD_CONFIG.REPUTATION_MULTIPLIER;
    const reputationBonus = baseReward * (reputationMultiplier - 1);

    // Demand multiplier: 0-100% based on market demand
    const demandMultiplier = 1 + (marketDemand / 100) * REWARD_CONFIG.DEMAND_MULTIPLIER;

    // Total reward calculation
    let totalReward =
      (baseReward + qualityBonus + reputationBonus) * demandMultiplier;

    // Apply minimum and maximum thresholds
    totalReward = Math.max(REWARD_CONFIG.MIN_REWARD, totalReward);
    totalReward = Math.min(REWARD_CONFIG.MAX_REWARD_PER_SUBMISSION, totalReward);

    return {
      baseReward,
      qualityBonus,
      reputationBonus,
      demandMultiplier,
      totalReward,
      breakdown: {
        dataVolumeReward: baseReward,
        qualityBonus,
        reputationBonus,
        demandBonus: baseReward * (demandMultiplier - 1),
      },
    };
  }

  /**
   * Calculate reward for a specific data type
   */
  calculateRewardByDataType(
    dataSize: number,
    dataType: DataType,
    quality: number,
    deviceReputation: number,
    marketDemand: number,
  ): RewardCalculationResult {
    const config = DATA_TYPE_CONFIG[dataType];
    const multiplier = config.rewardMultiplier;

    return this.calculateReward({
      dataSize,
      dataQuality: quality,
      deviceReputation,
      marketDemand,
      baseRewardPerGB: REWARD_CONFIG.BASE_REWARD_PER_GB * multiplier,
    });
  }

  /**
   * Estimate monthly rewards for a device
   */
  estimateMonthlyRewards(
    dailyDataSubmissionGB: number,
    averageQuality: number,
    deviceReputation: number,
    marketDemand: number,
  ): number {
    const dailyReward = this.calculateReward({
      dataSize: dailyDataSubmissionGB * 1024 * 1024 * 1024,
      dataQuality: averageQuality,
      deviceReputation,
      marketDemand,
      baseRewardPerGB: REWARD_CONFIG.BASE_REWARD_PER_GB,
    });

    // Assume 30 days per month
    return dailyReward.totalReward * 30;
  }

  /**
   * Calculate quality score based on data characteristics
   */
  calculateQualityScore(
    fileSize: number,
    dataType: DataType,
    metadata?: Record<string, unknown>,
  ): number {
    const config = DATA_TYPE_CONFIG[dataType];
    let baseQuality: number = config.expectedQuality;

    // Adjust quality based on file size
    // Larger files for video/images might indicate better quality
    if (dataType === "video_4k" || dataType === "image_360") {
      const expectedSize = config.maxFileSize * 0.7;
      if (fileSize > expectedSize) {
        baseQuality = Math.min(100, baseQuality + 5);
      } else if (fileSize < expectedSize * 0.3) {
        baseQuality = Math.max(50, baseQuality - 10);
      }
    }

    // Adjust based on metadata if provided
    if (metadata) {
      if (metadata.resolution === "4K") {
        baseQuality = Math.min(100, baseQuality + 10);
      }
      if (metadata.fps === 60) {
        baseQuality = Math.min(100, baseQuality + 5);
      }
      if (metadata.compression === "lossless") {
        baseQuality = Math.min(100, baseQuality + 5);
      }
    }

    return Math.round(baseQuality);
  }

  /**
   * Calculate device reputation score
   * Based on submission history, success rate, and data quality
   */
  calculateDeviceReputation(
    totalSubmissions: number,
    successfulSubmissions: number,
    averageQuality: number,
    daysActive: number,
  ): number {
    if (totalSubmissions === 0) {
      return 50;
    }

    const successRate = successfulSubmissions / totalSubmissions;
    const successComponent = successRate * 40;

    const qualityComponent = (averageQuality / 100) * 40;

    const activityComponent = Math.min(20, (daysActive / 365) * 20);

    const totalReputation = successComponent + qualityComponent + activityComponent;

    return Math.round(Math.min(100, totalReputation));
  }

  /**
   * Calculate market demand score
   * Based on data type popularity and current market conditions
   */
  calculateMarketDemand(dataType: DataType, currentTimestamp: number): number {
    // Base demand by data type
    const baseDemand: Record<string, number> = {
      video_4k: 90,
      sensor_log: 70,
      image_360: 85,
      network_log: 60,
      raw_data: 50,
    };

    let demand = (baseDemand[dataType] as number) || 50;

    const hour = new Date(currentTimestamp).getHours();
    if (hour >= 9 && hour <= 17) {
      demand = Math.min(100, demand + 10);
    }

    const day = new Date(currentTimestamp).getDay();
    if (day === 0 || day === 6) {
      demand = Math.max(0, demand - 5);
    }

    return Math.round(demand);
  }

  /**
   * Batch calculate rewards for multiple submissions
   */
  batchCalculateRewards(
    submissions: Array<{
      dataSize: number;
      dataType: DataType;
      quality: number;
      deviceReputation: number;
      marketDemand: number;
    }>,
  ): RewardCalculationResult[] {
    return submissions.map((submission) =>
      this.calculateRewardByDataType(
        submission.dataSize,
        submission.dataType,
        submission.quality,
        submission.deviceReputation,
        submission.marketDemand,
      ),
    );
  }

  /**
   * Get reward distribution breakdown
   */
  getRewardDistributionBreakdown(
    totalReward: number,
  ): {
    deviceOwner: number;
    platformFee: number;
    networkIncentive: number;
  } {
    // 70% to device owner
    const deviceOwner = totalReward * 0.7;
    // 20% platform fee
    const platformFee = totalReward * 0.2;
    // 10% network incentive pool
    const networkIncentive = totalReward * 0.1;

    return {
      deviceOwner,
      platformFee,
      networkIncentive,
    };
  }
}

export const rewardCalculatorService = RewardCalculatorService.getInstance();
