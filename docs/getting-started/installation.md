# Installation Guide

Complete guide for setting up LEEP Report Stats.

## System Requirements

### Minimum Requirements

| Component | Requirement |
| --- | --- |
| Node.js | v16.x or higher |
| npm | v8.x or higher |
| MySQL | v8.0+ |
| Redis | v7.0+ |
| RAM | 2GB minimum |
| Disk | 10GB minimum |

### Recommended for Production

| Component | Requirement |
| --- | --- |
| Node.js | v20.x LTS |
| MySQL | v8.0+ with InnoDB |
| Redis | v7.0+ with persistence |
| RAM | 4GB+ |
| CPU | 2+ cores |

## Installation Methods

### Method 1: Standard Installation

#### Step 1: Clone Repository

```bash
git clone https://gitlab.com/leep-report1/leep-report-stats.git
cd leep-report-stats
```

#### Step 2: Install Node Dependencies

```bash
npm install
```

#### Step 3: Setup Environment

```bash
cp .env.example .env
```

#### Step 4: Configure Database

Create the MySQL database:

```sql
CREATE DATABASE leep_report CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### Step 5: Start Application

```bash
# Development
npm run dev

# Production
npm run build && npm start
```

### Method 2: Docker Installation

#### Step 1: Clone Repository

```bash
git clone https://gitlab.com/leep-report1/leep-report-stats.git
cd leep-report-stats
```

#### Step 2: Configure Environment

```bash
cp .env.example .env
# Edit .env with your settings
```

#### Step 3: Start with Docker Compose

```bash
# Production (includes app + Redis)
npm run docker:prod

# Development (Redis only, run app locally)
npm run services:up
npm run dev
```

## Post-Installation

### Verify Installation

1. **Health Check:**

   ```bash

  curl <http://localhost:9004/api/health>

   ```

2. **Expected Response:**

   ```json
   {
     "success": true,
     "message": "Server is healthy",
     "data": {
       "status": "healthy",
       "redis": "connected"
     }
   }
   ```

### Access Points

| Service | URL |
| --- | --- |
| API | <http://localhost:9004/api> |
| Swagger Docs | <http://localhost:9004/api/docs> |
| Redis Commander | <http://localhost:8081> (if using debug profile) |

## Troubleshooting

### Common Issues

#### Port Already in Use

```bash
# Find process using port 9004
lsof -i :9004
# Kill the process
kill -9 <PID>
```

#### Database Connection Failed

- Verify MySQL is running
- Check credentials in `.env`
- Ensure database exists

#### Redis Connection Failed

- Verify Redis is running
- Check Redis password in `.env`
- Test connection: `redis-cli ping`

#### Module Not Found

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

## Next Steps

- [Configuration Reference](./configuration.md)
- [Development Guide](../development/guide.md)
