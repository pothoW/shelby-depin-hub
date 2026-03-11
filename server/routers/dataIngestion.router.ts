/**
 * Data Ingestion Router
 * tRPC procedures for handling data submissions from DePIN devices
 */

import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import { dataIngestionService } from "../services/dataIngestion.service";
import { DataType } from "@shared/types";

export const dataIngestionRouter = router({
  submitData: protectedProcedure
    .input(
      z.object({
        deviceId: z.string().min(1),
        dataType: z.string(),
        quality: z.number().min(0).max(100).optional(),
      }),
    )
    .mutation(async ({ input }) => {
      const validDataTypes = ["video_4k", "sensor_log", "image_360", "network_log", "raw_data"];
      if (!validDataTypes.includes(input.dataType)) {
        throw new Error("Invalid data type");
      }

      const result = await dataIngestionService.ingestData({
        deviceId: input.deviceId,
        dataType: input.dataType as DataType,
        data: Buffer.from(""),
        quality: input.quality,
      });

      return {
        success: true,
        data: result,
      };
    }),

  getChunkInfo: protectedProcedure
    .input(
      z.object({
        fileSize: z.number().positive(),
      }),
    )
    .query(({ input }) => {
      const chunkInfo = dataIngestionService.calculateChunkInfo(input.fileSize);
      return {
        chunkSize: chunkInfo.chunkSize,
        totalChunks: chunkInfo.totalChunks,
        uploadUrl: `/api/upload/${Date.now()}`,
      };
    }),

  retryUpload: protectedProcedure
    .input(
      z.object({
        deviceId: z.string().min(1),
        dataType: z.string(),
        quality: z.number().min(0).max(100).optional(),
        maxRetries: z.number().min(1).max(10).optional(),
      }),
    )
    .mutation(async ({ input }) => {
      const validDataTypes = ["video_4k", "sensor_log", "image_360", "network_log", "raw_data"];
      if (!validDataTypes.includes(input.dataType)) {
        throw new Error("Invalid data type");
      }

      const result = await dataIngestionService.retryUpload(
        {
          deviceId: input.deviceId,
          dataType: input.dataType as DataType,
          data: Buffer.from(""),
          quality: input.quality,
        },
        input.maxRetries,
      );

      return {
        success: true,
        data: result,
      };
    }),
});
