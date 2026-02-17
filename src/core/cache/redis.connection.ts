import { createClient, RedisClientType } from "redis";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { logger } from "@/core/logger/logger.service";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { redisConfig } from "@/config";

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
      logger.info(
        `Initializing Redis connection to host: ${redisConfig.host}, port: ${redisConfig.port}`,
      );

      this.client = createClient({
        socket: {
          host: redisConfig.host,
          port: redisConfig.port,
          connectTimeout: redisConfig.connectTimeout,
          //   commandTimeout: redisConfig.commandTimeout,
          tls: redisConfig.tls ? true : undefined,
          reconnectStrategy: (retries) => {
            const delay = Math.min(retries * 100, 3000);
            return delay;
          },
        },
        username: redisConfig.username,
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
