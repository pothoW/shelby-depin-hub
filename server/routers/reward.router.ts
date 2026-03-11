/**
 * Reward Router
 * tRPC procedures for reward calculation and distribution
 */

import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import { rewardCalculatorService } from "../services/rewardCalculator.service";

export const rewardRouter = router({
  calculate: protectedProcedure
    .input(
      z.object({
        dataSize: z.number().positive(),
        dataQuality: z.number().min(0).max(100),
        deviceReputation: z.number().min(0).max(100),
        marketDemand: z.number().min(0).max(100),
        baseRewardPerGB: z.number().positive(),
      }),
    )
    .query(({ input }) => {
      const result = rewardCalculatorService.calculateReward(input);
      return {
        success: true,
        reward: result,
      };
    }),

  calculateByDataType: protectedProcedure
    .input(
      z.object({
        dataSize: z.number().positive(),
        dataType: z.string(),
        quality: z.number().min(0).max(100),
        deviceReputation: z.number().min(0).max(100),
        marketDemand: z.number().min(0).max(100),
      }),
    )
    .query(({ input }) => {
      const result = rewardCalculatorService.calculateRewardByDataType(
        input.dataSize,
        input.dataType as any,
        input.quality,
        input.deviceReputation,
        input.marketDemand,
      );

      return {
        success: true,
        reward: result,
      };
    }),

  estimateMonthly: protectedProcedure
    .input(
      z.object({
        dailyDataGB: z.number().positive(),
        averageQuality: z.number().min(0).max(100),
        deviceReputation: z.number().min(0).max(100),
        marketDemand: z.number().min(0).max(100),
      }),
    )
    .query(({ input }) => {
      const monthlyReward = rewardCalculatorService.estimateMonthlyRewards(
        input.dailyDataGB,
        input.averageQuality,
        input.deviceReputation,
        input.marketDemand,
      );

      return {
        success: true,
        monthlyReward,
      };
    }),

  calculateQuality: protectedProcedure
    .input(
      z.object({
        fileSize: z.number().positive(),
        dataType: z.string(),
        metadata: z.record(z.string(), z.unknown()).optional(),
      }),
    )
    .query(({ input }) => {
      const quality = rewardCalculatorService.calculateQualityScore(
        input.fileSize,
        input.dataType as any,
        input.metadata,
      );

      return {
        success: true,
        quality,
      };
    }),

  calculateReputation: protectedProcedure
    .input(
      z.object({
        totalSubmissions: z.number().min(0),
        successfulSubmissions: z.number().min(0),
        averageQuality: z.number().min(0).max(100),
        daysActive: z.number().min(0),
      }),
    )
    .query(({ input }) => {
      const reputation = rewardCalculatorService.calculateDeviceReputation(
        input.totalSubmissions,
        input.successfulSubmissions,
        input.averageQuality,
        input.daysActive,
      );

      return {
        success: true,
        reputation,
      };
    }),

  calculateMarketDemand: protectedProcedure
    .input(
      z.object({
        dataType: z.string(),
        timestamp: z.number().optional(),
      }),
    )
    .query(({ input }) => {
      const demand = rewardCalculatorService.calculateMarketDemand(
        input.dataType as any,
        input.timestamp || Date.now(),
      );

      return {
        success: true,
        demand,
      };
    }),

  getDistribution: protectedProcedure
    .input(z.object({ totalReward: z.number().positive() }))
    .query(({ input }) => {
      const distribution = rewardCalculatorService.getRewardDistributionBreakdown(
        input.totalReward,
      );

      return {
        success: true,
        distribution,
      };
    }),
});
