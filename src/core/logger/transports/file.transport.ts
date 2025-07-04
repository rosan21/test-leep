import winston from "winston";
import { FileTransportInstance } from "winston/lib/winston/transports";

// ================================================
// CONFIG IMPORTS
// ================================================
import { loggerConfig } from "../../../config";

/**
 * Creates a File transport for Winston logger.
 * This transport logs messages to a file.
 *
 * @returns {winston.transports.FileTransportInstance | null} The File transport instance or null if not enabled.
 */
export const createFileTransport = (): FileTransportInstance | null => {
  if (!loggerConfig.file.enabled || !loggerConfig.file.filename) return null;

  return new winston.transports.File({
    filename: loggerConfig.file.filename,
    level: loggerConfig.file.level,
  });
};
