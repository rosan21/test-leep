interface S3Config {
  bucketName: string;
  region: string;
  accessKeyId: string;
  secretAccessKey: string;
  assetBaseUrl: string;
  bucketBaseUrl: string;
}

interface CloudWatchConfig {
  region: string;
  accessKeyId: string;
  secretAccessKey: string;
  logGroupName: string;
  logStreamName: string;
}

export interface AwsS3Config {
  s3: S3Config;
  cloudWatch: CloudWatchConfig;
}

export const awsConfig: AwsS3Config = {
  s3: {
    bucketName: process.env.AWS_BUCKET_NAME || "",
    region: process.env.AWS_BUCKET_REGION || "us-east-1",
    accessKeyId: process.env.AWS_BUCKET_ACCESS_ID || "",
    secretAccessKey: process.env.AWS_BUCKET_SECRET_ACCESS_KEY || "",
    bucketBaseUrl: process.env.AWS_BUCKET_BASE_URL || "",
    assetBaseUrl: process.env.AWS_BUCKET_ASSET_BASE_URL || "",
  },
  cloudWatch: {
    region: process.env.AWS_BUCKET_REGION || "us-east-1",
    accessKeyId: process.env.AWS_CLOUD_LOG_ACCESS_KEY || "",
    secretAccessKey: process.env.AWS_CLOUD_LOG_SECRET_KEY || "",
    logGroupName: process.env.AWS_CLOUD_LOG_GROUP_NAME || "leep_report_log",
    logStreamName: process.env.AWS_CLOUD_LOG_STREAM_NAME || "my-log-stream",
  },
};
