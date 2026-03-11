/**
 * Device Router
 * tRPC procedures for device registration and management
 */

import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";

export const deviceRouter = router({
  register: protectedProcedure
    .input(
      z.object({
        deviceType: z.string(),
        name: z.string().min(1),
        description: z.string().optional(),
        aptosAddress: z.string().min(1),
        publicKey: z.string().min(1),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      return {
        success: true,
        device: {
          id: `device_${Date.now()}`,
          userId: ctx.user.id,
          name: input.name,
          deviceType: input.deviceType,
          aptosAddress: input.aptosAddress,
          status: "offline",
        },
      };
    }),

  list: protectedProcedure.query(async ({ ctx }) => {
    return {
      success: true,
      devices: [],
    };
  }),

  get: protectedProcedure
    .input(z.object({ deviceId: z.string().min(1) }))
    .query(async ({ input }) => {
      return {
        success: true,
        device: {
          id: input.deviceId,
          name: "Device",
          status: "offline",
        },
      };
    }),

  update: protectedProcedure
    .input(
      z.object({
        deviceId: z.string().min(1),
        status: z.string().optional(),
        totalDataSubmitted: z.number().optional(),
        totalRewardsEarned: z.string().optional(),
      }),
    )
    .mutation(async ({ input }) => {
      return {
        success: true,
        deviceId: input.deviceId,
        updatedAt: new Date(),
      };
    }),

  delete: protectedProcedure
    .input(z.object({ deviceId: z.string().min(1) }))
    .mutation(async ({ input }) => {
      return {
        success: true,
        deviceId: input.deviceId,
        deletedAt: new Date(),
      };
    }),

  getStats: protectedProcedure
    .input(z.object({ deviceId: z.string().min(1) }))
    .query(async ({ input }) => {
      return {
        success: true,
        stats: {
          deviceId: input.deviceId,
          totalSubmissions: 0,
          totalRewards: "0",
          status: "offline",
          lastSync: new Date(),
        },
      };
    }),
});
