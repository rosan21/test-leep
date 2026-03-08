import { logger } from "@/core/logger/logger.service";

/**
 * Environment variable validation result
 */
interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Required environment variables for the application to function
 */
const REQUIRED_ENV_VARS = [
  // Database (critical - app cannot function without these)
  { name: "DATABASE_HOST", description: "MySQL database host" },
  { name: "DATABASE_USERNAME", description: "MySQL database username" },
  { name: "DATABASE_NAME", description: "MySQL database name" },
  { name: "JWT_PUBLIC_KEY", description: "JWT public key for token verification" },
] as const;

/**
 * Environment variables that require at least one to be set
 */
const REQUIRED_ONE_OF: Array<{ vars: string[]; description: string }> = [];

/**
 * Production-only required environment variables
 */
const REQUIRED_IN_PRODUCTION = [
  { name: "RABBITMQ_URL", description: "RabbitMQ broker URL" },
  { name: "AWS_BUCKET_NAME", description: "AWS S3 bucket for report storage" },
  { name: "AWS_BUCKET_ACCESS_ID", description: "AWS S3 access key ID" },
  { name: "AWS_BUCKET_SECRET_ACCESS_KEY", description: "AWS S3 secret access key" },
] as const;

/**
 * Optional but recommended environment variables
 */
const RECOMMENDED_ENV_VARS = [
  // Database password (might be empty for local dev)
  { name: "DATABASE_PASSWORD", description: "MySQL database password" },

  // Redis (optional - app works without caching)
  { name: "REDIS_HOST", description: "Redis cache host" },
  { name: "REDIS_PASSWORD", description: "Redis cache password" },

  // AWS S3 (required for report uploads in production)
  { name: "AWS_BUCKET_NAME", description: "AWS S3 bucket for report storage" },
  { name: "AWS_BUCKET_ACCESS_ID", description: "AWS S3 access key ID" },
  { name: "AWS_BUCKET_SECRET_ACCESS_KEY", description: "AWS S3 secret access key" },

  // AWS CloudWatch (recommended for production logging)
  { name: "AWS_CLOUD_LOG_ACCESS_KEY", description: "AWS CloudWatch access key" },
  { name: "AWS_CLOUD_LOG_SECRET_KEY", description: "AWS CloudWatch secret key" },
] as const;

/**
 * Validates that all required environment variables are set.
 * Logs warnings for recommended but missing variables.
 *
 * @returns ValidationResult with errors and warnings
 *
 * @example
 * const result = validateEnv();
 * if (!result.isValid) {
 *   console.error('Missing required environment variables:', result.errors);
 *   process.exit(1);
 * }
 */
export const validateEnv = (): ValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Check required environment variables
  for (const envVar of REQUIRED_ENV_VARS) {
    if (!process.env[envVar.name]) {
      errors.push(`Missing required environment variable: ${envVar.name} (${envVar.description})`);
    }
  }

  // Check "at least one of" groups
  for (const group of REQUIRED_ONE_OF) {
    const hasAtLeastOne = group.vars.some((varName) => process.env[varName]);
    if (!hasAtLeastOne) {
      errors.push(
        `Missing required environment variable: At least one of [${group.vars.join(", ")}] must be set (${group.description})`,
      );
    }
  }

  // Check recommended environment variables (warnings only)
  const isProduction = process.env.NODE_ENV === "production";

  if (isProduction) {
    for (const envVar of REQUIRED_IN_PRODUCTION) {
      if (!process.env[envVar.name]) {
        errors.push(
          `Missing required production environment variable: ${envVar.name} (${envVar.description})`,
        );
      }
    }
  }

  for (const envVar of RECOMMENDED_ENV_VARS) {
    if (!process.env[envVar.name]) {
      // In production, AWS vars become more important
      const severity = isProduction && envVar.name.startsWith("AWS_") ? "recommended" : "optional";
      warnings.push(`${severity.toUpperCase()}: ${envVar.name} is not set (${envVar.description})`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
};

/**
 * Validates environment variables and exits if critical ones are missing.
 * Should be called before starting the server.
 *
 * @throws Exits process with code 1 if required variables are missing
 */
export const validateEnvOrExit = (): void => {
  const result = validateEnv();

  // Log warnings
  if (result.warnings.length > 0) {
    logger.warn("Environment variable warnings:");
    result.warnings.forEach((warning) => {
      logger.warn(`  - ${warning}`);
    });
  }

  // Exit on errors
  if (!result.isValid) {
    logger.error("Environment validation failed! Missing required variables:");
    result.errors.forEach((error) => {
      logger.error(`  - ${error}`);
    });
    logger.error("Please set the required environment variables and restart the application.");
    process.exit(1);
  }

  logger.info("Environment validation passed");
};
