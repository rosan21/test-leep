interface S3Config {
  bucketName: string;
  region: string;
  accessKeyId: string;
  secretAccessKey: string;
  assetBaseUrl: string;
  bucketBaseUrl: string;
}

export interface AwsS3Config {
  s3: S3Config;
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
};
