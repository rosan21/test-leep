import redisClient from "@/config/redis.config";
import { logger } from "@/core/logger/logger.service";

export const redisConnection = async () => {
  try {
    await redisClient.connect();
  } catch (error) {
    logger.error("Failed to connect to Redis", error);
    throw error;
  }
};

export const redisDisconnection = async () => {
  try {
    await redisClient.disconnect();
  } catch (error) {
    logger.error("Failed to disconnect from Redis", error);
    throw error;
  }
};
