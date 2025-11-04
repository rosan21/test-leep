import os from "os";
import jwt from "jsonwebtoken";

const getKey = (envVar: string | undefined, keyName: string): string => {
  if (envVar) {
    return envVar.replace(/\\n/g, "\n").trim();
  }
  throw new Error(`No valid ${keyName} found`);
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
    algorithm: process.env.JWT_ALGORITHM || "RS256",
    allowedAlgorithms: [process.env.JWT_ALGORITHM || "RS256"] as jwt.Algorithm[],
    private_key: getKey(process.env.JWT_PRIVATE_KEY, "private key"),
    public_key: getKey(process.env.JWT_PUBLIC_KEY, "public key"),
  },

  // Mail server settings
  mail_server: {
    url: process.env.MAIL_SERVER_URL || "http://localhost:8005",
  },
};
