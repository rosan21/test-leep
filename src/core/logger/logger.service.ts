import winston, { Logger } from "winston";

// ================================================
// TRANSPORT IMPORTS
// ================================================
import { createConsoleTransport } from "./transports/console.transport";
import { createFileTransport } from "./transports/file.transport";
import { createCloudWatchTransport } from "./transports/cloudwatch.transport";

// ================================================
// LOGGER CONFIG IMPORTS
// ================================================
import { loggerConfig } from "@/config";

/**
 * LoggerService is a wrapper around Winston logger that provides
 * methods for logging at different levels (error, warn, info, debug, verbose).
 * It initializes transports based on the configuration.
 */
class LoggerService {
  private logger!: Logger;

  /**
   * Constructor initializes the logger with configured transports.
   */
  constructor() {
    this.initializeLogger();
  }

  /**
   * Initializes the Winston logger with configured transports.
   * It sets up console, file, and CloudWatch transports based on the configuration.
   */
  private initializeLogger() {
    const transports = [
      createConsoleTransport(),
      createFileTransport(),
      createCloudWatchTransport(),
    ].filter(Boolean) as winston.transport[];

    // SAFETY CHECK: If everything is null/disabled, force a Console transport
    // so we can actually see the "Environment validation failed" errors!
    if (transports.length === 0) {
      transports.push(
        new winston.transports.Console({
          format: winston.format.simple(),
        }),
      );
    }

    this.logger = winston.createLogger({
      level: loggerConfig.defaultLevel || "info",
      format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
      transports,
    });
  }

  /**
   * Error handling method to log errors.
   * @param message - The error message or object to log.
   * @param meta - Additional metadata to log with the error.
   */
  public error(message: string | any, meta?: unknown) {
    this.logger.error(message, meta);
  }

  /**
   * Warning handling method to log warnings.
   * @param message - The warning message or object to log.
   * @param meta - Additional metadata to log with the warning.
   */
  public warn(message: string | any, meta?: unknown) {
    this.logger.warn(message, meta);
  }

  /**
   * Info handling method to log informational messages.
   * @param message - The info message or object to log.
   * @param meta - Additional metadata to log with the info message.
   */
  public info(message: string | any, meta?: unknown) {
    this.logger.info(message, meta);
  }

  /**
   * Debug handling method to log debug messages.
   * @param message - The debug message or object to log.
   * @param meta - Additional metadata to log with the debug message.
   */
  public debug(message: string | any, meta?: unknown) {
    this.logger.debug(message, meta);
  }

  /**
   * Verbose handling method to log verbose messages.
   * @param message - The verbose message or object to log.
   * @param meta - Additional metadata to log with the verbose message.
   */
  public verbose(message: string | any, meta?: unknown) {
    this.logger.verbose(message, meta);
  }
}

export const logger = new LoggerService();
