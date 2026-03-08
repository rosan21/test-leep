# Quick Start Guide

Get the LEEP Report Stats application running in minutes.

## Prerequisites

- Node.js v16.x or higher
- npm v8.x or higher
- MySQL database
- Redis server
- Git

## Setup Steps

### 1. Clone the Repository

```bash
git clone https://gitlab.com/leep-report1/leep-report-stats.git
cd leep-report-stats
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Server
PORT=8009
NODE_ENV=development

# Database
DATABASE_HOST=localhost
DATABASE_USERNAME=root
DATABASE_PASSWORD=your_password
DATABASE_NAME=leep_report
DATABASE_PORT=3306

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=your_redis_password
```

### 4. Start Services (Docker)

```bash
# Start Redis
npm run services:up

# Or with Redis Commander GUI
npm run services:debug
```

### 5. Run the Application

```bash
# Development mode (with hot reload)
npm run dev

# Or production mode
npm run build
npm start
```

### 6. Verify Installation

Open your browser and navigate to:

- **API Health:** <http://localhost:8009/api/health>
- **Swagger Docs:** <http://localhost:8009/api/docs>

## Next Steps

- [Full Installation Guide](./installation.md)
- [Configuration Reference](./configuration.md)
- [API Documentation](../api/overview.md)
