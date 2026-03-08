# Ninebox Module

## Overview

The Ninebox module generates grade 9 nine-box reports using queue-based asynchronous processing.

## Endpoint

```http
POST /api/ninebox/grade-9
```

## Query Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `school_id` | number | No | School identifier (default `1`) |
| `section` | string | No | Section filter |
| `teacher_name` | string | No | Display teacher name |
| `chapters` | string | No | Comma-separated chapters, e.g. `1,2,3` |

## Queue Behavior

1. Controller calls `queueReportRequest(...)` with `jobType: "ninebox_report"`.
2. API returns `202 Accepted` with a `jobId`.
3. RabbitMQ worker executes sync nine-box generation controller.
4. On success, worker stores file URL and sends completion email.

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
