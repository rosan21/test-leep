// =======================================================================
// CONFIG IMPORTS
// =======================================================================
import { awsConfig } from "./aws.config";

export interface LoggerConfig {
  // Transport configurations
  console: {
    enabled: boolean;
    level?: string;
    format?: "json" | "simple";
  };
  file: {
    enabled: boolean;
    level?: string;
    filename?: string;
  };
  cloudWatch: {
    enabled: boolean;
    level?: string;
    logGroupName?: string;
    logStreamName?: string;
  };
  // Global logger settings
  defaultLevel?: string;
}

export const loggerConfig: LoggerConfig = {
  console: {
    enabled: process.env.LOG_CONSOLE_ENABLED !== "false",
    level: process.env.LOG_CONSOLE_LEVEL || "debug",
    format: process.env.LOG_CONSOLE_FORMAT === "json" ? "json" : "simple",
  },
  file: {
    enabled: process.env.NODE_ENV !== "production",
    level: process.env.LOG_FILE_LEVEL || "debug",
    filename: process.env.LOG_FILE_NAME || "app.log",
  },
  cloudWatch: {
    enabled: !!awsConfig.cloudWatch.accessKeyId,
    level: "info",
    logGroupName: awsConfig.cloudWatch.logGroupName,
    logStreamName: awsConfig.cloudWatch.logStreamName,
  },
  defaultLevel: process.env.LOG_DEFAULT_LEVEL || "info",
};
