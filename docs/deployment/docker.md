# Docker Setup

## Overview

LEEP Report Stats provides Docker configurations for both development and production environments.

## Files

| File | Purpose |
| --- | --- |
| `Dockerfile` | Application container build |
| `docker-compose.yml` | Development services (Redis) |
| `docker-compose.prod.yml` | Production deployment (App + Redis) |

## Development Setup

### Start Redis Services

```bash
# Start Redis only
npm run services:up

# Start with Redis Commander (GUI)
npm run services:debug

# View logs
npm run services:logs

# Stop services
npm run services:down
```

### Run Application Locally

```bash
# Start Redis first
npm run services:up

# Run app in development mode
npm run dev
```

### Access Services

| Service | URL |
| --- | --- |
| Application | <http://localhost:3000> |
| Redis | localhost:6379 |
| Redis Commander | <http://localhost:8081> |

## Production Deployment

### Build and Deploy

```bash
# Build and start all services
npm run docker:prod

# Or manually
docker-compose -f docker-compose.prod.yml up -d --build

# Stop all services
npm run docker:prod:down
```

### View Logs

```bash
# All services
docker-compose -f docker-compose.prod.yml logs -f

# App only
docker-compose -f docker-compose.prod.yml logs -f app
```

## Dockerfile Explanation

### Multi-Stage Build

```dockerfile
# Stage 1: Build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json tsconfig.json ./
RUN npm ci --include=dev
COPY . .
RUN npm run build

# Stage 2: Production
FROM node:20-alpine AS production
WORKDIR /app

# Install Chromium for Puppeteer
RUN apk add --no-cache chromium

# Copy built application
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./

# Install production dependencies only
RUN npm ci --omit=dev

# Set environment
ENV NODE_ENV=production
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser

# Run as non-root user
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]
```

### Key Features

1. **Multi-stage build** - Smaller final image
2. **Alpine base** - Minimal footprint
3. **Non-root user** - Security best practice
4. **Chromium included** - For PDF generation

## docker-compose.yml (Development)

```yaml
services:
  redis:
    image: redis:7-alpine
    container_name: leep-redis
    ports:
      - "6379:6379"
    command: redis-server --appendonly yes --requirepass ${REDIS_PASSWORD}
    volumes:
      - redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 3s
      retries: 3

  redis-commander:
    image: rediscommander/redis-commander:latest
    container_name: leep-redis-commander
    ports:
      - "8081:8081"
    environment:
      - REDIS_HOSTS=local:redis:6379:0:${REDIS_PASSWORD}
    depends_on:
      - redis
    profiles:
      - debug

volumes:
  redis_data:
```

## docker-compose.prod.yml (Production)

```yaml
services:
  app:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: leep-report
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser
    env_file:
      - .env
    depends_on:
      redis:
        condition: service_healthy
    healthcheck:
      test: ["CMD", "node", "-e", "..."]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s

  redis:
    image: redis:7-alpine
    container_name: leep-redis
    command: redis-server --appendonly yes --requirepass ${REDIS_PASSWORD}
    volumes:
      - redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 3s
      retries: 3

volumes:
  redis_data:

networks:
  leep-network:
    driver: bridge
```

## Environment Variables

Create `.env` file:

```env
# Application
PORT=3000
NODE_ENV=production

# Database
DATABASE_HOST=host.docker.internal
DATABASE_PORT=3306
DATABASE_USERNAME=root
DATABASE_PASSWORD=password
DATABASE_NAME=leep_report

# Redis
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=your_redis_password

# AWS
AWS_BUCKET_NAME=your-bucket
AWS_BUCKET_REGION=us-east-1
AWS_BUCKET_ACCESS_ID=your-access-id
AWS_BUCKET_SECRET_ACCESS_KEY=your-secret-key
```

## Common Commands

### Container Management

```bash
# List running containers
docker ps

# Stop container
docker stop leep-report

# Remove container
docker rm leep-report

# View container logs
docker logs leep-report -f

# Execute command in container
docker exec -it leep-report sh
```

### Image Management

```bash
# Build image
docker build -t leep-report:latest .

# List images
docker images

# Remove image
docker rmi leep-report:latest

# Prune unused images
docker image prune
```

### Volume Management

```bash
# List volumes
docker volume ls

# Remove volume
docker volume rm leep-report-stats_redis_data

# Prune unused volumes
docker volume prune
```

## Troubleshooting

### Container Won't Start

```bash
# Check logs
docker logs leep-report

# Check container status
docker inspect leep-report
```

### Connection Issues

```bash
# Test Redis connection
docker exec -it leep-redis redis-cli ping

# Test network
docker network inspect leep-report-stats_leep-network
```

### Out of Memory

```bash
# Check memory usage
docker stats

# Increase memory limit in docker-compose
deploy:
  resources:
    limits:
      memory: 2G
```

### Puppeteer Issues

```bash
# Verify Chromium installation
docker exec -it leep-report which chromium-browser

# Check Puppeteer environment
docker exec -it leep-report printenv | grep PUPPETEER
```
