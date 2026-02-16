# Admin Module

## Overview

The Admin module provides administrative functionality for managing pending requests, approvals, and system operations. Access is restricted to users with the `administrator` role.

## Location

```
src/modules/admin/
├── controllers/
│   └── admin.controller.ts
├── services/
│   └── admin.service.ts
└── routes.ts
```

## Features

### Request Approval Workflow

The system implements a request approval workflow where certain operations require admin approval before execution.

```
User Request → Pending Status → Admin Review → Approve/Reject → Execute/Notify
```

### Request Status Flow

```
┌──────────┐     ┌──────────┐     ┌──────────┐
│ PENDING  │ ──► │ APPROVED │ ──► │ EXECUTED │
└──────────┘     └──────────┘     └──────────┘
      │
      │          ┌──────────┐
      └────────► │ REJECTED │
                 └──────────┘
```

## Endpoints

### List Pending Requests

```http
GET /api/admin/pending-requests
```

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| page | number | No | 1 | Page number |
| limit | number | No | 10 | Items per page |
| status | string | No | PENDING | Filter by status |

**Status Values:**
- `PENDING` - Awaiting review
- `APPROVED` - Approved and executed
- `REJECTED` - Rejected by admin

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "method": "GET",
      "path": "/api/report/grade-9/chapter-1",
      "query": {
        "school_id": "1",
        "section": "A"
      },
      "status": "PENDING",
      "ip": "192.168.1.1",
      "created_at": "2024-01-31T10:30:00.000Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

### Get Request Details

```http
GET /api/admin/request/:requestId
```

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| requestId | string (UUID) | Request identifier |

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "method": "GET",
    "path": "/api/report/grade-9/chapter-1",
    "params": {},
    "query": {
      "school_id": "1",
      "section": "A",
      "teacher_name": "John Doe"
    },
    "body": null,
    "headers": {
      "authorization": "Bearer ...",
      "content-type": "application/json"
    },
    "ip": "192.168.1.1",
    "original_url": "/api/report/grade-9/chapter-1?school_id=1&section=A",
    "status": "PENDING",
    "created_at": "2024-01-31T10:30:00.000Z",
    "processed_at": null
  }
}
```

### Approve Request

```http
POST /api/admin/approve/:requestId
```

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| requestId | string (UUID) | Request identifier |

**Behavior:**
1. Updates request status to `APPROVED`
2. Replays the original request internally
3. Stores execution result
4. Sends notification email to user

**Response:**

```json
{
  "success": true,
  "message": "Request approved and executed successfully",
  "data": {
    "requestId": "550e8400-e29b-41d4-a716-446655440000",
    "status": "APPROVED",
    "processedAt": "2024-01-31T11:00:00.000Z",
    "result": {
      // Original request response data
    }
  }
}
```

### Reject Request

```http
POST /api/admin/reject/:requestId
```

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| requestId | string (UUID) | Request identifier |

**Request Body (Optional):**

```json
{
  "reason": "Insufficient data for this time period"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Request rejected",
  "data": {
    "requestId": "550e8400-e29b-41d4-a716-446655440000",
    "status": "REJECTED",
    "processedAt": "2024-01-31T11:00:00.000Z",
    "reason": "Insufficient data for this time period"
  }
}
```

## Database Schema

### pending_requests Table

```sql
CREATE TABLE pending_requests (
  id VARCHAR(36) PRIMARY KEY,           -- UUID
  method VARCHAR(10) NOT NULL,          -- HTTP method
  path VARCHAR(255) NOT NULL,           -- Request path
  params JSON,                          -- Path parameters
  query JSON,                           -- Query parameters
  body JSON,                            -- Request body
  headers JSON,                         -- Request headers
  ip VARCHAR(45),                       -- Client IP
  original_url TEXT,                    -- Full original URL
  status ENUM('PENDING', 'APPROVED', 'REJECTED') DEFAULT 'PENDING',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  processed_at TIMESTAMP NULL,
  date_time DATETIME NULL,
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
);
```

## Pending Middleware

The pending middleware intercepts requests and stores them for approval.

### Configuration

```typescript
// Routes that require approval
const pendingRoutes = [
  '/api/report/*',
  '/api/ninebox/*'
];
```

### Middleware Flow

```typescript
// 1. Check if route requires approval
if (requiresApproval(req.path)) {
  // 2. Store request in database
  const requestId = await storeRequest(req);

  // 3. Return 202 Accepted with request ID
  return res.status(202).json({
    message: 'Request submitted for approval',
    requestId
  });
}

// 4. Continue to normal handler
next();
```

### Bypass Header

Internal requests from approval flow include a bypass header:

```
X-Internal-Replay: true
```

## Error Handling

| Error | Status | Description |
|-------|--------|-------------|
| Request not found | 404 | Invalid request ID |
| Already processed | 400 | Request already approved/rejected |
| Execution failed | 500 | Error during request replay |

## Security

1. **Role Restriction:** Admin role required for all endpoints
2. **Audit Trail:** All actions are logged with timestamps
3. **Request Isolation:** Requests are sandboxed during replay
4. **Header Sanitization:** Sensitive headers are masked in storage
