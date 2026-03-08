# Admin Module

This page summarizes the current operational use of the Admin module.

## Current Role in Queue Pipeline

- Supports operations for failed queue jobs.
- Provides manual retry controls when report generation fails.

## Operational Endpoints

- `GET /api/admin/jobs/failed`
- `POST /api/admin/jobs/:jobId/retry`

## Retry Behavior

1. Failed jobs are read from `report_jobs`.
2. Retry increments `retry_count` and sets status to `retrying`.
3. Job is re-published to RabbitMQ and processed by worker.

## Notes

- Report and nine-box submission is fully queue-based.
- Completion emails are sent by worker after successful generation.
