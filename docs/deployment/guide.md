# Deployment Guide

## Overview

This guide covers deploying LEEP Report Stats to production environments.

## Deployment Options

### 1. Docker (Recommended)

```bash
# Build and deploy with Docker Compose
npm run docker:prod
```

### 2. Direct Node.js

```bash
npm run build
NODE_ENV=production npm start
```

### 3. PM2 Process Manager

```bash
npm run build
pm2 start dist/server.js --name leep-report
```

## Pre-Deployment Checklist

### Environment Configuration

- [ ] All required environment variables set
- [ ] Database credentials configured
- [ ] Redis credentials configured
- [ ] AWS credentials configured
- [ ] JWT keys configured

### Infrastructure

- [ ] MySQL database accessible
- [ ] Redis server running
- [ ] S3 bucket created with proper permissions
- [ ] CloudWatch log group created (if using)
- [ ] SSL/TLS certificates ready

### Application

- [ ] TypeScript compiled successfully (`npm run build`)
- [ ] All tests passing (`npm test`)
- [ ] No ESLint errors (`npm run eslint`)

## Docker Deployment

### Build Image

```bash
docker build -t leep-report:latest .
```

### Run with Docker Compose

```bash
# Production (includes app + Redis)
docker-compose -f docker-compose.prod.yml up -d

# View logs
docker-compose -f docker-compose.prod.yml logs -f
```

### Environment File

Create `.env` file with production values:

```env
NODE_ENV=production
PORT=9004

# Database
DATABASE_HOST=db.example.com
DATABASE_PORT=3306
DATABASE_USERNAME=prod_user
DATABASE_PASSWORD=secure_password
DATABASE_NAME=leep_report_prod
DB_POOL_SIZE=100

# Redis
REDIS_HOST=redis.example.com
REDIS_PORT=6379
REDIS_PASSWORD=secure_redis_password

# AWS
AWS_BUCKET_NAME=leep-reports-prod
AWS_BUCKET_REGION=us-east-1
AWS_BUCKET_ACCESS_ID=AKIAXXXXXXXX
AWS_BUCKET_SECRET_ACCESS_KEY=xxxxxxxxxx

# JWT
JWT_ALGORITHM=RS256
JWT_PUBLIC_KEY="-----BEGIN PUBLIC KEY-----\n...\n-----END PUBLIC KEY-----"
# JWT_KEYS_BASE64=true
```

## Direct Deployment

### 1. Install Dependencies

```bash
npm ci --production
```

### 2. Build Application

```bash
npm run build
```

### 3. Start Server

```bash
NODE_ENV=production node dist/server.js
```

### 4. Using PM2

```bash
# Install PM2
npm install -g pm2

# Start application
pm2 start dist/server.js --name leep-report -i max

# Save process list
pm2 save

# Setup startup script
pm2 startup
```

### PM2 Ecosystem File

```javascript
// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'leep-report',
    script: 'dist/server.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 9004
    },
    max_memory_restart: '1G',
    error_file: './logs/error.log',
    out_file: './logs/out.log'
  }]
};
```

## Reverse Proxy Configuration

### Nginx

```nginx
upstream leep_backend {
    server 127.0.0.1:9004;
    keepalive 64;
}

server {
    listen 80;
    server_name api.example.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name api.example.com;

    ssl_certificate /etc/ssl/certs/api.example.com.crt;
    ssl_certificate_key /etc/ssl/private/api.example.com.key;

    location / {
        proxy_pass http://leep_backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Health Checks

### Endpoint

```bash
GET /api/health
```

### Response

```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "redis": "connected",
    "uptime": 12345
  }
}
```

### Docker Health Check

```dockerfile
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD node -e "require('http').get('http://localhost:9004/api/health', (res) => { process.exit(res.statusCode === 200 ? 0 : 1) })"
```

## Monitoring

### Logs

- Application logs: `app.log`
- AWS CloudWatch: Configured log group
- Docker: `docker logs leep-report`

### Metrics

- Response times
- Error rates
- Memory usage
- CPU usage

## Scaling

### Horizontal Scaling

The application supports clustering out of the box:

```typescript
// server.ts uses Node.js cluster
if (cluster.isPrimary) {
  // Fork workers
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }
}
```

### Load Balancing

Use a load balancer (Nginx, AWS ALB) to distribute traffic across multiple instances.

## Rollback Procedure

### Docker

```bash
# Tag current version before deployment
docker tag leep-report:latest leep-report:backup

# If rollback needed
docker tag leep-report:backup leep-report:latest
docker-compose -f docker-compose.prod.yml up -d
```

### PM2

```bash
# Revert to previous deployment
pm2 revert leep-report
```

## Security Considerations

1. **HTTPS Only** - Use SSL/TLS in production
2. **Firewall** - Restrict access to necessary ports
3. **Secrets** - Use environment variables, not config files
4. **Updates** - Keep dependencies updated
5. **Monitoring** - Set up alerts for suspicious activity
