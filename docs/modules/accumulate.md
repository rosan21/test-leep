# Accumulate Module

## Overview

The Accumulate module provides aggregated statistics and analytics across the LEEP platform. It serves as the data source for dashboards and statistical reports.

## Location

```
src/modules/accumulate/
├── controllers/
│   ├── assessment.controller.ts
│   ├── dashboard.controller.ts
│   ├── login.controller.ts
│   ├── posts.controller.ts
│   └── survey.controller.ts
├── services/
│   ├── assessment.service.ts
│   ├── dashboard.service.ts
│   ├── login.service.ts
│   ├── posts.service.ts
│   └── survey.service.ts
├── queries/
├── types/
│   └── index.ts
└── routes.ts
```

## Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/accumulate/assessment` | GET | Assessment data |
| `/api/accumulate/dashboard-stats` | GET | Dashboard statistics |
| `/api/accumulate/posts` | GET | Posts data |
| `/api/accumulate/post-stats` | GET | Post statistics |
| `/api/accumulate/login` | GET | Login data |
| `/api/accumulate/login-stats` | GET | Login statistics |
| `/api/accumulate/survey` | GET | Survey data |

## Features

### Dashboard Statistics

Provides aggregated counts for:
- Total students
- Total logins
- Total posts
- Total surveys
- Active users

### Assessment Tracking

- Track assessment completion
- Filter by school, grade, section
- Performance metrics

### Login Analytics

- Login frequency tracking
- User activity patterns
- Session statistics

### Posts Analysis

- Post counts and trends
- Engagement metrics
- Content analysis

### Survey Management

- Survey response tracking
- Completion rates
- Response analysis

## Types

```typescript
interface IAssessmentQueryParams {
  school_id?: number;
  grade?: string;
  section?: string;
}

interface IDashboardFilterParams {
  school_id?: number;
}

interface ILoginFilterParams {
  school_id?: number;
  date_from?: string;
  date_to?: string;
}

interface IPostFilterParams {
  school_id?: number;
  grade?: string;
}

interface ISurveyFilterParams {
  school_id?: number;
  grade?: string;
  section?: string;
}
```

## Usage Examples

### Get Dashboard Statistics

```typescript
// Controller
const stats = await DashboardService.getStats(school_id);

// Response
{
  totalStudents: 500,
  totalLogins: 1200,
  totalPosts: 350,
  totalSurveys: 450
}
```

### Get Assessment Data

```typescript
// With filters
const data = await AssessmentService.getData({
  school_id: 1,
  grade: '9',
  section: 'A'
});
```

## Caching

Statistics endpoints are cached with:
- **Default TTL:** 5 minutes
- **Cache Key Pattern:** `leep-api:v1:accumulate:{endpoint}:{filters}`

## Dependencies

- MySQL database for data storage
- Redis for caching
- Shared utilities for response building
