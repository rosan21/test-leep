# RabbitMQ Queueing (Reports & Nine-Box)

## Overview

The system uses RabbitMQ to run report generation asynchronously. Any grade report or nine-box generation request is accepted first, converted into a queue job, and processed by a worker.

This avoids long HTTP waits/timeouts and allows reliable status tracking + completion email notifications.

## High-Level Flow

1. User calls a report endpoint (e.g., grade chapter or nine-box endpoint).
2. JWT middleware authenticates and attaches `req.user`.
3. Queue controller (`queueReportRequest`) creates a `report_jobs` row and publishes a RabbitMQ message.
4. API returns `202 Accepted` with a `jobId` and a message that the report link will be emailed within 24 hours.
5. Worker (`startReportWorker`) consumes the message and executes the matching sync controller.
6. Worker updates job status (`queued` → `processing` → `completed`/`failed`).
7. Worker sends email with generated file link.

## Core Files

- `src/config/rabbitmq.ts`
- `src/core/queue/connection.ts`
- `src/core/queue/reportQueue.ts`
- `src/shared/services/report-queue.service.ts`
- `src/shared/services/jobService.ts`
- `src/shared/services/emailService.ts`

## Queue Names

- `report.grade` for grade reports
- `report.ninebox` for nine-box reports

## Job Payload

Published message format:

```ts
{
  jobId: string;
  reportIdentity: string; // e.g. "grade9.chapter1", "ninebox.grade9"
  jobType: "grade_report" | "ninebox_report";
  params: Record<string, any>; // includes school_id, section, requesterEmail
}
```

## Email Source (JWT → Job)

- User email must come from JWT payload (`req.user.email`) after auth middleware.
- `queueReportRequest` saves that email as `requester_email` in `report_jobs`.
- Worker uses the stored `requester_email` (with payload fallback) when sending completion email.

## Supported JWT Inputs

Token can be provided via:

- `Authorization: Bearer <token>`
- `x-api-key: <token>`
- Cookies: `accessToken`, `access_token`, or `jwt`

JWT should include:

- `email` (required for completion email)
- role claim as `role` or `roles` array

## API Behavior

When a report request is queued:

- Response status: `202 Accepted`
- Response payload includes `jobId`
- Response message: user will receive the report link via email within 24 hours
- Check status via: `GET /api/admin/jobs/:jobId`

When processing finishes:

- `report_jobs.file_url` is populated
- User receives email with download link

## Manual Retry for Failures

- List failed jobs: `GET /api/admin/jobs/failed`
- Retry failed job: `POST /api/admin/jobs/:jobId/retry`
- Queue publish failures are recorded in `report_jobs` as `failed`, so they can be retried manually.

## Environment Variables

```env
RABBITMQ_URL=amqp://localhost:5672
QUEUE_PREFETCH=2
MAX_RETRIES=3
```

## Developer Rules

- Keep HTTP controllers queue-first; do not run heavy PDF generation directly in request handlers.
- Add new report types by:
  1. exposing a queue wrapper controller,
  2. adding a sync controller export,
  3. mapping new `reportIdentity` in `executeReportByIdentity`.
- Keep email send in worker completion path to ensure users are notified only after successful generation.
