# Caching Layer (Redis)

## Overview

The caching layer uses Redis for high-performance data caching, reducing database load and improving response times.

## Location

```
src/core/cache/
├── redis.connection.ts    # Redis client singleton
└── cache.service.ts       # Cache operations
```

## Configuration

### Environment Variables

```env
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_USERNAME=default
REDIS_PASSWORD=your_password
REDIS_DB=0
REDIS_DEBUG=false
```

### Connection Settings

```typescript
const redisConfig = {
  socket: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379'),
    connectTimeout: 10000,
    commandTimeout: 5000
  },
  username: process.env.REDIS_USERNAME || 'default',
  password: process.env.REDIS_PASSWORD,
  database: parseInt(process.env.REDIS_DB || '0')
};
```

## Cache Service

### Initialize Connection

```typescript
import { initializeRedis } from '@/core/cache/redis.connection';

// Called during app startup
await initializeRedis();
```

### Generate Cache Key

```typescript
import { CacheService } from '@/core/cache/cache.service';

const key = CacheService.generateKey({
  operation: 'dashboard-stats',
  filters: { school_id: 1, grade: '9' },
  userId: 'user-123'
});
// Result: "leep-api:v1:dashboard-stats:eyJzY2hvb2xfaWQiOjF9:user-123"
```

### Get Cached Data

```typescript
const cachedData = await CacheService.get<DashboardStats>(key);

if (cachedData) {
  return cachedData; // Cache hit
}
// Cache miss - fetch from database
```

### Set Cache Data

```typescript
await CacheService.set(key, data, {
  ttl: 300 // 5 minutes (default)
});
```

### Delete Cache Entry

```typescript
// Single key
await CacheService.delete(key);

// Pattern-based deletion
await CacheService.deleteByPattern('leep-api:v1:dashboard-stats:*');
```

### Clear All Cache

```typescript
// Flush entire database - use with caution!
await CacheService.clear();
```

### Health Check

```typescript
const isHealthy = await CacheService.healthCheck();
// Returns true if Redis is connected and responsive
```

### Get Statistics

```typescript
const stats = await CacheService.getStats();
// {
//   connected: true,
//   usedMemory: "1.5M",
//   connectedClients: 5,
//   hitRate: "85%"
// }
```

## Cache Middleware

### Response Caching

```typescript
import { cacheMiddleware } from '@/core/middleware/cache.middleware';

// Apply to route
router.get('/dashboard-stats',
  cacheMiddleware({ ttl: 300 }),
  dashboardController
);
```

### Options

```typescript
interface CacheOptions {
  ttl?: number;              // Time to live in seconds (default: 300)
  keyGenerator?: (req) => string;  // Custom key generator
  condition?: (req) => boolean;    // Cache condition
}
```

### Cache Invalidation

```typescript
import { cacheInvalidationMiddleware } from '@/core/middleware/cache.middleware';

// Invalidate cache when data changes
router.post('/update-data',
  cacheInvalidationMiddleware(['dashboard-stats:*']),
  updateController
);
```

## Cache Key Structure

```
leep-api:v1:{operation}:{filters_base64}:{userId}
```

### Components

| Part | Description |
|------|-------------|
| `leep-api` | Application prefix |
| `v1` | Cache version |
| `{operation}` | Operation identifier |
| `{filters_base64}` | Base64-encoded filters |
| `{userId}` | User identifier (optional) |

### Examples

```
leep-api:v1:dashboard-stats:eyJzY2hvb2xfaWQiOjF9:user-123
leep-api:v1:assessment:eyJncmFkZSI6IjkifQ==
leep-api:v1:posts:e30=
```

## TTL Guidelines

| Data Type | TTL | Reason |
|-----------|-----|--------|
| Dashboard stats | 5 min | Frequently accessed |
| Report data | 10 min | Semi-static |
| User preferences | 30 min | Rarely changes |
| Configuration | 1 hour | Static data |

## Error Handling

### Graceful Degradation

```typescript
try {
  const cached = await CacheService.get(key);
  if (cached) return cached;
} catch (error) {
  // Log error but continue without cache
  logger.warn('Cache unavailable, fetching from database');
}

// Fetch from database
const data = await fetchFromDatabase();

// Try to cache (non-blocking)
CacheService.set(key, data).catch(() => {});

return data;
```

### Connection Recovery

The Redis client automatically reconnects with exponential backoff:

```typescript
// Events handled internally
client.on('error', (err) => logger.error('Redis error', err));
client.on('reconnecting', () => logger.info('Redis reconnecting'));
client.on('ready', () => logger.info('Redis ready'));
```

## Best Practices

### 1. Use Appropriate TTLs

```typescript
// Short TTL for frequently changing data
await CacheService.set(key, liveStats, { ttl: 60 });

// Longer TTL for static data
await CacheService.set(key, config, { ttl: 3600 });
```

### 2. Include User Context When Needed

```typescript
// User-specific cache
const key = CacheService.generateKey({
  operation: 'user-dashboard',
  userId: req.user.id
});

// Shared cache (no userId)
const key = CacheService.generateKey({
  operation: 'global-stats'
});
```

### 3. Invalidate on Updates

```typescript
// After data update
await updateDatabase(data);
await CacheService.deleteByPattern(`${operation}:*`);
```

### 4. Handle Cache Failures Gracefully

```typescript
// Don't let cache failures break the application
const data = await CacheService.get(key).catch(() => null);
```
