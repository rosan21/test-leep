# Logging

## Overview

The logging system uses Winston for structured logging with multiple transports including console, file, and AWS CloudWatch.

## Location

```
src/core/logger/
├── logger.service.ts              # Main logger
└── transports/
    ├── console.transport.ts       # Console output
    ├── file.transport.ts          # File logging
    └── cloudwatch.transport.ts    # AWS CloudWatch
```

## Configuration

### Environment Variables

```env
LOG_CONSOLE_ENABLED=true
LOG_CONSOLE_LEVEL=debug
LOG_CONSOLE_FORMAT=simple
LOG_FILE_LEVEL=debug
LOG_FILE_NAME=app.log
LOG_DEFAULT_LEVEL=info
```

### Log Levels

| Level | Priority | Description |
|-------|----------|-------------|
| error | 0 | Error conditions |
| warn | 1 | Warning conditions |
| info | 2 | Informational messages |
| debug | 3 | Debug information |
| verbose | 4 | Verbose output |

## Usage

### Basic Logging

```typescript
import { logger } from '@/core/logger/logger.service';

// Info level
logger.info('Server started', { port: 3000 });

// Warning
logger.warn('Cache miss', { key: 'user:123' });

// Error
logger.error('Database connection failed', { error: err.message });

// Debug
logger.debug('Processing request', { requestId: 'req-123' });
```

### With Context

```typescript
logger.info('Report generated', {
  requestId: req.id,
  userId: req.user.id,
  school: schoolId,
  duration: Date.now() - startTime
});
```

## Transports

### Console Transport

Outputs to stdout/stderr with optional colorization.

```typescript
// Configuration
{
  level: process.env.LOG_CONSOLE_LEVEL || 'info',
  format: process.env.LOG_CONSOLE_FORMAT === 'json'
    ? winston.format.json()
    : winston.format.simple()
}
```

### File Transport

Writes logs to file with rotation support.

```typescript
// Configuration
{
  filename: process.env.LOG_FILE_NAME || 'app.log',
  level: process.env.LOG_FILE_LEVEL || 'debug',
  maxsize: 5242880,  // 5MB
  maxFiles: 5
}
```

### CloudWatch Transport

Sends logs to AWS CloudWatch for centralized logging.

```typescript
// Configuration
{
  logGroupName: process.env.AWS_CLOUD_LOG_GROUP_NAME,
  logStreamName: process.env.AWS_CLOUD_LOG_STREAM_NAME,
  awsAccessKeyId: process.env.AWS_CLOUD_LOG_ACCESS_KEY,
  awsSecretKey: process.env.AWS_CLOUD_LOG_SECRET_KEY,
  awsRegion: process.env.AWS_BUCKET_REGION
}
```

## Log Format

### JSON Format (Production)

```json
{
  "timestamp": "2024-01-31T10:30:00.000Z",
  "level": "info",
  "message": "Report generated successfully",
  "requestId": "req-123",
  "userId": "user-456",
  "school": 1,
  "duration": 5234
}
```

### Simple Format (Development)

```
2024-01-31 10:30:00 [INFO]: Report generated successfully - requestId=req-123 userId=user-456
```

## Request Logging

### Morgan-style HTTP Logging

```typescript
// Middleware logs all requests
app.use(requestLoggerMiddleware);

// Output
// GET /api/report/grade-9/chapter-1 200 5234ms
```

### Request Context

```typescript
// Attach request ID for tracing
app.use((req, res, next) => {
  req.id = uuid();
  logger.info('Request received', {
    requestId: req.id,
    method: req.method,
    path: req.path
  });
  next();
});
```

## Error Logging

### Centralized Error Handler

```typescript
import { CentralizedErrorHandler } from '@/shared/services/error-handle.service';

CentralizedErrorHandler.handleError(error, {
  requestId: req.id,
  userId: req.user?.id,
  path: req.path
});
```

### Error Log Format

```json
{
  "timestamp": "2024-01-31T10:30:00.000Z",
  "level": "error",
  "message": "Database query failed",
  "error": {
    "name": "QueryError",
    "message": "Connection refused",
    "stack": "Error: Connection refused\n    at ..."
  },
  "context": {
    "requestId": "req-123",
    "query": "SELECT * FROM users",
    "params": "[REDACTED]"
  }
}
```

## Best Practices

### 1. Include Context

```typescript
// Good
logger.info('User created', { userId, email, school });

// Bad
logger.info('User created');
```

### 2. Use Appropriate Levels

```typescript
// Error: System failures
logger.error('Database connection lost');

// Warn: Recoverable issues
logger.warn('Cache unavailable, using fallback');

// Info: Normal operations
logger.info('Report generated');

// Debug: Development details
logger.debug('Query executed', { sql, params });
```

### 3. Sanitize Sensitive Data

```typescript
// Don't log passwords, tokens, etc.
logger.info('User authenticated', {
  userId: user.id,
  // password: user.password  // Never!
});
```

### 4. Structured Logging

```typescript
// Good - searchable
logger.info('Order processed', { orderId: 123, amount: 99.99 });

// Bad - hard to search
logger.info(`Order 123 processed for $99.99`);
```

## Monitoring

### Log Aggregation

CloudWatch logs can be queried using CloudWatch Insights:

```sql
fields @timestamp, @message
| filter level = 'error'
| sort @timestamp desc
| limit 100
```

### Alerts

Set up CloudWatch alarms for:
- Error rate thresholds
- Response time anomalies
- Failed authentication attempts
