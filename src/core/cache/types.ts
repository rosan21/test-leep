import { Request, Response } from "express";

export interface RedisConfig {
  host: string;
  port: number;
  password?: string;
  db: number;
  maxRetriesPerRequest: number;
  retryDelayOnFailover: number;
  enableOfflineQueue: boolean;
  connectTimeout: number;
  commandTimeout: number;
}

export interface CacheOptions {
  ttl?: number; // Time to live in seconds
  prefix?: string;
  compress?: boolean;
}

export interface CacheKeyOptions {
  operation: string;
  filters?: Record<string, any>;
  userId?: string;
  version?: string;
}

export interface CacheMiddlewareOptions extends CacheOptions {
  operation: string;
  version?: string;
  keyGenerator?: (req: Request) => CacheKeyOptions;
  shouldCache?: (req: Request, res: Response) => boolean;
  onCacheHit?: (req: Request, res: Response, data: any) => void;
  onCacheMiss?: (req: Request, res: Response) => void;
}

export interface CachedResponse {
  data: any;
  status: number;
  headers?: Record<string, string>;
  timestamp: number;
}
