# Report Flow

## Queue-First Report Generation

All grade and nine-box report requests are processed directly through RabbitMQ.

1. User calls report endpoint (e.g. `/api/report/grade-9/chapter-1` or `/api/ninebox/grade-9`).
2. JWT middleware authenticates request and attaches `req.user`.
3. Controller calls `queueReportRequest(...)`.
4. A row is inserted into `report_jobs` with status `queued`.
5. A message is published to RabbitMQ queue (`report.grade` or `report.ninebox`).
6. API returns `202 Accepted` with `jobId` and message that report link will be delivered by email within 24 hours.
7. Worker consumes the job, executes sync controller, uploads file, and updates job status.
8. On success, email with report link is sent to user email from JWT.

## User-Facing Response

Typical queue response:

```json
{
  "success": true,
  "message": "Your request has been accepted. You will receive the report link by email within 24 hours.",
  "data": {
    "jobId": "4a6f7e99-6f14-4f4f-a7f3-4f5d631a13b2"
  },
  "meta": {
    "estimatedTime": "within 24 hours"
  }
}
```

## Track Job Status

- Endpoint: `GET /api/admin/jobs/:jobId`
- Status values: `queued`, `processing`, `completed`, `failed`, `retrying`

## Manual Retry

If processing fails, retry directly from failed jobs:

- List failed jobs: `GET /api/admin/jobs/failed`
- Retry failed job: `POST /api/admin/jobs/:jobId/retry`

This retry mechanism is based on `report_jobs` records.

## JWT Requirement

JWT must include:

- `email` (for completion email)
- `role` or `roles` (for authorization)
