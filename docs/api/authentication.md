# Authentication

## Overview

API access uses JWT validation in middleware and role-based authorization.

## Supported Token Inputs

### Authorization Header

```http
Authorization: Bearer <jwt-token>
```

Bearer header is supported in non-production environments (for testing and tooling).

### Cookie-Based Token

Supported cookie keys:

- accessToken
- access_token
- jwt

Production policy:

- Authentication is cookie-only.
- Bearer header is ignored in production.

## JWT Claims

Required claims:

- id
- email

Role resolution:

- Roles are resolved server-side using `id` from JWT.
- Middleware fetches roles from DB (`wp_user_roles` + `wp_roles`) with Redis cache fallback.
- JWT does not need to include `role`/`roles` claims.

Example payload:

```json
{
  "id": "user-uuid",
  "email": "user@example.com",
  "role": ["teacher"],
  "iat": 1706698200,
  "exp": 1706784600
}
```

## Roles

### administrator

- Access to admin retry endpoints
- Access to teacher endpoints

### teacher

- Access to report, nine-box, grades, and analytics endpoints

## Protected Routes

### Teacher and Administrator

```text
/api/accumulate/*
/api/report/*
/api/ninebox/*
/api/grades/*
```

### Administrator Only

```text
/api/admin/jobs
/api/admin/jobs/:jobId
/api/admin/jobs/failed
/api/admin/jobs/:jobId/retry
```

## Common Auth Errors

### Invalid Token

```json
{
  "success": false,
  "message": "Invalid token.",
  "error": {
    "code": "INVALID_TOKEN"
  }
}
```

### Token Expired

```json
{
  "success": false,
  "message": "Token expired.",
  "error": {
    "code": "TOKEN_EXPIRED"
  }
}
```

### Insufficient Role

```json
{
  "success": false,
  "message": "Access denied. Insufficient permissions.",
  "error": {
    "code": "INSUFFICIENT_PERMISSIONS"
  }
}
```
