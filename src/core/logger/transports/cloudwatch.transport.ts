import WinstonCloudWatch from "winston-cloudwatch";

// ================================================
// CONFIG IMPORTS
// ================================================
import { awsConfig, loggerConfig } from "../../../config";

/**
 * Creates a CloudWatch transport for Winston logger.
 * This transport sends logs to AWS CloudWatch.
 *
 * @returns {WinstonCloudWatch | null} The CloudWatch transport instance or null if not enabled.
 */
export const createCloudWatchTransport = (): WinstonCloudWatch | null => {
  if (!loggerConfig.cloudWatch.enabled) return null;

  return new WinstonCloudWatch({
    awsOptions: {
      region: awsConfig.cloudWatch.region,
      credentials: {
        accessKeyId: awsConfig.cloudWatch.accessKeyId,
        secretAccessKey: awsConfig.cloudWatch.secretAccessKey,
      },
    },
    logGroupName: loggerConfig.cloudWatch.logGroupName,
    logStreamName: loggerConfig.cloudWatch.logStreamName,
    level: loggerConfig.cloudWatch.level,
    jsonMessage: true,
  });
};
