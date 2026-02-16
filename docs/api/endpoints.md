# API Endpoints Reference

## Public Endpoints

### Health Check

```http
GET /api/health
```

**Response:**
```json
{
  "success": true,
  "message": "Server is healthy",
  "data": {
    "status": "healthy",
    "redis": "connected",
    "uptime": 12345
  }
}
```

### Welcome

```http
GET /api/
```

**Response:**
```json
{
  "success": true,
  "message": "Welcome to LEEP Report Stats API"
}
```

---

## Accumulate Module

### Dashboard Statistics

```http
GET /api/accumulate/dashboard-stats
```

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| school_id | number | No | Filter by school |

**Response:**
```json
{
  "success": true,
  "data": {
    "totalStudents": 500,
    "totalLogins": 1200,
    "totalPosts": 350,
    "totalSurveys": 450
  }
}
```

### Assessment Data

```http
GET /api/accumulate/assessment
```

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| school_id | number | No | Filter by school |
| grade | string | No | Filter by grade |
| section | string | No | Filter by section |

### Posts Data

```http
GET /api/accumulate/posts
```

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| school_id | number | No | Filter by school |

### Post Statistics

```http
GET /api/accumulate/post-stats
```

### Login Data

```http
GET /api/accumulate/login
```

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| school_id | number | No | Filter by school |

### Login Statistics

```http
GET /api/accumulate/login-stats
```

### Survey Data

```http
GET /api/accumulate/survey
```

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| school_id | number | No | Filter by school |
| grade | string | No | Filter by grade |

---

## Report Module

### Grade 6 Reports

#### Chapter 1

```http
GET /api/report/grade-6/chapter-1
```

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| school_id | number | Yes | School identifier |
| section | string | No | Class section |
| teacher_name | string | No | Teacher name |

#### Chapter 2-4

```http
GET /api/report/grade-6/chapter-2
GET /api/report/grade-6/chapter-3
GET /api/report/grade-6/chapter-4
```

### Grade 9 Reports

#### Chapter 1

```http
GET /api/report/grade-9/chapter-1
```

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| school_id | number | Yes | School identifier |
| section | string | No | Class section |
| teacher_name | string | No | Teacher name |

**Response:**
```json
{
  "success": true,
  "message": "Grade 9 Chapter 1 report generated successfully",
  "data": {
    "fileUrl": "https://bucket.s3.amazonaws.com/reports/grade_9_chapter_1.pdf",
    "fileName": "grade_9_section_A_chapter_1_SchoolName_1706698200000.pdf",
    "schoolId": 1,
    "schoolName": "School Name",
    "grade": "9",
    "section": "A",
    "chapter": "1",
    "teacherName": "John Doe",
    "generatedAt": "2024-01-31T10:30:00.000Z",
    "reportType": "pdf",
    "fileSize": 2456789
  },
  "meta": {
    "processingTime": 5234,
    "pdfGenerationTime": 3500
  }
}
```

#### Chapters 2-5

```http
GET /api/report/grade-9/chapter-2
GET /api/report/grade-9/chapter-3
GET /api/report/grade-9/chapter-4
GET /api/report/grade-9/chapter-5
```

### Grade 10 Reports

```http
GET /api/report/grade-10/chapter-1
GET /api/report/grade-10/chapter-2
GET /api/report/grade-10/chapter-3
GET /api/report/grade-10/chapter-4
```

---

## Ninebox Module

### Generate Nine-Box Report

```http
POST /api/ninebox/grade-9
```

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| school_id | number | No | School identifier (default: 1) |
| section | string | No | Class section |
| teacher_name | string | No | Teacher name |
| chapters | string | No | Comma-separated chapters (e.g., "1,2,3") |

**Response:**
```json
{
  "success": true,
  "message": "Nine-box report generated successfully",
  "data": {
    "fileUrl": "https://bucket.s3.amazonaws.com/ninebox/school=1/grade=9/report.pdf",
    "fileName": "grade_9_chapters_1_2_3_SchoolName_1706698200000.pdf",
    "schoolId": 1,
    "schoolName": "School Name",
    "grade": "9",
    "section": "A",
    "selectedChapters": [1, 2, 3],
    "teacherName": "John Doe",
    "generatedAt": "2024-01-31T10:30:00.000Z",
    "reportType": "NineBox",
    "fileSize": 1234567
  }
}
```

---

## Grades Module

### List All Grades

```http
GET /api/grades/
```

**Response:**
```json
{
  "success": true,
  "data": [
    { "id": 1, "name": "Grade 6" },
    { "id": 2, "name": "Grade 9" },
    { "id": 3, "name": "Grade 10" }
  ]
}
```

### Get Grade Details

```http
GET /api/grades/:grade
```

**Path Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| grade | string | Grade identifier |

---

## Admin Module

> **Note:** All admin endpoints require `administrator` role.

### Get Pending Requests

```http
GET /api/admin/pending-requests
```

**Query Parameters:**
| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| page | number | No | 1 | Page number |
| limit | number | No | 10 | Items per page |
| status | string | No | PENDING | Filter by status |

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid-1234",
      "method": "GET",
      "path": "/api/report/grade-9/chapter-1",
      "status": "PENDING",
      "created_at": "2024-01-31T10:30:00.000Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 5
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
| requestId | string | Request UUID |

### Approve Request

```http
POST /api/admin/approve/:requestId
```

**Path Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| requestId | string | Request UUID |

**Response:**
```json
{
  "success": true,
  "message": "Request approved and executed successfully",
  "data": {
    "requestId": "uuid-1234",
    "status": "APPROVED",
    "result": {
      // Original request response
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
| requestId | string | Request UUID |

**Response:**
```json
{
  "success": true,
  "message": "Request rejected",
  "data": {
    "requestId": "uuid-1234",
    "status": "REJECTED"
  }
}
```
