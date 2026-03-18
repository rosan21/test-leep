import os from "os";
import jwt from "jsonwebtoken";

const jwtAlgorithm = process.env.JWT_ALGORITHM || "RS256";
const jwtKeysBase64 = process.env.JWT_KEYS_BASE64 === "true";

const normalizeKeyValue = (value: string): string => value.replace(/\\n/g, "\n").trim();

const isPemEncodedKey = (value: string): boolean => /^-----BEGIN [A-Z ]+-----/.test(value);

const decodeBase64 = (value: string): string => Buffer.from(value, "base64").toString("utf8");

const resolveJwtKey = (rawValue: string | undefined): string => {
  if (!rawValue) {
    return "";
  }

  const normalized = normalizeKeyValue(rawValue);
  if (!normalized) {
    return "";
  }

  // Keep existing behavior for plain PEM values.
  if (isPemEncodedKey(normalized)) {
    return normalized;
  }

  const shouldAttemptBase64Decode =
    jwtKeysBase64 || jwtAlgorithm.startsWith("RS") || jwtAlgorithm.startsWith("ES");

  if (!shouldAttemptBase64Decode) {
    return normalized;
  }

  try {
    const decoded = normalizeKeyValue(decodeBase64(normalized));

    if (!decoded) {
      return normalized;
    }

    // If explicitly configured, accept decoded content as-is.
    if (jwtKeysBase64) {
      return decoded;
    }

    // Auto-detection path: only use decoded value when it is valid PEM.
    if (isPemEncodedKey(decoded)) {
      return decoded;
    }

    return normalized;
  } catch {
    return normalized;
  }
};

export const appConfig = {
  // Environment settings
  node_env: process.env.NODE_ENV || "development",
  isProduction: process.env.NODE_ENV === "production",

  // Server settings
  server: {
    port: Number(process.env.PORT ?? 9004),
    requestLimit: "10mb",
    shutdownTimeout: 10000, // 10 seconds
    keepAliveTimeout: 120000, // 2 minutes
    headersTimeout: 125000, // 2 minutes + 5 seconds
    publicUrl: process.env.PUBLIC_URL, // Optional public URL for Swagger docs
  },

  // Cluster settings
  cluster: {
    enabled: process.env.NODE_ENV === "production",
    workerCount: process.env.NODE_ENV === "production" ? os.cpus().length : 1,
  },

  // Feature flags and security-related runtime config
  security: {
    trustProxy: process.env.TRUST_PROXY === "true",
    enableSwagger: process.env.ENABLE_SWAGGER === "true" || process.env.NODE_ENV !== "production",
    corsOrigins: (process.env.CORS_ORIGIN || "http://localhost:9004")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean),
  },

  // JWT settings
  jwt: {
    algorithm: jwtAlgorithm,
    allowedAlgorithms: [jwtAlgorithm] as jwt.Algorithm[],
    private_key: resolveJwtKey(process.env.JWT_PRIVATE_KEY),
    public_key: resolveJwtKey(process.env.JWT_PUBLIC_KEY),
    // Whether to accept Authorization header in production (default: false)
    acceptAuthHeader: process.env.JWT_ACCEPT_AUTH_HEADER === "true",
  },
};
