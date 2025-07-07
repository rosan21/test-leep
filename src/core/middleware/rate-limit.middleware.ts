import { Request, Response } from "express";
import rateLimit from "express-rate-limit";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { ApiResponseBuilder } from "../../shared/utils/response-builder.util";

/**
 * Rate limiting middleware for Express applications.
 * Limits each IP to 100 requests per 15 minutes by default.
 *
 * @returns {Function} - The rate limiting middleware function.
 */
export const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers

  // Custom handler for rate limit exceeded responses
  handler: (req: Request, res: Response) => {
    const errorResponse = ApiResponseBuilder.error("Too many requests, please try again later.", {
      code: "RATE_LIMIT_EXCEEDED",
      details:
        "You have exceeded the number of allowed requests. Please wait before making more requests.",
      requestId: req.headers["x-request-id"] as string | undefined,
    });
    res.status(429).json(errorResponse);
  },
});
