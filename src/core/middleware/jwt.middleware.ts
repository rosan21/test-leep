import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import jwt, { JsonWebTokenError } from "jsonwebtoken";

import { appConfig } from "@/config";

import { RequestUser } from "@/shared/types";
import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";
import { getUserRoles } from "@/shared/services/user-authorization.service";
import { logger } from "@/core/logger/logger.service";

// TYPES
interface JwtPayload extends RequestUser {
  [key: string]: any;
}

const normalizeRolesFromToken = (decoded: JwtPayload): string[] => {
  if (Array.isArray(decoded.roles) && decoded.roles.length > 0) {
    return decoded.roles;
  }

  if (Array.isArray(decoded.role) && decoded.role.length > 0) {
    return decoded.role;
  }

  return [];
};

// HELPER FUNCTIONS

/**
 * Extract JWT token from supported request locations
 */
const extractToken = (req: Request): string | null => {
  const cookieToken =
    req.cookies?.accessToken || req.cookies?.access_token || req.cookies?.jwt || null;

  // In production we prefer cookies for auth. Allow Authorization header
  // when explicitly enabled via `JWT_ACCEPT_AUTH_HEADER=true`.
  if (appConfig.isProduction && !appConfig.jwt.acceptAuthHeader) {
    return cookieToken;
  }

  const authorizationHeader = req.headers.authorization;

  if (authorizationHeader) {
    const [scheme, token] = authorizationHeader.split(" ");
    if (scheme?.toLowerCase() === "bearer" && token) {
      return token;
    }
  }

  return cookieToken;
};

/**
 * Extract and decode JWT token from supported request sources
 */
const extractAndDecodeToken = (req: Request): JwtPayload => {
  const token = extractToken(req);

  if (!token) {
    throw new JsonWebTokenError("No token provided");
  }

  // Resolve verification settings from current env first, then config fallback.
  const envAlgorithm = (process.env.JWT_ALGORITHM || appConfig.jwt.algorithm) as jwt.Algorithm;
  const verifyAlgorithms =
    process.env.NODE_ENV === "test"
      ? (["HS256", "RS256"] as jwt.Algorithm[])
      : ([envAlgorithm] as jwt.Algorithm[]);

  // appConfig normalizes JWT keys (base64 decode + newline handling), so prefer it here.
  const verifyKey = appConfig.jwt.public_key || process.env.JWT_PUBLIC_KEY;

  // Verify and decode the token
  const decoded = jwt.verify(token, verifyKey, {
    algorithms: verifyAlgorithms,
  }) as JwtPayload;

  return decoded;
};

const resolveRoles = async (decoded: JwtPayload): Promise<string[]> => {
  const userId = decoded?.id ? String(decoded.id) : "";

  if (userId) {
    const rolesFromDb = await getUserRoles(userId);
    if (rolesFromDb.length > 0) {
      return rolesFromDb;
    }
  }

  // Backward-compatible fallback when authorization records are missing.
  return normalizeRolesFromToken(decoded);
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

// MIDDLEWARES

/**
 * General role verification middleware
 * @param allowedRoles - Array of roles that can access the route
 */
export const requireRoles = (allowedRoles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const decoded = extractAndDecodeToken(req);
      const userRoles = await resolveRoles(decoded);

      if (userRoles.length === 0) {
        const errorResponse = ApiResponseBuilder.error(
          "Access denied. No roles found in authorization records.",
          {
            code: "INSUFFICIENT_PERMISSIONS",
            details: "No roles found for this user in authorization records.",
            requestId: req.headers["x-request-id"] as string | undefined,
          },
        );

        res.status(StatusCodes.FORBIDDEN).json(errorResponse);
        return;
      }

      // Attach user info to request for use in controllers
      (req as Request & { user?: RequestUser }).user = {
        ...decoded,
        role: userRoles,
        roles: userRoles,
      };

      // Check if user has any of the allowed roles
      const hasAccess = allowedRoles.some((role) => hasRoleAccess(userRoles, role));

      if (!hasAccess) {
        const errorResponse = ApiResponseBuilder.error("Access denied. Insufficient permissions.", {
          code: "INSUFFICIENT_PERMISSIONS",
          details: `Required roles: ${allowedRoles.join(", ")}. User roles: ${userRoles.join(", ")}`,
          requestId: req.headers["x-request-id"] as string | undefined,
        });

        res.status(StatusCodes.FORBIDDEN).json(errorResponse);
        return;
      }

      next();
    } catch (error) {
      let errorResponse;

      // Check TokenExpiredError FIRST (it extends JsonWebTokenError)
      if (error instanceof jwt.TokenExpiredError) {
        logger.error("JWT token expired:", {
          code: "TOKEN_EXPIRED",
          path: req.originalUrl,
          method: req.method,
          ip: req.ip,
          userAgent: req.headers["user-agent"],
        });

        errorResponse = ApiResponseBuilder.error("Token expired.", {
          code: "TOKEN_EXPIRED",
          details: "The provided token has expired.",
          requestId: req.headers["x-request-id"] as string | undefined,
        });
        res.status(StatusCodes.UNAUTHORIZED).json(errorResponse);
        return;
      }

      if (error instanceof jwt.JsonWebTokenError) {
        logger.error("JWT authentication failed:", {
          code: "INVALID_TOKEN",
          details: error.message,
          path: req.originalUrl,
          method: req.method,
          ip: req.ip,
          userAgent: req.headers["user-agent"],
        });

        errorResponse = ApiResponseBuilder.error("Invalid token.", {
          code: "INVALID_TOKEN",
          details: "The provided token is malformed or invalid.",
          requestId: req.headers["x-request-id"] as string | undefined,
        });
        res.status(StatusCodes.UNAUTHORIZED).json(errorResponse);
        return;
      }

      logger.error("Role verification failed:", {
        code: "ROLE_VERIFICATION_FAILED",
        details: error instanceof Error ? error.message : "Unknown error",
        path: req.originalUrl,
        method: req.method,
        ip: req.ip,
        userAgent: req.headers["user-agent"],
      });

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
