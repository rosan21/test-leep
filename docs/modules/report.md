# Report Module

## Overview

The Report module generates grade-specific PDF reports with comprehensive analysis of student data. Reports are organized by grade and chapter, each containing detailed analytics and visualizations.

## Location

```
src/modules/report/
├── grade6/
│   ├── chapter-1/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── queries/
│   │   └── response-processors/
│   ├── chapter-2/
│   ├── chapter-3/
│   └── chapter-4/
├── grade9/
│   ├── chapter-1/
│   ├── chapter-2/
│   ├── chapter-3/
│   ├── chapter-4/
│   └── chapter-5/
├── grade10/
│   ├── chapter-1/
│   ├── chapter-2/
│   ├── chapter-3/
│   └── chapter-4/
├── utils/
│   └── constants.ts
└── routes.ts
```

## Supported Grades

| Grade | Chapters | Description |
|-------|----------|-------------|
| Grade 6 | 1-4 | Elementary level reports |
| Grade 9 | 1-5 | Middle school reports |
| Grade 10 | 1-4 | High school reports |

## Report Structure

### Grade 9 Chapter 1 (Example)

**Weeks Covered:** 1, 2, 4

**Data Analysis:**
- Week 1: Baseline assessments
- Week 2: Top fears and cheers analysis
- Week 4: Satisfaction and recommendations

**PDF Sections:**
1. Cover page with school info
2. Week 1 analysis charts
3. Week 2 visualizations
4. Week 4 feedback summary
5. Statistical summary

## Generation Flow

```
1. Request Received
   └── Validate parameters (school_id, section, teacher)

2. Database Queries (Parallel)
   ├── Week 1 all responses
   ├── Week 1 filtered responses
   ├── Total students count
   ├── Total survey responses
   ├── Week 2 data
   └── Week 4 data

3. Data Processing
   ├── Calculate averages
   ├── Extract top items
   ├── Format percentages
   └── Build visualizations data

4. PDF Generation
   ├── Apply HTML template
   ├── Inject CSS styles
   ├── Launch Puppeteer
   └── Generate PDF buffer

5. Upload & Response
   ├── Upload to S3
   ├── Log generation record
   └── Return file URL
```

## Endpoints

### Grade 6

```http
GET /api/report/grade-6/chapter-1?school_id=1&section=A
GET /api/report/grade-6/chapter-2?school_id=1&section=A
GET /api/report/grade-6/chapter-3?school_id=1&section=A
GET /api/report/grade-6/chapter-4?school_id=1&section=A
```

### Grade 9

```http
GET /api/report/grade-9/chapter-1?school_id=1&section=A
GET /api/report/grade-9/chapter-2?school_id=1&section=A
GET /api/report/grade-9/chapter-3?school_id=1&section=A
GET /api/report/grade-9/chapter-4?school_id=1&section=A
GET /api/report/grade-9/chapter-5?school_id=1&section=A
```

### Grade 10

```http
GET /api/report/grade-10/chapter-1?school_id=1&section=A
GET /api/report/grade-10/chapter-2?school_id=1&section=A
GET /api/report/grade-10/chapter-3?school_id=1&section=A
GET /api/report/grade-10/chapter-4?school_id=1&section=A
```

## Query Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| school_id | number | Yes | - | School identifier |
| section | string | No | null | Class section filter |
| teacher_name | string | No | "LEEP TEACHER" | Teacher name for report |

## Response Structure

```typescript
interface IReportGenerationSuccess {
  fileUrl: string;          // S3 URL to download PDF
  fileName: string;         // Generated file name
  schoolId: number;         // School identifier
  schoolName: string;       // School name
  grade: string;            // Grade level
  section: string | null;   // Section (if filtered)
  chapter: string;          // Chapter number
  teacherName: string;      // Teacher name
  generatedAt: string;      // ISO timestamp
  reportType: "pdf";        // File type
  fileSize: number;         // Size in bytes
}
```

## Templates

Templates are located in `src/assets/templates/`:

```
templates/
├── grade6/
│   ├── chapter1.template.ts
│   ├── chapter2.template.ts
│   └── ...
├── grade9/
│   ├── chapter1.template.ts
│   └── ...
└── grade10/
    └── ...
```

## Styles

CSS styles are in `src/assets/styles/`:

```
styles/
├── grade6/
│   └── chapter1.style.ts
├── grade9/
│   └── chapter1.style.ts
└── grade10/
    └── chapter1.style.ts
```

## Performance Considerations

1. **Parallel Queries:** Multiple database queries run simultaneously
2. **Browser Reuse:** Puppeteer browser instance is reused
3. **Async Upload:** S3 upload happens asynchronously
4. **Logging:** Report generation is logged for tracking

## Error Handling

- Invalid school_id: 400 Bad Request
- No data found: 404 Not Found
- PDF generation failure: 500 Internal Error
- S3 upload failure: 500 Internal Error
