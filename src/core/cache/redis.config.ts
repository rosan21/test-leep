import { createClient, RedisClientType } from "redis";

// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { RedisConfig } from "./types";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { logger } from "../logger/logger.service";

export const redisConfig: RedisConfig = {
  host: process.env.REDIS_HOST || "localhost",
  port: parseInt(process.env.REDIS_PORT || "6379"),
  password: process.env.REDIS_PASSWORD,
  db: parseInt(process.env.REDIS_DB || "0"),
  maxRetriesPerRequest: 3,
  retryDelayOnFailover: 100,
  enableOfflineQueue: false,
  connectTimeout: 10000,
  commandTimeout: 5000,
};

class RedisConnection {
  private static instance: RedisConnection;
  private client: RedisClientType | null = null;
  private isConnected: boolean = false;

  private constructor() {}

  /**
   * Get the singleton instance of RedisConnection
   *
   * @returns RedisConnection instance
   */
  public static getInstance(): RedisConnection {
    if (!RedisConnection.instance) {
      RedisConnection.instance = new RedisConnection();
    }
    return RedisConnection.instance;
  }

  /**
   * Connect to Redis server
   *
   * @returns Promise<void>
   */
  public async connect(): Promise<void> {
    if (this.isConnected && this.client) {
      return;
    }

    try {
      this.client = createClient({
        socket: {
          host: redisConfig.host,
          port: redisConfig.port,
          connectTimeout: redisConfig.connectTimeout,
          //   commandTimeout: redisConfig.commandTimeout,
        },
        password: redisConfig.password,
        database: redisConfig.db,
      });

      // Event listeners
      this.client.on("connect", () => {
        logger.info("Redis client connecting...");
      });

      this.client.on("ready", () => {
        logger.info("Redis client connected and ready");
        this.isConnected = true;
      });

      this.client.on("error", (err) => {
        logger.error("Redis client error:", err);
        this.isConnected = false;
      });

      this.client.on("end", () => {
        logger.warn("Redis client connection ended");
        this.isConnected = false;
      });

      this.client.on("reconnecting", () => {
        logger.info("Redis client reconnecting...");
      });

      await this.client.connect();
    } catch (error) {
      logger.error("Failed to connect to Redis:", error);
      this.isConnected = false;
      throw error;
    }
  }

  /**
   * Disconnect from Redis
   *
   * @returns Promise<void>
   */
  public async disconnect(): Promise<void> {
    if (this.client) {
      await this.client.quit();
      this.client = null;
      this.isConnected = false;
      logger.info("Redis client disconnected");
    }
  }

  /**
   * Get the Redis client
   *
   * @returns Redis client
   */
  public getClient(): RedisClientType {
    if (!this.client || !this.isConnected) {
      throw new Error("Redis client is not connected");
    }
    return this.client;
  }

  /**
   * Check if the client is connected
   *
   * @returns boolean
   */
  public isClientConnected(): boolean {
    return this.isConnected && this.client !== null;
  }
}

export const redisConnection = RedisConnection.getInstance();
