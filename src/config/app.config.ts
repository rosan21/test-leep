import os from "os";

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
    secret: process.env.JWT_SECRET || "super_secret",
  },
};
