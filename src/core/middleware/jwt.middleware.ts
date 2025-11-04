import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import jwt, { JsonWebTokenError } from "jsonwebtoken";

// ============================================================================
// CONFIG IMPORTS
// ============================================================================
import { appConfig } from "../../config";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { ApiResponseBuilder } from "../../shared/utils/response-builder.util";
import { RequestUser } from "../../shared/types";

// ============================================================================
// TYPES
// ============================================================================
interface JwtPayload extends RequestUser {
  role: string[];
  [key: string]: any;
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Extract and decode JWT token from request
 */
const extractAndDecodeToken = (req: Request): JwtPayload => {
  // Extract token from Authorization header (Bearer token) or x-api-key header
  const authHeader = req.headers.authorization;
  const apiKeyHeader = req.headers["x-api-key"] as string;

  let token: string | undefined;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.substring(7);
  } else if (apiKeyHeader) {
    token = apiKeyHeader;
  }

  if (!token) {
    throw new JsonWebTokenError("No token provided");
  }

  // Verify and decode the token
  const decoded = jwt.verify(token, appConfig.jwt.public_key, {
    algorithms: appConfig.jwt.allowedAlgorithms,
  }) as JwtPayload;

  return decoded;
};

/**
 * Check if user has required role access
 */
const hasRoleAccess = (userRoles: string[], requiredRole: string): boolean => {
  // Check if user has administrator role (can access everything)
  if (userRoles.includes("administrator")) {
    return true;
  }

  // Check if user has the specific required role
  return userRoles.includes(requiredRole);
};

// ============================================================================
// MIDDLEWARES
// ============================================================================

/**
 * General role verification middleware
 * @param allowedRoles - Array of roles that can access the route
 */
export const requireRoles = (allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      const decoded = extractAndDecodeToken(req);

      // Attach user info to request for use in controllers
      req.user = decoded;

      // Check if user has any of the allowed roles
      const hasAccess = allowedRoles.some((role) => hasRoleAccess(decoded.role, role));

      if (!hasAccess) {
        const errorResponse = ApiResponseBuilder.error("Access denied. Insufficient permissions.", {
          code: "INSUFFICIENT_PERMISSIONS",
          details: `Required roles: ${allowedRoles.join(", ")}. User roles: ${decoded.role.join(", ")}`,
          requestId: req.headers["x-request-id"] as string | undefined,
        });

        res.status(StatusCodes.FORBIDDEN).json(errorResponse);
        return;
      }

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

      errorResponse = ApiResponseBuilder.error("Role verification failed.", {
        code: "ROLE_VERIFICATION_FAILED",
        details: "Unable to verify user roles.",
        requestId: req.headers["x-request-id"] as string | undefined,
      });
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(errorResponse);
    }
  };
};

/**
 * Administrator-only middleware
 * Only users with 'administrator' role can access
 */
export const requireAdmin = requireRoles(["administrator"]);

/**
 * Teacher access middleware
 * Users with 'administrator' or 'teacher' role can access
 */
export const requireTeacher = requireRoles(["teacher"]);

/**
 * Combined JWT auth + role verification middleware
 * This combines authentication and role checking in one step
 * @param allowedRoles - Array of roles that can access the route
 */
export const authAndRequireRoles = (allowedRoles: string[]) => {
  return requireRoles(allowedRoles);
};

/**
 * Combined JWT auth + admin role middleware
 */
export const authAndRequireAdmin = requireAdmin;

/**
 * Combined JWT auth + teacher role middleware
 */
export const authAndRequireTeacher = requireTeacher;
