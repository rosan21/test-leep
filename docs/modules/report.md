# Report Module

## Overview

The Report module handles grade-based report generation through a queue-first workflow.

## Active Endpoints

### Grade 6

- `GET /api/report/grade-6/chapter-1`

### Grade 9

- `GET /api/report/grade-9/chapter-1`
- `GET /api/report/grade-9/chapter-2`
- `GET /api/report/grade-9/chapter-3`
- `GET /api/report/grade-9/chapter-4`
- `GET /api/report/grade-9/chapter-5`

### Grade 10

- `GET /api/report/grade-10/chapter-1`

## Queue Behavior

When a report endpoint is called:

1. Request is authenticated.
2. Controller enqueues a job via `queueReportRequest(...)`.
3. API returns `202 Accepted` with `jobId`.
4. RabbitMQ worker generates report and uploads file.
5. Worker updates job status and emails file URL.

## Request Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `school_id` | number | Yes | School identifier |
| `section` | string | No | Section filter |
| `teacher_name` | string | No | Display teacher name |

## Response (Queue Accepted)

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
