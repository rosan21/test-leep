# API Overview

## Base URL

```
http://localhost:3000/api
```

## API Documentation

Interactive Swagger documentation is available at:

```
http://localhost:3000/api/docs
```

## Response Format

### Success Response

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {
    // Response data
  },
  "meta": {
    "timestamp": "2024-01-31T10:30:00.000Z",
    "processingTime": 150,
    "cached": false
  }
}
```

### Error Response

```json
{
  "success": false,
  "message": "Error description",
  "error": {
    "code": "ERROR_CODE",
    "timestamp": "2024-01-31T10:30:00.000Z",
    "details": "Additional error details"
  }
}
```

## Authentication

### Bearer Token

Include JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

### API Key

Alternatively, use the x-api-key header:

```
x-api-key: <your_api_key>
```

## Rate Limiting

- **Limit:** 100 requests per 15 minutes per IP
- **Headers included in response:**
  - `X-RateLimit-Limit`: Maximum requests allowed
  - `X-RateLimit-Remaining`: Requests remaining
  - `X-RateLimit-Reset`: Time when limit resets

## HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 202 | Accepted (for pending requests) |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

## API Versioning

Currently, the API does not use explicit versioning. All endpoints are accessible under `/api/`.

## Content Types

- **Request:** `application/json`
- **Response:** `application/json`

## Common Query Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `school_id` | number | School identifier |
| `section` | string | Class section |
| `grade` | string | Grade level |
| `page` | number | Page number for pagination |
| `limit` | number | Items per page |

## Pagination

Paginated endpoints return:

```json
{
  "data": [...],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

## Error Codes

| Code | Description |
|------|-------------|
| `VALIDATION_ERROR` | Invalid input data |
| `UNAUTHORIZED` | Missing or invalid token |
| `FORBIDDEN` | Insufficient permissions |
| `NOT_FOUND` | Resource not found |
| `RATE_LIMITED` | Too many requests |
| `DATABASE_ERROR` | Database operation failed |
| `INTERNAL_ERROR` | Unexpected server error |
