import { Request, Response, NextFunction } from "express";

/**
 * Basic HTTP Authentication middleware for protecting routes like Swagger docs.
 * Validates credentials against environment variables.
 */
export const basicAuth = (req: Request, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Basic ")) {
    res.setHeader("WWW-Authenticate", 'Basic realm="Swagger Docs", charset="UTF-8"');
    res.status(401).json({
      success: false,
      message: "Authentication required",
      error: {
        code: "UNAUTHORIZED",
        details: "Valid credentials are required to access this resource.",
      },
    });
    return;
  }

  try {
    const base64Credentials = authHeader.split(" ")[1];
    const decoded = Buffer.from(base64Credentials, "base64").toString("utf8");
    const [username, password] = decoded.split(":");

    const validUsername = process.env.SWAGGER_USERNAME;
    const validPassword = process.env.SWAGGER_PASSWORD;

    if (!validUsername || !validPassword) {
      // No credentials configured - allow access (shouldn't happen in production)
      next();
      return;
    }

    if (username === validUsername && password === validPassword) {
      next();
      return;
    }

    res.setHeader("WWW-Authenticate", 'Basic realm="Swagger Docs", charset="UTF-8"');
    res.status(401).json({
      success: false,
      message: "Invalid credentials",
      error: {
        code: "UNAUTHORIZED",
        details: "The provided credentials are invalid.",
      },
    });
  } catch {
    res.setHeader("WWW-Authenticate", 'Basic realm="Swagger Docs", charset="UTF-8"');
    res.status(401).json({
      success: false,
      message: "Invalid authorization header",
      error: {
        code: "UNAUTHORIZED",
        details: "The authorization header format is invalid.",
      },
    });
  }
};
