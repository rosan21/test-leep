import redisClient from "@/config/redis.config";

export const redisConnection = async () => {
  try {
    await redisClient.connect();
  } catch (error) {
    console.error("Failed to connect to Redis:", error);
  }
};

export const redisDisconnection = async () => {
  try {
    await redisClient.disconnect();
  } catch (error) {
    console.error("Failed to disconnect from Redis:", error);
  }
};
