# AWS S3 Integration

## Overview

The S3 service handles file uploads to Amazon S3 for storing generated PDF reports and other assets.

## Location

```
src/shared/services/aws-s3.service.ts
```

## Configuration

### Environment Variables

```env
AWS_BUCKET_NAME=your-bucket-name
AWS_BUCKET_REGION=us-east-1
AWS_BUCKET_ACCESS_ID=AKIAIOSFODNN7EXAMPLE
AWS_BUCKET_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
AWS_BUCKET_BASE_URL=https://your-bucket.s3.amazonaws.com
AWS_BUCKET_ASSET_BASE_URL=https://assets.your-domain.com
```

## Usage

### Upload PDF

```typescript
import { s3UploadV3 } from '@/shared/services/aws-s3.service';

const response = await s3UploadV3(
  'report_name',                    // fileName
  'reports/school=1/grade=9',       // folderName (S3 prefix)
  pdfBuffer                         // file buffer
);

// Response
{
  result: { /* S3 PutObjectCommandOutput */ },
  fileUrl: 'https://bucket.s3.amazonaws.com/reports/school=1/grade=9/report_name.pdf',
  fileName: 'report_name.pdf',
  key: 'reports/school=1/grade=9/report_name.pdf',
  bucketName: 'your-bucket-name'
}
```

### With Custom Bucket

```typescript
const response = await s3UploadV3(
  fileName,
  folderName,
  buffer,
  'custom-bucket-name'  // Override default bucket
);
```

## S3 Client Configuration

```typescript
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

const s3Client = new S3Client({
  region: process.env.AWS_BUCKET_REGION || 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_BUCKET_ACCESS_ID!,
    secretAccessKey: process.env.AWS_BUCKET_SECRET_ACCESS_KEY!
  }
});
```

## File Organization

### Folder Structure

```
bucket/
├── reports/
│   ├── school=1/
│   │   ├── grade=6/
│   │   │   └── chapter1_timestamp.pdf
│   │   ├── grade=9/
│   │   │   └── chapter1_timestamp.pdf
│   │   └── grade=10/
│   │       └── chapter1_timestamp.pdf
│   └── school=2/
│       └── ...
├── ninebox/
│   └── school=1/
│       └── grade=9/
│           └── ninebox_timestamp.pdf
└── assets/
    └── images/
        └── ...
```

### File Naming Convention

```
{report_type}_{school}_{grade}_{section}_{chapter}_{timestamp}.pdf
```

Example:
```
grade_9_section_A_chapter_1_SchoolName_1706698200000.pdf
```

## Upload Options

### Content Type

```typescript
const command = new PutObjectCommand({
  Bucket: bucketName,
  Key: key,
  Body: buffer,
  ContentType: 'application/pdf'
});
```

### Access Control

```typescript
const command = new PutObjectCommand({
  // ...
  ACL: 'public-read'  // Make file publicly accessible
});
```

### Metadata

```typescript
const command = new PutObjectCommand({
  // ...
  Metadata: {
    'school-id': '1',
    'grade': '9',
    'generated-at': new Date().toISOString()
  }
});
```

## Error Handling

### Common Errors

| Error | Cause | Solution |
|-------|-------|----------|
| `AccessDenied` | Invalid credentials | Check IAM permissions |
| `NoSuchBucket` | Bucket doesn't exist | Create bucket or check name |
| `InvalidAccessKeyId` | Wrong access key | Verify credentials |
| `SignatureDoesNotMatch` | Wrong secret key | Verify secret key |

### Error Handling Pattern

```typescript
try {
  const response = await s3UploadV3(fileName, folder, buffer);
  return response;
} catch (error) {
  if (error.name === 'AccessDenied') {
    logger.error('S3 access denied', { bucket, key });
    throw new Error('File upload failed: Access denied');
  }
  throw error;
}
```

## IAM Permissions

### Minimum Required Permissions

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:GetObject",
        "s3:DeleteObject"
      ],
      "Resource": "arn:aws:s3:::your-bucket-name/*"
    },
    {
      "Effect": "Allow",
      "Action": [
        "s3:ListBucket"
      ],
      "Resource": "arn:aws:s3:::your-bucket-name"
    }
  ]
}
```

## Bucket Configuration

### CORS Configuration

```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "PUT", "POST"],
    "AllowedOrigins": ["*"],
    "ExposeHeaders": ["ETag"]
  }
]
```

### Bucket Policy (Public Read)

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::your-bucket-name/*"
    }
  ]
}
```

## Best Practices

### 1. Use Unique File Names

```typescript
const fileName = `report_${schoolId}_${Date.now()}`;
// Prevents overwrites
```

### 2. Organize with Prefixes

```typescript
const folder = `reports/school=${schoolId}/grade=${grade}`;
// Enables efficient listing and lifecycle policies
```

### 3. Set Appropriate Content Types

```typescript
const contentType = 'application/pdf';
// Ensures correct browser handling
```

### 4. Handle Upload Failures

```typescript
// Retry logic
let attempts = 3;
while (attempts > 0) {
  try {
    return await s3UploadV3(fileName, folder, buffer);
  } catch (error) {
    attempts--;
    if (attempts === 0) throw error;
    await sleep(1000);
  }
}
```

## Monitoring

### CloudWatch Metrics

- `BucketSizeBytes` - Total bucket size
- `NumberOfObjects` - Object count
- `4xxErrors` - Client errors
- `5xxErrors` - Server errors

### Logging

```typescript
logger.info('S3 upload successful', {
  bucket: bucketName,
  key,
  size: buffer.length,
  duration: Date.now() - startTime
});
```
