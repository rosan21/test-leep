# API Overview

## Base URL

```text
http://localhost:8009/api
```

## Swagger Documentation

```text
http://localhost:8009/api/docs
```

## Response Format

### Success

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {},
  "meta": {
    "timestamp": "2026-03-06T10:30:00.000Z"
  }
}
```

### Error

```json
{
  "success": false,
  "message": "Error description",
  "error": {
    "code": "ERROR_CODE",
    "details": "Additional context",
    "timestamp": "2026-03-06T10:30:00.000Z"
  }
}
```

## Authentication Inputs

- Production: Cookies only (`accessToken`, `access_token`, `jwt`)
- Non-production/testing: Authorization header with Bearer token

## Status Codes

| Code | Description |
| --- | --- |
| 200 | Success |
| 201 | Created |
| 202 | Accepted for asynchronous queued jobs |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

## Queue-Oriented Endpoints

- Report and nine-box generation endpoints respond with 202 and jobId.
- Jobs can be listed by administrators via GET /api/admin/jobs with page and limit pagination.
- Job status is tracked by administrators via GET /api/admin/jobs/:jobId.
- Job payloads include `jobType` and `reportCategory` (`report` or `ninebox`).
- Failed jobs can be listed and retried from admin endpoints.
