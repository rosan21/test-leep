# Authentication

## Overview

LEEP Report Stats uses JWT (JSON Web Token) authentication for securing API endpoints.

## Token Structure

### JWT Payload

```json
{
  "id": "user-uuid",
  "email": "user@example.com",
  "role": ["teacher"],
  "iat": 1706698200,
  "exp": 1706784600
}
```

### Claims

| Claim | Type | Description |
|-------|------|-------------|
| `id` | string | User identifier |
| `email` | string | User email address |
| `role` | string[] | User roles |
| `iat` | number | Issued at timestamp |
| `exp` | number | Expiration timestamp |

## Authentication Methods

### 1. Bearer Token

Include the JWT in the `Authorization` header:

```http
GET /api/accumulate/dashboard-stats
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 2. API Key

Use the `x-api-key` header:

```http
GET /api/accumulate/dashboard-stats
x-api-key: your-api-key-here
```

## Roles

### Administrator

Full access to all endpoints:
- All teacher endpoints
- Admin-only endpoints (`/api/admin/*`)
- System configuration

### Teacher

Access to educational features:
- Report generation
- Statistics viewing
- Nine-box reports
- Grade information

## Role Hierarchy

```
Administrator
    │
    ├── All admin endpoints
    ├── Request approval/rejection
    └── All teacher permissions
          │
          └── Teacher
                ├── Report generation
                ├── Statistics access
                ├── Nine-box reports
                └── Grade information
```

## Protected Routes

### Teacher Routes (Teacher + Admin)

```
/api/accumulate/*          # Statistics endpoints
/api/report/*              # Report generation
/api/ninebox/*             # Nine-box reports
/api/grades/*              # Grade information
```

### Admin Routes (Admin Only)

```
/api/admin/request/*       # View request details
/api/admin/pending-requests # List pending requests
/api/admin/approve/*       # Approve requests
/api/admin/reject/*        # Reject requests
```

### Public Routes (No Auth)

```
/api/                      # Welcome endpoint
/api/health                # Health check
/api/docs                  # Swagger documentation
```

## Error Responses

### Missing Token (401)

```json
{
  "success": false,
  "message": "No authentication token provided",
  "error": {
    "code": "UNAUTHORIZED",
    "timestamp": "2024-01-31T10:30:00.000Z"
  }
}
```

### Invalid Token (401)

```json
{
  "success": false,
  "message": "Invalid authentication token",
  "error": {
    "code": "INVALID_TOKEN",
    "timestamp": "2024-01-31T10:30:00.000Z"
  }
}
```

### Expired Token (401)

```json
{
  "success": false,
  "message": "Authentication token has expired",
  "error": {
    "code": "TOKEN_EXPIRED",
    "timestamp": "2024-01-31T10:30:00.000Z"
  }
}
```

### Insufficient Permissions (403)

```json
{
  "success": false,
  "message": "Insufficient permissions to access this resource",
  "error": {
    "code": "FORBIDDEN",
    "timestamp": "2024-01-31T10:30:00.000Z"
  }
}
```

## JWT Configuration

### Environment Variables

```env
# Algorithm (RS256 or HS256)
JWT_ALGORITHM=RS256

# For RS256 (asymmetric)
JWT_PUBLIC_KEY="-----BEGIN PUBLIC KEY-----\n...\n-----END PUBLIC KEY-----"
JWT_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----"

# For HS256 (symmetric)
JWT_SECRET=your-secret-key
```

### Algorithm Options

| Algorithm | Type | Use Case |
|-----------|------|----------|
| RS256 | Asymmetric | Production (recommended) |
| HS256 | Symmetric | Development/testing |

## Security Best Practices

1. **Use HTTPS** in production
2. **Short token expiration** (e.g., 24 hours)
3. **Secure key storage** (use environment variables)
4. **Rotate keys** periodically
5. **Validate all claims** on the server
6. **Use RS256** for production environments

## Example: Making Authenticated Request

### Using cURL

```bash
# Get token from your authentication service
TOKEN="eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9..."

# Make authenticated request
curl -X GET \
  http://localhost:3000/api/accumulate/dashboard-stats \
  -H "Authorization: Bearer $TOKEN"
```

### Using JavaScript (fetch)

```javascript
const token = 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...';

const response = await fetch('http://localhost:3000/api/accumulate/dashboard-stats', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
});

const data = await response.json();
```

### Using Axios

```javascript
const axios = require('axios');

const token = 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...';

const response = await axios.get('http://localhost:3000/api/accumulate/dashboard-stats', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```
