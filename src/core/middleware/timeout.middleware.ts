import { Request, Response, NextFunction } from "express";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";

/**
 * Configuration options for the timeout middleware
 */
interface TimeoutOptions {
  /** Timeout duration in milliseconds (default: 30000ms = 30 seconds) */
  timeout?: number;
  /** Custom error message when timeout occurs */
  message?: string;
}

/**
 * Default timeout configuration
 */
const DEFAULT_TIMEOUT = 30000; // 30 seconds
const REPORT_TIMEOUT = 120000; // 2 minutes for report generation

/**
 * Creates a timeout middleware that aborts requests exceeding the specified duration.
 *
 * @param options - Configuration options for the timeout
 * @returns Express middleware function
 *
 * @example
 * // Use default 30 second timeout
 * app.use(createTimeoutMiddleware());
 *
 * @example
 * // Use custom timeout
 * app.use(createTimeoutMiddleware({ timeout: 60000 }));
 */
export const createTimeoutMiddleware = (options: TimeoutOptions = {}) => {
  const timeout = options.timeout ?? DEFAULT_TIMEOUT;
  const message = options.message ?? "Request timeout - the server took too long to respond";

  return (req: Request, res: Response, next: NextFunction): void => {
    // Skip timeout for certain paths that are expected to take longer
    const longRunningPaths = ["/api/report", "/api/ninebox"];
    const isLongRunning = longRunningPaths.some((path) => req.path.startsWith(path));
    const effectiveTimeout = isLongRunning ? REPORT_TIMEOUT : timeout;

    // Set up the timeout
    const timeoutId = setTimeout(() => {
      if (!res.headersSent) {
        const errorResponse = ApiResponseBuilder.error(message, {
          code: "REQUEST_TIMEOUT",
          details: `Request exceeded the maximum allowed time of ${effectiveTimeout / 1000} seconds`,
          requestId: req.headers["x-request-id"] as string | undefined,
        });
        res.status(408).json(errorResponse);
      }
    }, effectiveTimeout);

    // Clear timeout when response finishes
    res.on("finish", () => {
      clearTimeout(timeoutId);
    });

    // Clear timeout if connection closes
    res.on("close", () => {
      clearTimeout(timeoutId);
    });

    next();
  };
};

/**
 * Default timeout middleware with 30 second timeout
 * Automatically extends to 2 minutes for report generation routes
 */
export const requestTimeout = createTimeoutMiddleware();

/**
 * Extended timeout middleware for long-running operations (2 minutes)
 */
export const extendedTimeout = createTimeoutMiddleware({
  timeout: REPORT_TIMEOUT,
  message: "Report generation timeout - please try again or contact support",
});
