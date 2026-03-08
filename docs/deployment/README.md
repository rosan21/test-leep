# Deployment Documentation

Use this section for environment setup, runtime configuration, and deployment operations.

## Included Documents

- [Guide](./guide.md) - Deployment process and environment expectations.
- [Docker](./docker.md) - Container-based deployment instructions.

## Runtime Requirements

- MySQL connection configured
- Redis configured
- RabbitMQ broker reachable
- AWS S3 credentials configured for file uploads
- Email SMTP settings configured for completion notifications

## Verification Checklist

After deployment:

1. `GET /api/health` returns healthy status.
2. RabbitMQ worker starts successfully with server startup.
3. Queue submission endpoint returns `202` with `jobId`.
4. Worker processes jobs and sends completion email.
