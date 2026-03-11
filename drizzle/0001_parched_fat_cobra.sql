CREATE TABLE `dataListings` (
	`id` varchar(64) NOT NULL,
	`submissionId` varchar(64) NOT NULL,
	`deviceId` varchar(64) NOT NULL,
	`dataType` varchar(32) NOT NULL,
	`pricePerUnit` varchar(64) NOT NULL,
	`description` text,
	`isAvailable` int NOT NULL DEFAULT 1,
	`accessCount` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `dataListings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `dataPurchases` (
	`id` varchar(64) NOT NULL,
	`buyerId` int NOT NULL,
	`listingId` varchar(64) NOT NULL,
	`submissionId` varchar(64) NOT NULL,
	`amount` varchar(64) NOT NULL,
	`accessToken` varchar(255) NOT NULL,
	`purchasedAt` timestamp NOT NULL DEFAULT (now()),
	`expiresAt` timestamp NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `dataPurchases_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `dataSubmissions` (
	`id` varchar(64) NOT NULL,
	`deviceId` varchar(64) NOT NULL,
	`dataType` varchar(32) NOT NULL,
	`shelbyKey` varchar(255) NOT NULL,
	`fileSize` int NOT NULL,
	`fileHash` varchar(128) NOT NULL,
	`quality` int NOT NULL DEFAULT 0,
	`submittedAt` timestamp NOT NULL DEFAULT (now()),
	`proofTxHash` varchar(128),
	`proofTimestamp` timestamp,
	`proofBlockHeight` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `dataSubmissions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `devices` (
	`id` varchar(64) NOT NULL,
	`userId` int NOT NULL,
	`deviceType` varchar(32) NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text,
	`aptosAddress` varchar(66) NOT NULL,
	`publicKey` text NOT NULL,
	`status` varchar(32) NOT NULL DEFAULT 'offline',
	`totalDataSubmitted` int NOT NULL DEFAULT 0,
	`totalRewardsEarned` varchar(64) NOT NULL DEFAULT '0',
	`lastSyncTime` timestamp NOT NULL DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `devices_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `rewards` (
	`id` varchar(64) NOT NULL,
	`deviceId` varchar(64) NOT NULL,
	`submissionId` varchar(64) NOT NULL,
	`amount` varchar(64) NOT NULL,
	`status` varchar(32) NOT NULL DEFAULT 'pending',
	`calculatedAt` timestamp NOT NULL DEFAULT (now()),
	`claimedAt` timestamp,
	`transactionHash` varchar(128),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `rewards_id` PRIMARY KEY(`id`)
);
