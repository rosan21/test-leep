import { Request, Response, NextFunction } from "express";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { logger } from "@/core/logger/logger.service";

// ============================================================================
// CACHING IMPORTS
// ============================================================================
import { CacheService } from "@/core/cache/cache.service";
import { CacheKeyOptions, CacheMiddlewareOptions, CachedResponse } from "@/core/cache/types";

/**
 * Cache middleware factory function
 *
 * @param options Cache middleware options
 * @returns Express middleware function
 */
export function cacheMiddleware(options: CacheMiddlewareOptions) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const startTime = Date.now();

    try {
      // Generate cache key
      const keyOptions: CacheKeyOptions = options.keyGenerator
        ? options.keyGenerator(req)
        : {
            operation: options.operation,
            filters: { ...req.query, ...req.params },
            version: options.version || "v1",
          };

      const cacheKey = CacheService.generateKey(keyOptions);

      // Try to get cached data
      const cachedResponse = await CacheService.get<CachedResponse>(cacheKey);

      if (cachedResponse) {
        // Cache hit - return cached data
        const cacheAge = Date.now() - cachedResponse.timestamp;

        // Set cache headers
        res.set({
          "X-Cache": "HIT",
          "X-Cache-Key": cacheKey,
          "X-Cache-Age": Math.floor(cacheAge / 1000).toString(),
          "X-Response-Time": `${Date.now() - startTime}ms`,
          ...cachedResponse.headers,
        });

        // Call onCacheHit callback if provided
        if (options.onCacheHit) {
          options.onCacheHit(req, res, cachedResponse.data);
        }

        logger.debug("Cache hit", {
          key: cacheKey,
          cacheAge: `${Math.floor(cacheAge / 1000)}s`,
          responseTime: `${Date.now() - startTime}ms`,
        });

        res.status(cachedResponse.status).json(cachedResponse.data);
        return;
      }

      // Cache miss - continue to controller
      if (options.onCacheMiss) {
        options.onCacheMiss(req, res);
      }

      logger.debug("Cache miss", { key: cacheKey });

      // Intercept the response to cache it
      const originalJson = res.json;
      const originalStatus = res.status;
      let responseStatus = 200;

      // Override status method
      res.status = function (code: number) {
        responseStatus = code;
        return originalStatus.call(this, code);
      };

      // Override json method
      res.json = function (data: any) {
        // Check if we should cache this response
        const shouldCache = options.shouldCache ? options.shouldCache(req, res) : true;

        if (shouldCache && responseStatus >= 200 && responseStatus < 300) {
          // Prepare cache data
          const cacheData: CachedResponse = {
            data,
            status: responseStatus,
            headers: {
              "Content-Type": "application/json",
            },
            timestamp: Date.now(),
          };

          // Cache the response asynchronously
          CacheService.set(cacheKey, cacheData, {
            ttl: options.ttl,
            prefix: options.prefix,
          }).catch((error) => {
            logger.error("Failed to cache response:", { key: cacheKey, error });
          });

          logger.debug("Response cached", {
            key: cacheKey,
            ttl: options.ttl || 300,
            responseTime: `${Date.now() - startTime}ms`,
          });
        }

        // Set cache headers
        res.set({
          "X-Cache": "MISS",
          "X-Cache-Key": cacheKey,
          "X-Response-Time": `${Date.now() - startTime}ms`,
        });

        return originalJson.call(this, data);
      };

      next();
    } catch (error) {
      logger.error("Cache middleware error:", error);
      // Continue without caching on error
      next();
    }
  };
}

/**
 * Cache invalidation middleware
 */
export function cacheInvalidationMiddleware(patterns: string[]) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      // Invalidate cache after successful response
      const originalJson = res.json;

      res.json = function (data: any) {
        // Only invalidate on successful responses
        if (res.statusCode >= 200 && res.statusCode < 300) {
          // Invalidate cache patterns asynchronously
          Promise.all(patterns.map((pattern) => CacheService.deleteByPattern(pattern)))
            .then((results) => {
              const totalDeleted = results.reduce((sum, count) => sum + count, 0);
              logger.debug("Cache invalidated", { patterns, totalDeleted });
            })
            .catch((error) => {
              logger.error("Cache invalidation error:", { patterns, error });
            });
        }

        return originalJson.call(this, data);
      };

      next();
    } catch (error) {
      logger.error("Cache invalidation middleware error:", error);
      next();
    }
  };
}
