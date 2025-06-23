import { randomUUID } from "crypto";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import {
  PutObjectCommand,
  PutObjectCommandOutput,
  S3Client,
} from "@aws-sdk/client-s3";

dotenv.config();

export const s3UploadV3 = async (
  filePath: string,
  folderName: string,
  pdfBuffer?: Buffer
): Promise<{ result: PutObjectCommandOutput; fileUrl: string }> => {
  try {
    // const fileStream = fs.createReadStream(filePath);
    const fileName = "output.pdf"; // Get file name from path
    const randomId = randomUUID();
    const s3Client = new S3Client({
      region: process.env.AWS_BUCKET_REGION,
      credentials: {
        accessKeyId: process.env.AWS_BUCKET_ACCESS_ID!,
        secretAccessKey: process.env.AWS_BUCKET_SECRET_ACCESS_KEY!,
      },
    });

    const key = `${folderName}/${randomId}-${fileName}`;
    const params = {
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: key,
      Body: pdfBuffer,
    };

    const result = await s3Client.send(new PutObjectCommand(params));

    return {
      result,
      fileUrl: `${process.env.AWS_BUCKET_ASSET_BASE_URL}/${key}`,
    };
  } catch (error) {
    console.error("Error uploading file:", error);
    throw error;
  }
};
