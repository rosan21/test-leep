# API Endpoints Reference

## Public Endpoints

### Health

```http
GET /api/health
```

### Welcome

```http
GET /api/
```

## Report Endpoints

### Grade 6

```http
GET /api/report/grade-6/chapter-1
```

### Grade 9

```http
GET /api/report/grade-9/chapter-1
GET /api/report/grade-9/chapter-2
GET /api/report/grade-9/chapter-3
GET /api/report/grade-9/chapter-4
GET /api/report/grade-9/chapter-5
```

### Grade 10

```http
GET /api/report/grade-10/chapter-1
```

Query parameters:

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| school_id | number | Yes | School identifier |
| section | string | No | Section filter |
| teacher_name | string | No | Teacher display name |

Queue acceptance response:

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

## Ninebox Endpoint

```http
POST /api/ninebox/grade-9
```

Query parameters:

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| school_id | number | No | School identifier (default 1) |
| section | string | No | Section filter |
| teacher_name | string | No | Teacher display name |
| chapters | string | No | Comma-separated chapter list |

Response is the same queue acceptance payload with jobId.

## Job Endpoints

### List Jobs

```http
GET /api/admin/jobs
```

Optional query:

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| page | number | No | Page number (default 1) |
| limit | number | No | Rows per page, max 200 (default 20) |

Response includes both `jobType` and `reportCategory` where `reportCategory` is `report` or `ninebox`.

### Job Status

```http
GET /api/admin/jobs/:jobId
```

Returns job status and output information, including `jobType` and `reportCategory`.

## Admin Job Operations

### List Failed Jobs

```http
GET /api/admin/jobs/failed
```

Optional query:

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| limit | number | No | Max rows to return |

### Retry Failed Job

```http
POST /api/admin/jobs/:jobId/retry
```

Retries only jobs with status failed and available retries.
