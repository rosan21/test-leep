import winston from "winston";
import { ConsoleTransportInstance } from "winston/lib/winston/transports";

// ================================================
// CONFIG IMPORTS
// ================================================
import { loggerConfig } from "../../../config";

/**
 * Creates a Console transport for Winston logger.
 * This transport logs messages to the console.
 *
 * @returns {winston.transports.ConsoleTransportInstance | null} The Console transport instance or null if not enabled.
 */
export const createConsoleTransport = (): ConsoleTransportInstance | null => {
  if (!loggerConfig.console.enabled) return null;

  return new winston.transports.Console({
    level: loggerConfig.console.level,
    format:
      loggerConfig.console.format === "simple" ? winston.format.simple() : winston.format.json(),
  });
};
