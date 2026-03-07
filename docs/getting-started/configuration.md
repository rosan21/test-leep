# Configuration Reference

Complete reference for all configuration options.

## Environment Variables

### Application Settings

| Variable | Description | Default | Required |
| --- | --- | --- | --- |
| `PORT` | Server port | `8009` | No |
| `NODE_ENV` | Environment mode | `development` | No |

### Database Configuration

| Variable | Description | Default | Required |
| --- | --- | --- | --- |
| `DATABASE_HOST` | MySQL host | `localhost` | Yes |
| `DATABASE_PORT` | MySQL port | `3306` | No |
| `DATABASE_USERNAME` | MySQL username | `root` | Yes |
| `DATABASE_PASSWORD` | MySQL password | - | Yes |
| `DATABASE_NAME` | Database name | `myapp` | Yes |
| `DB_POOL_SIZE` | Connection pool size | `50` | No |
| `DB_ACQUIRE_TIMEOUT` | Connection acquire timeout (ms) | `60000` | No |
| `DB_CONNECT_TIMEOUT` | Connection timeout (ms) | `60000` | No |
| `DB_QUEUE_LIMIT` | Queue limit | `50` | No |

### Redis Configuration

| Variable | Description | Default | Required |
| --- | --- | --- | --- |
| `REDIS_HOST` | Redis host | `localhost` | Yes |
| `REDIS_PORT` | Redis port | `6379` | No |
| `REDIS_USERNAME` | Redis username | `default` | No |
| `REDIS_PASSWORD` | Redis password | - | Yes |
| `REDIS_DB` | Redis database number | `0` | No |
| `REDIS_DEBUG` | Enable debug logging | `false` | No |

### RabbitMQ Configuration

| Variable | Description | Default | Required |
| --- | --- | --- | --- |
| `RABBITMQ_URL` | RabbitMQ broker connection URL | `amqp://localhost:5672` | No |
| `QUEUE_PREFETCH` | Consumer prefetch count | `2` | No |
| `MAX_RETRIES` | Maximum retry attempts (future retry handling) | `3` | No |

### AWS S3 Configuration

| Variable | Description | Default | Required |
| --- | --- | --- | --- |
| `AWS_BUCKET_NAME` | S3 bucket name | - | Yes |
| `AWS_BUCKET_REGION` | AWS region | `us-east-1` | No |
| `AWS_BUCKET_ACCESS_ID` | IAM access key ID | - | Yes |
| `AWS_BUCKET_SECRET_ACCESS_KEY` | IAM secret access key | - | Yes |
| `AWS_BUCKET_BASE_URL` | Base URL for file access | - | Yes |
| `AWS_BUCKET_ASSET_BASE_URL` | Asset base URL | - | No |

### AWS CloudWatch Configuration

| Variable | Description | Default | Required |
| --- | --- | --- | --- |
| `AWS_CLOUD_LOG_ACCESS_KEY` | CloudWatch access key | - | No |
| `AWS_CLOUD_LOG_SECRET_KEY` | CloudWatch secret key | - | No |
| `AWS_CLOUD_LOG_GROUP_NAME` | Log group name | `leep_report_log` | No |
| `AWS_CLOUD_LOG_STREAM_NAME` | Log stream name | `my-log-stream` | No |

### JWT Configuration

| Variable | Description | Default | Required |
| --- | --- | --- | --- |
| `JWT_ALGORITHM` | JWT signing algorithm | `RS256` | No |
| `JWT_PUBLIC_KEY` | Public key for verification | - | Yes |
| `JWT_PRIVATE_KEY` | Private key for signing | - | No |
| `JWT_KEYS_BASE64` | Decode JWT key values from base64 (`true` or `false`) | `false` | No |

### Logging Configuration

| Variable | Description | Default | Required |
| --- | --- | --- | --- |
| `LOG_CONSOLE_ENABLED` | Enable console logging | `true` | No |
| `LOG_CONSOLE_LEVEL` | Console log level | `info` | No |
| `LOG_CONSOLE_FORMAT` | Console format | `simple` | No |
| `LOG_FILE_LEVEL` | File log level | `debug` | No |
| `LOG_FILE_NAME` | Log file name | `app.log` | No |
| `LOG_DEFAULT_LEVEL` | Default log level | `info` | No |

## Example .env File

```env
# Application
PORT=8009
NODE_ENV=development

# Database
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USERNAME=root
DATABASE_PASSWORD=your_password
DATABASE_NAME=leep_report
DB_POOL_SIZE=50

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=your_redis_password
REDIS_DB=0

# RabbitMQ
RABBITMQ_URL=amqp://localhost:5672
QUEUE_PREFETCH=2
MAX_RETRIES=3

# AWS S3
AWS_BUCKET_NAME=your-bucket-name
AWS_BUCKET_REGION=us-east-1
AWS_BUCKET_ACCESS_ID=AKIAIOSFODNN7EXAMPLE
AWS_BUCKET_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
AWS_BUCKET_BASE_URL=https://your-bucket.s3.amazonaws.com

# JWT
JWT_ALGORITHM=RS256
JWT_PUBLIC_KEY="-----BEGIN PUBLIC KEY-----\n...\n-----END PUBLIC KEY-----"

# Optional: when keys are stored base64-encoded in env
# JWT_KEYS_BASE64=true
# JWT_PUBLIC_KEY="LS0tLS1CRUdJTiBQVUJMSUMgS0VZLS0tLS0KLi4uCi0tLS0tRU5EIFBVQkxJQyBLRVktLS0tLQ=="

# Logging
LOG_CONSOLE_ENABLED=true
LOG_CONSOLE_LEVEL=debug
LOG_FILE_LEVEL=debug
LOG_FILE_NAME=app.log
```

## Configuration Files

### TypeScript Configuration (`tsconfig.json`)

```json
{
  "compilerOptions": {
    "target": "ES2016",
    "module": "commonjs",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "baseUrl": "./src",
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

### Nodemon Configuration (`nodemon.json`)

```json
{
  "watch": ["src"],
  "ext": "ts,json",
  "ignore": ["src/**/*.spec.ts"],
  "exec": "ts-node -r tsconfig-paths/register src/server.ts"
}
```

## Security Notes

1. **Never commit `.env` files** to version control
2. Use strong passwords for database and Redis
3. Rotate JWT keys periodically
4. Use environment-specific configurations
5. Enable HTTPS in production
