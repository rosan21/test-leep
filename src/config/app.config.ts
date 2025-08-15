import os from "os";
import fs from "fs";
import path from "path";
import jwt from "jsonwebtoken";

/**
 * Loads the public key for JWT verification from a specified path.
 * @returns The public key used for JWT verification
 */
const loadPublicKey = (): string => {
  try {
    const keyPath = path.resolve(process.cwd(), "src/config/keys/public.key");
    return fs.readFileSync(keyPath, "utf8");
  } catch (error) {
    throw new Error(
      `Failed to load public key for JWT verification: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
};

export const appConfig = {
  // Environment settings
  node_env: process.env.NODE_ENV || "development",

  // Server settings
  server: {
    port: process.env.PORT || 8003,
    requestLimit: "10mb",
    shutdownTimeout: 10000, // 10 seconds
    keepAliveTimeout: 120000, // 2 minutes
    headersTimeout: 125000, // 2 minutes + 5 seconds
  },

  // Cluster settings
  cluster: {
    enabled: process.env.NODE_ENV === "production",
    workerCount: process.env.NODE_ENV === "production" ? os.cpus().length : 1,
  },

  // JWT settings
  jwt: {
    publicKey: loadPublicKey(),
    algorithm: process.env.JWT_ALGORITHM || "RS256",
    allowedAlgorithms: [process.env.JWT_ALGORITHM || "RS256"] as jwt.Algorithm[],
  },

  // Mail server settings
  mail_server: {
    url: process.env.MAIL_SERVER_URL || "http://localhost:8005",
  },
};
