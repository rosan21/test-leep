import { RequestUser } from "../src/shared/types";

// Extend Express Request interface
declare module "express-serve-static-core" {
  interface Request {
    user?: RequestUser;
    ip?: string;
    pending?: boolean; // Indicates if the request is pending approval
  }
}

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      // Application Configuration
      PORT: number;
      NODE_ENV: "development" | "production" | "test";
      // Mail Server Configuration
      MAIL_SERVER_URL: string;
      // JWT Configuration
      JWT_ALGORITHM: string;
      JWT_PRIVATE_KEY: string;
      JWT_PUBLIC_KEY: string;
      // Database Configuration
      DATABASE_HOST: string;
      DATABASE_USERNAME: string;
      DATABASE_PASSWORD: string;
      DATABASE_NAME: string;
      // AWS S3 Configuration
      AWS_BUCKET_NAME: string;
      AWS_BUCKET_REGION: string;
      AWS_BUCKET_ACCESS_ID: string;
      AWS_BUCKET_SECRET_ACCESS_KEY: string;
      AWS_BUCKET_BASE_URL: string;
      AWS_BUCKET_ASSET_BASE_URL: string;
      // AWS CloudWatch Configuration
      AWS_CLOUD_LOG_ACCESS_KEY: string;
      AWS_CLOUD_LOG_SECRET_KEY: string;
      AWS_CLOUD_LOG_GROUP_NAME: string;
      AWS_CLOUD_LOG_STREAM_NAME: string;
      // Local Logging Configuration
      LOG_CONSOLE_ENABLED: "true" | "false";
      LOG_CONSOLE_LEVEL: "debug" | "info" | "warn" | "error";
      LOG_CONSOLE_FORMAT: "json" | "simple";
      LOG_FILE_LEVEL: "debug" | "info" | "warn" | "error";
      LOG_FILE_NAME: string;
      LOG_DEFAULT_LEVEL: "info" | "debug" | "warn" | "error";
    }
  }
}

export {};
