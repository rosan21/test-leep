# Caching with Redis in Our Application

## Overview

### Redis Configuration (core/cache/redis.connection.ts)

- Singleton connection management
- Health monitoring
- Graceful shutdown handling

### Cache Service (core/cache/cache.service.ts)

- Generic caching operations
- Key generation with filters
- TTL management
- Pattern-based invalidation

### Cache Middleware (core/middleware/cache.middleware.ts)

- Automatic request/response caching
- Filter-aware key generation
- Cache headers management

---

## Examples

### Basic Cache usage operation/example

```typescript
import { CacheService } from './core/cache/cache.service';

// Set cache with TTL
await CacheService.set('my-key', data, { ttl: 600 }); // 10 minutes

// Get from cache
const cachedData = await CacheService.get<MyDataType>('my-key');

// Delete cache
await CacheService.delete('my-key');

// Pattern-based deletion
await CacheService.deleteByPattern('*dashboard*');
```

### Middleware usage example

```typescript
import { cacheMiddleware } from './core/middleware/cache.middleware';

// Simple caching
router.get('/api/data', 
  cacheMiddleware({
    operation: 'get-data',
    ttl: 300 // 5 minutes
  }), 
  controller
);

// Advanced caching with custom key generation
router.get('/api/filtered-data', 
  cacheMiddleware({
    operation: 'filtered-data',
    ttl: 600,
    keyGenerator: (req) => ({
      operation: 'filtered-data',
      filters: {
        category: req.query.category,
        dateRange: req.query.dateRange
      },
      userId: req.user?.id,
      version: 'v2'
    }),
    shouldCache: (req, res) => res.statusCode === 200
  }), 
  controller
);
```

### Cache Invalidation

```typescript
// In your service after data updates
await CacheService.deleteByPattern('*dashboard-stats*');

// Specific filter invalidation
const filters = { school_id: '123' };
const key = CacheService.generateKey({
  operation: 'dashboard-stats',
  filters,
  version: 'v1'
});
await CacheService.delete(key);
```

---

## Scaling to Other Endpoints

### Quick Implementation

1. Create Cache Middleware:

    ```typescript
    export const yourEndpointCache = cacheMiddleware({
    operation: 'your-endpoint',
    ttl: 300, // 5 minutes
    keyGenerator: (req) => ({
        operation: 'your-endpoint',
        filters: {
        // Extract relevant query parameters
        param1: req.query.param1,
        param2: req.query.param2
        },
        version: 'v1'
    })
    });
    ```

2. Apply to Route

    ```typescript
    router.get('/api/your-endpoint', yourEndpointCache, controller);
    ```

3. Add Invalidation (if needed)

    ```typescript
    // After data changes
    await CacheService.deleteByPattern('*your-endpoint*');
    ```

---

## Security Considerations

### Redis Security

- Password Protection: Always use REDIS_PASSWORD
- Network Isolation: Use Docker networks
- Limited Access: Bind to specific interfaces only

### Cache Security

- Key Sanitization: Automatic base64 encoding of filters
- User Isolation: Include user context in keys when needed
- Data Validation: Validate cached data before use

---

## Maintenance Tasks

### Daily Operations

```bash
# Check cache health
curl <http://localhost:9004/api/health>
```

### Monitoring Commands

```bash
# Redis CLI access
docker exec -it leep-redis redis-cli -a your_password

# Monitor Redis commands

docker exec -it leep-redis redis-cli -a your_password monitor

# Check memory usage

docker exec -it leep-redis redis-cli -a your_password info memory
```

---

## Troubleshooting

### Common Issues

1. Redis Connection Failed
    - Check if Redis is running
    - Verify password and connection details
    - Check Docker network connectivity

2. Cache Not Working
    - Check Redis health endpoint
    - Verify middleware order
    - Look for error logs

3. High Memory Usage
    - Monitor cache size
    - Adjust TTL values
    - Implement cache cleanup

---

## Debug Logging

Enable debug logging:

```bash
env NODE_ENV=development
REDIS_DEBUG=true
```

---

## More to improve

- **Implement for Other Endpoints:** Apply caching to frequently accessed endpoints
- **Add Metrics:** Implement cache hit/miss monitoring
- **Advanced Features:** Consider cache warming schedules
- **Clustering:** Scale Redis with cluster mode for high availability

---

## Key Benefits

- **Performance:** Faster response times for cached data
- **Scalability:** Reduced database load
- **Flexibility:** Easy to add caching to any endpoint
- **Reliability:** Graceful fallback to database
- **Monitoring:** Built-in health checks and metrics
