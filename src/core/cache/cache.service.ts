import { logger } from "@/core/logger/logger.service";
import redisConfig from "@/config/redis.config";
import { CacheKeyOptions, CacheOptions } from "./types";

export class CacheService {
  private static readonly DEFAULT_TTL = 300; // 5 minutes
  private static readonly DEFAULT_PREFIX = "leep-api";

  /**
   * Generate a cache key based on operation and filters
   */
  public static generateKey(options: CacheKeyOptions): string {
    const { operation, filters = {}, userId, version = "v1" } = options;

    // Sort filters to ensure consistent key generation
    const sortedFilters = Object.keys(filters)
      .sort()
      .reduce(
        (acc, key) => {
          if (filters[key] !== null && filters[key] !== undefined) {
            acc[key] = filters[key];
          }
          return acc;
        },
        {} as Record<string, any>,
      );

    const filterString =
      Object.keys(sortedFilters).length > 0
        ? `:${Buffer.from(JSON.stringify(sortedFilters)).toString("base64")}`
        : "";

    const userString = userId ? `:user:${userId}` : "";

    return `${this.DEFAULT_PREFIX}:${version}:${operation}${filterString}${userString}`;
  }

  /**
   * Get cached data
   */
  public static async get<T>(key: string): Promise<T | null> {
    try {
      if (!redisConfig.isClientConnected()) {
        logger.warn("Redis client not connected, skipping cache get");
        return null;
      }

      const client = redisConfig.getClient();
      if (!client) return null;

      const cached = await client.get(key);

      if (!cached) {
        logger.debug(`Cache miss for key: ${key}`);
        return null;
      }

      logger.debug(`Cache hit for key: ${key}`);
      return JSON.parse(cached) as T;
    } catch (error) {
      logger.error("Cache get error:", { key, error });
      return null;
    }
  }

  /**
   * Set cached data
   */
  public static async set<T>(key: string, data: T, options: CacheOptions = {}): Promise<boolean> {
    try {
      if (!redisConfig.isClientConnected()) {
        logger.warn("Redis client not connected, skipping cache set");
        return false;
      }

      const client = redisConfig.getClient();
      if (!client) return false;

      const ttl = options.ttl || this.DEFAULT_TTL;
      const serializedData = JSON.stringify(data);

      await client.setex(key, ttl, serializedData);

      logger.debug(`Cache set for key: ${key}, TTL: ${ttl}s`);
      return true;
    } catch (error) {
      logger.error("Cache set error:", { key, error });
      return false;
    }
  }

  /**
   * Delete cached data
   */
  public static async delete(key: string): Promise<boolean> {
    try {
      if (!redisConfig.isClientConnected()) {
        logger.warn("Redis client not connected, skipping cache delete");
        return false;
      }

      const client = redisConfig.getClient();
      if (!client) return false;

      const result = await client.del(key);

      logger.debug(`Cache delete for key: ${key}, result: ${result}`);
      return result > 0;
    } catch (error) {
      logger.error("Cache delete error:", { key, error });
      return false;
    }
  }

  /**
   * Delete multiple keys by pattern
   */
  public static async deleteByPattern(pattern: string): Promise<number> {
    try {
      if (!redisConfig.isClientConnected()) {
        logger.warn("Redis client not connected, skipping pattern delete");
        return 0;
      }

      const client = redisConfig.getClient();
      if (!client) return 0;

      const keys = await client.keys(pattern);

      if (keys.length === 0) {
        return 0;
      }

      const result = await client.del(...keys);
      logger.debug(`Cache pattern delete: ${pattern}, deleted ${result} keys`);
      return result;
    } catch (error) {
      logger.error("Cache pattern delete error:", { pattern, error });
      return 0;
    }
  }

  /**
   * Clear all cache
   */
  public static async clear(): Promise<boolean> {
    try {
      if (!redisConfig.isClientConnected()) {
        logger.warn("Redis client not connected, skipping cache clear");
        return false;
      }

      const client = redisConfig.getClient();
      if (!client) return false;

      await client.flushdb();

      logger.info("Cache cleared");
      return true;
    } catch (error) {
      logger.error("Cache clear error:", error);
      return false;
    }
  }

  /**
   * Get cache statistics
   */
  public static async getStats(): Promise<Record<string, any> | null> {
    try {
      if (!redisConfig.isClientConnected()) {
        return null;
      }

      const client = redisConfig.getClient();
      if (!client) return null;

      const info = await client.info("memory");
      const keyspace = await client.info("keyspace");

      return {
        memory: info,
        keyspace: keyspace,
        connected: true,
      };
    } catch (error) {
      logger.error("Cache stats error:", error);
      return null;
    }
  }

  /**
   * Health check for Redis connection
   */
  public static async healthCheck(): Promise<boolean> {
    try {
      if (!redisConfig.isClientConnected()) {
        return false;
      }

      const client = redisConfig.getClient();
      if (!client) return false;

      const result = await client.ping();
      return result === "PONG";
    } catch (error) {
      logger.error("Cache health check error:", error);
      return false;
    }
  }
}
