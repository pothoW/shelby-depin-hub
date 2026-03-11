import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Device Registration Table
 */
export const devices = mysqlTable("devices", {
  id: varchar("id", { length: 64 }).primaryKey(),
  userId: int("userId").notNull(),
  deviceType: varchar("deviceType", { length: 32 }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  aptosAddress: varchar("aptosAddress", { length: 66 }).notNull(),
  publicKey: text("publicKey").notNull(),
  status: varchar("status", { length: 32 }).default("offline").notNull(),
  totalDataSubmitted: int("totalDataSubmitted").default(0).notNull(),
  totalRewardsEarned: varchar("totalRewardsEarned", { length: 64 }).default("0").notNull(),
  lastSyncTime: timestamp("lastSyncTime").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Device = typeof devices.$inferSelect;
export type InsertDevice = typeof devices.$inferInsert;

/**
 * Data Submission Table
 */
export const dataSubmissions = mysqlTable("dataSubmissions", {
  id: varchar("id", { length: 64 }).primaryKey(),
  deviceId: varchar("deviceId", { length: 64 }).notNull(),
  dataType: varchar("dataType", { length: 32 }).notNull(),
  shelbyKey: varchar("shelbyKey", { length: 255 }).notNull(),
  fileSize: int("fileSize").notNull(),
  fileHash: varchar("fileHash", { length: 128 }).notNull(),
  quality: int("quality").default(0).notNull(),
  submittedAt: timestamp("submittedAt").defaultNow().notNull(),
  proofTxHash: varchar("proofTxHash", { length: 128 }),
  proofTimestamp: timestamp("proofTimestamp"),
  proofBlockHeight: int("proofBlockHeight"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type DataSubmission = typeof dataSubmissions.$inferSelect;
export type InsertDataSubmission = typeof dataSubmissions.$inferInsert;

/**
 * Reward Table
 */
export const rewards = mysqlTable("rewards", {
  id: varchar("id", { length: 64 }).primaryKey(),
  deviceId: varchar("deviceId", { length: 64 }).notNull(),
  submissionId: varchar("submissionId", { length: 64 }).notNull(),
  amount: varchar("amount", { length: 64 }).notNull(),
  status: varchar("status", { length: 32 }).default("pending").notNull(),
  calculatedAt: timestamp("calculatedAt").defaultNow().notNull(),
  claimedAt: timestamp("claimedAt"),
  transactionHash: varchar("transactionHash", { length: 128 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Reward = typeof rewards.$inferSelect;
export type InsertReward = typeof rewards.$inferInsert;

/**
 * Data Marketplace Listing Table
 */
export const dataListings = mysqlTable("dataListings", {
  id: varchar("id", { length: 64 }).primaryKey(),
  submissionId: varchar("submissionId", { length: 64 }).notNull(),
  deviceId: varchar("deviceId", { length: 64 }).notNull(),
  dataType: varchar("dataType", { length: 32 }).notNull(),
  pricePerUnit: varchar("pricePerUnit", { length: 64 }).notNull(),
  description: text("description"),
  isAvailable: int("isAvailable").default(1).notNull(),
  accessCount: int("accessCount").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type DataListing = typeof dataListings.$inferSelect;
export type InsertDataListing = typeof dataListings.$inferInsert;

/**
 * Data Purchase Table
 */
export const dataPurchases = mysqlTable("dataPurchases", {
  id: varchar("id", { length: 64 }).primaryKey(),
  buyerId: int("buyerId").notNull(),
  listingId: varchar("listingId", { length: 64 }).notNull(),
  submissionId: varchar("submissionId", { length: 64 }).notNull(),
  amount: varchar("amount", { length: 64 }).notNull(),
  accessToken: varchar("accessToken", { length: 255 }).notNull(),
  purchasedAt: timestamp("purchasedAt").defaultNow().notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type DataPurchase = typeof dataPurchases.$inferSelect;
export type InsertDataPurchase = typeof dataPurchases.$inferInsert;