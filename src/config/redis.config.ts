import Redis from "ioredis";

class RedisClient {
  private client: Redis | null;

  constructor() {
    this.client = null;
  }

  async connect() {
    if (this.client) return this.client;

    this.client = new Redis({
      host: process.env.REDIS_HOST,
      port: process.env.REDIS_PORT ? parseInt(process.env.REDIS_PORT) : 6379,
      password: process.env.REDIS_PASSWORD,
      retryStrategy: (times) => {
        return Math.min(times * 2000, 10000);
      },
      maxRetriesPerRequest: 3,
    });

    this.client.on("connect", () => console.log("---- Redis: Connected"));
    this.client.on("error", (err) => console.error("---- Redis: Error", (err as Error).message));
    this.client.on("close", () => console.log("---- Redis: Connection closed"));

    return this.client;
  }

  getClient() {
    return this.client && this.client.status === "ready" ? this.client : null;
  }

  isClientConnected(): boolean {
    return this.client !== null && this.client.status === "ready";
  }

  async disconnect() {
    if (this.client) {
      await this.client.quit();
    }
  }
}

const redisConfig = new RedisClient();
export { redisConfig };
export default redisConfig;
