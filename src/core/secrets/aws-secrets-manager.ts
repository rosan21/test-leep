import { SecretsManagerClient, GetSecretValueCommand } from "@aws-sdk/client-secrets-manager";
import { logger } from "@/core/logger/logger.service";

const secret_name = "omn-leep-report-env";

/**
 * Loads environment variables from AWS Secrets Manager.
 * Retrieves the secret and parses it as JSON to populate process.env.
 */
export async function loadSecretsFromAWS(): Promise<void> {
  // Skip in non-production environments
  if (process.env.NODE_ENV !== "production") {
    logger.info("AWS Secrets Manager skipped in non-production environment");
    return;
  }

  const client = new SecretsManagerClient({
    region: "us-east-1",
  });

  try {
    logger.info(`Fetching secret '${secret_name}' from AWS Secrets Manager...`);
    const response = await client.send(
      new GetSecretValueCommand({
        SecretId: secret_name,
        VersionStage: "AWSCURRENT",
      }),
    );

    if (!response.SecretString) {
      logger.warn("AWS Secrets Manager returned empty secret string");
      return;
    }

    const secret = JSON.parse(response.SecretString);

    // Populate environment variables
    Object.entries(secret).forEach(([key, value]) => {
      if (typeof value === "string") {
        process.env[key] = value;
      }
    });

    logger.info("Successfully loaded environment variables from AWS Secrets Manager");
  } catch (error) {
    logger.error("Failed to load secrets from AWS Secrets Manager:", error);
    throw error;
  }
}
