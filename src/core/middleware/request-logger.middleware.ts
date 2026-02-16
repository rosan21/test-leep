import morgan from "morgan";

// =======================================================================
// LOGGER IMPORTS
// =======================================================================
import { logger } from "@/core/logger/logger.service";

// Stream to integrate with your Winston logger
const stream = {
  write: (message: string) => {
    logger.info(message.trim());
  },
};

/**
 * Morgan middleware for logging HTTP requests.
 * This logger uses the Winston logger to log requests in a format similar to the existing logging.
 */
const morganLogger = morgan(
  ":method :url :status :res[content-length] - :response-time ms :remote-addr",
  { stream },
);

// Alternative: JSON format to match your current logging
const morganJsonLogger = morgan(
  (tokens, req, res) => {
    const logData = {
      method: tokens.method(req, res),
      url: tokens.url(req, res),
      status: parseInt(tokens.status(req, res) || "0"),
      contentLength: tokens.res(req, res, "content-length") || "0",
      responseTime: `${tokens["response-time"](req, res)}ms`,
      ip: tokens["remote-addr"](req, res),
      userAgent: tokens["user-agent"](req, res),
      timestamp: new Date().toISOString(),
    };

    logger.info(logData);
    return null; // Don't return anything to avoid double logging
  },
  { stream: { write: () => {} } },
); // Empty stream since we're logging manually

// =======================================================================
// Export one of the morgan loggers
// =======================================================================
// export const requestLogger = morganJsonLogger;
export const requestLogger = morganLogger;
export default requestLogger;
