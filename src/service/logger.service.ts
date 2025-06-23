import winston from "winston";
import {
  CloudWatchLogs,
  PutLogEventsCommand,
} from "@aws-sdk/client-cloudwatch-logs";

const cloudWatch = new CloudWatchLogs({
  region: process.env.AWS_REGION || "us-east-1",
  credentials: {
    accessKeyId: process.env.AWS_CLOUD_LOG_ACCESS_KEY || "",
    secretAccessKey: process.env.AWS_CLOUD_LOG_SECRET_KEY || "",
  },
});

const LOG_GROUP_NAME = "leep_report_log";
const LOG_STREAM_NAME = "my-log-stream";

async function sendToCloudWatch(message: string, level: string) {
  try {
    const logEvents = [
      {
        message: JSON.stringify({
          level,
          message,
          timestamp: new Date().toISOString(),
        }),
        timestamp: Date.now(),
      },
    ];

    await cloudWatch.send(
      new PutLogEventsCommand({
        logGroupName: LOG_GROUP_NAME,
        logStreamName: LOG_STREAM_NAME,
        logEvents,
      })
    );
  } catch (error) {
    console.error("CloudWatch logging error:", error);
  }
}

const logger = winston.createLogger({
  level: "info",
  format: winston.format.json(),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: "app.log" }),
  ],
});

logger.on("data", (log) => {
  sendToCloudWatch(log.message, log.level);
});

export default logger;
