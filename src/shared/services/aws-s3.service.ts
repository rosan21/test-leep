// ============================================================================
// CONFIG IMPORTS
// ============================================================================
import { awsConfig } from "../../config";

// ============================================================================
// AWS S3 CLIENT IMPORTS
// ============================================================================
import { PutObjectCommand, PutObjectCommandOutput, S3Client } from "@aws-sdk/client-s3";

// ============================================================================
// LOGGER IMPORTS
// ============================================================================
import { logger } from "../../core/logger/logger.service";

/**
 * Interface for S3 upload response
 */
interface S3UploadResponse {
  result: PutObjectCommandOutput;
  fileUrl: string;
  fileName: string;
  key: string;
  bucketName: string;
}

/**
 * Upload a file to AWS S3
 * @param fileName - The name of the file to upload
 * @param folderName - The folder/prefix in S3 bucket
 * @param pdfBuffer - The file buffer to upload
 * @param bucketName - Optional bucket name (defaults to config bucket)
 * @returns Promise with upload result and file URL
 */
export const s3UploadV3 = async (
  fileName: string,
  folderName: string,
  pdfBuffer?: Buffer,
  bucketName: string = awsConfig.s3.bucketName,
): Promise<S3UploadResponse> => {
  try {
    const s3Client = new S3Client({
      region: awsConfig.s3.region,
      credentials: {
        accessKeyId: awsConfig.s3.accessKeyId,
        secretAccessKey: awsConfig.s3.secretAccessKey,
      },
    });

    // Construct S3 key (path)
    const KEY = `${folderName}/${fileName}`;

    // Prepare upload parameters
    const params = {
      Bucket: bucketName,
      Key: KEY,
      Body: pdfBuffer,
      ContentType: "application/pdf", // Set appropriate content type
    };

    logger.info(`Uploading file to S3: ${KEY}`);

    // Execute upload
    const result = await s3Client.send(new PutObjectCommand(params));

    // Construct file URL
    const fileUrl = `${awsConfig.s3.bucketBaseUrl}/${KEY}`;

    logger.info(`File uploaded successfully to S3: ${fileUrl}`);

    return {
      result,
      fileUrl,
      fileName,
      key: KEY,
      bucketName,
    };
  } catch (error) {
    logger.error("Error uploading file to S3:", {
      fileName,
      folderName,
      bucketName,
      error: error instanceof Error ? error.message : error,
    });

    if (error instanceof Error) {
      throw new Error(`S3 Upload Error: ${error.message}`);
    }

    throw new Error("Unknown error occurred during S3 upload");
  }
};
