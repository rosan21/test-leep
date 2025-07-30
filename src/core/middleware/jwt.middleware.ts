import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import jwt from "jsonwebtoken";

// ============================================================================
// CONFIG IMPORTS
// ============================================================================
import { appConfig } from "../../config";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { ApiResponseBuilder } from "../../shared/utils/response-builder.util";

/**
 * JWT Authentication Middleware
 * Validates JWT tokens for all protected routes
 *
 * @param req - Express Request object
 * @param res - Express Response object
 * @param next - Express NextFunction to pass control to the next middleware
 * @returns {void}
 */
export const jwtAuthMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  try {
    // Extract token from Authorization header (Bearer token) or x-api-key header
    const authHeader = req.headers.authorization;
    const apiKeyHeader = req.headers["x-api-key"] as string;

    let token: string | undefined;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.substring(7); // Remove 'Bearer ' prefix
    } else if (apiKeyHeader) {
      token = apiKeyHeader;
    }

    if (!token) {
      const errorResponse = ApiResponseBuilder.error("Access denied. No token provided.", {
        code: "MISSING_TOKEN",
        details: "Authentication token is required to access this resource.",
        requestId: req.headers["x-request-id"] as string | undefined,
      });

      res.status(StatusCodes.UNAUTHORIZED).json(errorResponse);
      return;
    }

    // Verify the JWT token against the secret
    jwt.verify(token, appConfig.jwt.secret);

    next();
  } catch (error) {
    let errorResponse;

    if (error instanceof jwt.JsonWebTokenError) {
      errorResponse = ApiResponseBuilder.error("Invalid token.", {
        code: "INVALID_TOKEN",
        details: "The provided token is malformed or invalid.",
        requestId: req.headers["x-request-id"] as string | undefined,
      });
      res.status(StatusCodes.UNAUTHORIZED).json(errorResponse);
      return;
    }

    if (error instanceof jwt.TokenExpiredError) {
      errorResponse = ApiResponseBuilder.error("Token expired.", {
        code: "TOKEN_EXPIRED",
        details: "The provided token has expired.",
        requestId: req.headers["x-request-id"] as string | undefined,
      });
      res.status(StatusCodes.UNAUTHORIZED).json(errorResponse);
      return;
    }

    // Generic token verification error
    errorResponse = ApiResponseBuilder.error("Token verification failed.", {
      code: "TOKEN_VERIFICATION_FAILED",
      details: "Unable to verify the provided token.",
      requestId: req.headers["x-request-id"] as string | undefined,
    });
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(errorResponse);
  }
};
