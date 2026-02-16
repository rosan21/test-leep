import dotenv from "dotenv";
dotenv.config();

// ==========================================
// Import/Export configuration objects
// ===========================================
export { appConfig } from "./app.config";
export { dbConfig } from "./database.config";
export { redisConfig } from "./redis.config";
export { awsConfig, AwsS3Config } from "./aws.config";
export { loggerConfig, LoggerConfig } from "./logger.config";

// ==========================================
// Environment validation
// ===========================================
export { validateEnv, validateEnvOrExit } from "./env.validation";
