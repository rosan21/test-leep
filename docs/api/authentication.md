# Authentication

## Overview

LEEP Report Stats uses cookie-based JWT (JSON Web Token) authentication for securing API endpoints. JWTs are stored in HTTP-only cookies for enhanced security.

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

### Cookie-Based Authentication

The application uses HTTP-only cookies to store JWT tokens. The authentication flow works as follows:

1. Your external authentication service logs in the user and generates a JWT
2. The JWT is set in an HTTP-only cookie (supported cookie names: `accessToken`, `access_token`, or `jwt`)
3. The browser automatically sends this cookie with subsequent requests to the API
4. The application validates the JWT from the cookie

**Supported Cookie Names:**
- `accessToken` (recommended)
- `access_token`
- `jwt`

**Example Request:**
```http
GET /api/accumulate/dashboard-stats
Cookie: accessToken=eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Cookie Requirements:**
- Must be set with `httpOnly: true` for security
- Should include `secure: true` in production (HTTPS only)
- Should include `sameSite: 'strict'` or `sameSite: 'lax'` for CSRF protection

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
  "message": "Invalid token.",
  "error": {
    "code": "INVALID_TOKEN",
    "details": "The provided token is malformed or invalid.",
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

### Cookie Security
1. **httpOnly: true** - Prevents JavaScript access to cookies (mitigates XSS)
2. **secure: true** - Only send cookies over HTTPS in production
3. **sameSite: 'strict' or 'lax'** - Prevents CSRF attacks
4. **Set appropriate domain and path** - Limit cookie scope

### JWT Security
1. **Use HTTPS** in production
2. **Short token expiration** (e.g., 15 minutes to 24 hours)
3. **Secure key storage** (use environment variables)
4. **Rotate keys** periodically
5. **Validate all claims** on the server
6. **Use RS256** for production environments (asymmetric signing)

### Example Cookie Configuration (External Auth Service)

When your authentication service sets the JWT cookie, use these settings:

```javascript
res.cookie('accessToken', jwtToken, {
  httpOnly: true,        // Prevent XSS attacks
  secure: process.env.NODE_ENV === 'production', // HTTPS only in production
  sameSite: 'strict',    // Prevent CSRF attacks
  maxAge: 24 * 60 * 60 * 1000, // 24 hours
  domain: process.env.COOKIE_DOMAIN, // e.g., '.example.com' for subdomain sharing
  path: '/'
});
```

## Example: Making Authenticated Request

### Using cURL

```bash
# After authentication, the cookie is automatically stored
# Make authenticated request with cookie
curl -X GET \
  http://localhost:3000/api/accumulate/dashboard-stats \
  -b "accessToken=eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json"
```

### Using JavaScript (fetch)

```javascript
// The browser automatically sends cookies with credentials: 'include'
const response = await fetch('http://localhost:3000/api/accumulate/dashboard-stats', {
  method: 'GET',
  credentials: 'include', // Important: include cookies in cross-origin requests
  headers: {
    'Content-Type': 'application/json'
  }
});

const data = await response.json();
```

### Using Axios

```javascript
const axios = require('axios');

// Axios automatically sends cookies if withCredentials is set
const response = await axios.get('http://localhost:3000/api/accumulate/dashboard-stats', {
  withCredentials: true, // Important: include cookies in requests
  headers: {
    'Content-Type': 'application/json'
  }
});
```

### Setting Up CORS for Cookie-Based Auth

When using cookie-based authentication with cross-origin requests, ensure your frontend includes credentials:

**Frontend Configuration:**
```javascript
// fetch
fetch(url, { credentials: 'include' })

// axios
axios.get(url, { withCredentials: true })
```

**Backend CORS Configuration** (already configured in this app):
```javascript
app.use(cors({
  credentials: true,
  origin: process.env.CORS_ORIGIN || "http://localhost:3000"
}));
```
