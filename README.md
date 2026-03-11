# Shelby-DePIN-Hub: High-Speed Data Layer for Decentralized Infrastructure

A production-ready DePIN (Decentralized Physical Infrastructure Networks) platform that leverages **Shelby Protocol** for high-speed data storage and **Aptos Blockchain** for transparent reward distribution.

## 🎯 Overview

Shelby-DePIN-Hub enables IoT device owners to monetize their data by submitting it to a decentralized marketplace. The platform handles:

- **Data Ingestion**: Accept 4K video, sensor logs, 360° images, and network data from DePIN devices
- **Shelby Integration**: Store data with sub-second read performance on Shelby Protocol
- **Aptos Rewards**: Transparent, on-chain reward calculation and distribution
- **Data Marketplace**: Allow AI developers and data scientists to purchase quality data

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    DePIN Devices                             │
│  (Dashcams, Weather Sensors, Mapping, 5G Nodes)             │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│              Data Ingestion API (Node.js)                    │
│  • File Chunking (up to 1GB+)                               │
│  • Quality Scoring                                           │
│  • Retry Logic with Exponential Backoff                     │
└────────────────────┬────────────────────────────────────────┘
                     │
        ┌────────────┼────────────┐
        ▼            ▼            ▼
   ┌─────────┐  ┌─────────┐  ┌─────────┐
   │ Shelby  │  │ Aptos   │  │Database │
   │Protocol │  │Blockchain│  │(MySQL)  │
   └─────────┘  └─────────┘  └─────────┘
        │            │            │
        └────────────┼────────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Reward Calculator     │
        │  • Volume-based        │
        │  • Quality Bonus       │
        │  • Reputation Score    │
        │  • Market Demand       │
        └────────────────────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Data Marketplace      │
        │  • Browse Listings     │
        │  • Purchase Data       │
        │  • Access Control      │
        └────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- pnpm 10+
- MySQL 8.0+
- Aptos CLI (for smart contract deployment)

### Installation

```bash
# Clone repository
git clone <repository-url>
cd shelby-depin-hub

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local

# Push database schema
pnpm db:push

# Start development server
pnpm dev
```

The application will be available at `http://localhost:3000`

## 📋 Environment Variables

```env
# Database
DATABASE_URL=mysql://user:password@localhost:3306/shelby_depin

# OAuth
VITE_APP_ID=your_app_id
OAUTH_SERVER_URL=https://api.example.com
VITE_OAUTH_PORTAL_URL=https://portal.example.com

# Shelby Protocol
SHELBY_API_URL=https://api.shelby.io
SHELBY_API_KEY=your_shelby_key

# Aptos
APTOS_NETWORK=testnet
APTOS_PRIVATE_KEY=your_private_key

# Rewards
BASE_REWARD_PER_GB=100
MAX_REWARD_PER_SUBMISSION=10000
```

## 🔧 Core Features

### 1. Data Ingestion API

Submit data from DePIN devices with automatic chunking:

```typescript
// Register device
POST /api/trpc/device.register
{
  "deviceType": "dashcam",
  "name": "Tesla Dashcam #1",
  "aptosAddress": "0x1234...",
  "publicKey": "..."
}

// Submit data
POST /api/trpc/dataIngestion.submitData
{
  "deviceId": "device_123",
  "dataType": "video_4k",
  "quality": 85,
  "metadata": { "resolution": "4K", "fps": 60 }
}
```

### 2. Reward Calculation

Dynamic rewards based on multiple factors:

```typescript
// Calculate reward
GET /api/trpc/reward.calculate?dataSize=1073741824&dataQuality=85&deviceReputation=75&marketDemand=90&baseRewardPerGB=100

// Response
{
  "baseReward": 100,
  "qualityBonus": 42.5,
  "reputationBonus": 37.5,
  "demandMultiplier": 1.9,
  "totalReward": 285.75
}
```

### 3. Data Marketplace

Browse and purchase data from the marketplace:

```typescript
// List available data
GET /api/trpc/marketplace.listData?dataType=video_4k&limit=20

// Purchase data
POST /api/trpc/marketplace.purchaseData
{
  "listingId": "listing_123",
  "quantity": 1
}
```

## 📊 Database Schema

### Devices Table
- `id`: Device identifier
- `userId`: Owner user ID
- `deviceType`: Type of device (dashcam, weather_sensor, etc.)
- `aptosAddress`: Aptos wallet address
- `status`: online/offline/syncing
- `totalDataSubmitted`: Total GB submitted
- `totalRewardsEarned`: Total rewards in APT

### Data Submissions Table
- `id`: Submission identifier
- `deviceId`: Associated device
- `dataType`: Type of data (video_4k, sensor_log, etc.)
- `shelbyKey`: Key in Shelby Protocol
- `fileSize`: Size in bytes
- `fileHash`: SHA256 hash
- `quality`: Quality score (0-100)
- `proofTxHash`: Aptos transaction hash

### Rewards Table
- `id`: Reward identifier
- `deviceId`: Device that earned reward
- `submissionId`: Associated submission
- `amount`: Reward amount in APT
- `status`: pending/claimed
- `transactionHash`: On-chain transaction hash

### Data Listings Table
- `id`: Listing identifier
- `submissionId`: Associated submission
- `pricePerUnit`: Price per GB
- `isAvailable`: Availability status
- `accessCount`: Number of purchases

## 🔐 Security Features

- **End-to-End Encryption**: Data encrypted before upload to Shelby
- **Access Control**: Token-based access for purchased data
- **Proof of Submission**: On-chain verification via Aptos
- **Rate Limiting**: Prevent abuse and DDoS attacks
- **Input Validation**: Comprehensive validation on all inputs

## 📈 Performance Optimization

- **Sub-second Reads**: Optimized Shelby queries for instant data access
- **Chunked Uploads**: Large files split into manageable chunks
- **Caching Layer**: Redis caching for frequently accessed data
- **Database Indexing**: Optimized queries for marketplace searches
- **CDN Integration**: Static assets served via CDN

## 🧪 Testing

```bash
# Run unit tests
pnpm test

# Run with coverage
pnpm test:coverage

# Watch mode
pnpm test:watch
```

## 🚢 Deployment

### Production Build

```bash
# Build frontend and backend
pnpm build

# Start production server
pnpm start
```

### Docker Deployment

```bash
# Build Docker image
docker build -t shelby-depin-hub .

# Run container
docker run -p 3000:3000 --env-file .env.production shelby-depin-hub
```

## 📚 API Documentation

Full API documentation available at `/api/docs` when running in development mode.

### Key Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/trpc/device.register` | POST | Register new DePIN device |
| `/api/trpc/device.list` | GET | List user's devices |
| `/api/trpc/dataIngestion.submitData` | POST | Submit data from device |
| `/api/trpc/reward.calculate` | GET | Calculate reward for submission |
| `/api/trpc/marketplace.listData` | GET | Browse marketplace listings |
| `/api/trpc/marketplace.purchaseData` | POST | Purchase data |

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🔗 Resources

- [Shelby Protocol Documentation](https://docs.shelby.io)
- [Aptos Documentation](https://aptos.dev)
- [DePIN Overview](https://www.coinbase.com/learn/crypto-basics/what-is-depin)

## 💬 Support

For issues, questions, or suggestions:

- Open an issue on GitHub
- Join our Discord community
- Email: support@example.com

---

**Built with ❤️ for the DePIN ecosystem**
