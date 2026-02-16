# Request Flow

## Overview

This document describes how requests flow through the LEEP Report Stats application.

## Standard Request Flow

```md
┌──────────────────┐
│  Client Request  │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  Express Server  │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Security Headers │ ◄── Helmet middleware
│   (Helmet)       │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│      CORS        │ ◄── Cross-origin handling
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│   Compression    │ ◄── Gzip compression
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  Body Parsing    │ ◄── JSON body parsing
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Request Logging  │ ◄── Morgan-style logging
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  Rate Limiting   │ ◄── 100 req/15min per IP
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Route Matching   │
└────────┬─────────┘
         │
    ┌────┴────┐
    │         │
    ▼         ▼
┌────────┐ ┌──────────────┐
│ Public │ │  Protected   │
│ Routes │ │   Routes     │
└───┬────┘ └──────┬───────┘
    │             │
    │             ▼
    │      ┌──────────────┐
    │      │JWT Middleware│ ◄── Token verification
    │      └──────┬───────┘
    │             │
    │             ▼
    │      ┌──────────────┐
    │      │ Role Check   │ ◄── Admin/Teacher
    │      └──────┬───────┘
    │             │
    └──────┬──────┘
           │
           ▼
    ┌──────────────┐
    │  Controller  │ ◄── Request handling
    └──────┬───────┘
           │
           ▼
    ┌──────────────┐
    │   Service    │ ◄── Business logic
    └──────┬───────┘
           │
           ▼
    ┌──────────────┐
    │  Database/   │ ◄── Data operations
    │    Cache     │
    └──────┬───────┘
           │
           ▼
    ┌──────────────┐
    │  Response    │ ◄── API response builder
    │   Builder    │
    └──────┬───────┘
           │
           ▼
    ┌──────────────┐
    │   Client     │
    │  Response    │
    └──────────────┘
```

## Report Generation Flow

```md
┌──────────────────────────────────────────────────────────────────┐
│                    REPORT GENERATION FLOW                        │
└──────────────────────────────────────────────────────────────────┘

Step 1: Request Received
┌─────────────────────────────────────────────────────┐
│ GET /api/report/grade-9/chapter-1?school_id=1       │
└─────────────────────────────────────────────────────┘
                         │
                         ▼
Step 2: Authentication & Authorization
┌─────────────────────────────────────────────────────┐
│ JWT Verification → Role Check (Teacher/Admin)       │
└─────────────────────────────────────────────────────┘
                         │
                         ▼
Step 3: Controller Receives Request
┌─────────────────────────────────────────────────────┐
│ Chapter1ReportController.generateReport()           │
│ • Extract parameters (school_id, section, teacher)  │
│ • Start performance timer                           │
└─────────────────────────────────────────────────────┘
                         │
                         ▼
Step 4: Parallel Database Queries
┌─────────────────────────────────────────────────────┐
│ Execute 6 queries simultaneously:                   │
│ • Week 1 All responses                              │
│ • Week 1 Filtered responses                         │
│ • Total students count                              │
│ • Total survey responses                            │
│ • Week 2 data                                       │
│ • Week 4 data                                       │
└─────────────────────────────────────────────────────┘
                         │
                         ▼
Step 5: Data Processing
┌─────────────────────────────────────────────────────┐
│ Process each week's data:                           │
│ • Calculate averages and percentages                │
│ • Extract top items (fears, cheers)                 │
│ • Format data for visualization                     │
└─────────────────────────────────────────────────────┘
                         │
                         ▼
Step 6: Build Final Response Object
┌─────────────────────────────────────────────────────┐
│ Combine all processed data into structured object   │
└─────────────────────────────────────────────────────┘
                         │
                         ▼
Step 7: Generate HTML
┌─────────────────────────────────────────────────────┐
│ Apply data to HTML template with CSS styling        │
└─────────────────────────────────────────────────────┘
                         │
                         ▼
Step 8: PDF Generation (Puppeteer)
┌─────────────────────────────────────────────────────┐
│ • Launch headless Chrome browser                    │
│ • Load HTML content                                 │
│ • Wait for images to load                           │
│ • Generate PDF buffer                               │
└─────────────────────────────────────────────────────┘
                         │
                         ▼
Step 9: Upload to S3
┌─────────────────────────────────────────────────────┐
│ • Upload PDF buffer to AWS S3                       │
│ • Return file URL                                   │
└─────────────────────────────────────────────────────┘
                         │
                         ▼
Step 10: Log Generation Record
┌─────────────────────────────────────────────────────┐
│ Insert record into report_generations table         │
└─────────────────────────────────────────────────────┘
                         │
                         ▼
Step 11: Return Response
┌─────────────────────────────────────────────────────┐
│ {                                                   │
│   "success": true,                                  │
│   "data": {                                         │
│     "fileUrl": "https://s3.../report.pdf",          │
│     "fileName": "grade_9_chapter_1_...",            │
│     "schoolName": "...",                            │
│     "generatedAt": "2024-01-31T10:30:00Z"           │
│   }                                                 │
│ }                                                   │
└─────────────────────────────────────────────────────┘
```

## Admin Approval Flow (Pending Requests)

```md
┌──────────────────────────────────────────────────────────────────┐
│                   ADMIN APPROVAL FLOW                            │
└──────────────────────────────────────────────────────────────────┘

Phase 1: User Makes Request
┌─────────────────────────────────────────────────────┐
│ Teacher requests report generation                  │
│ GET /api/report/grade-9/chapter-1                   │
└─────────────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────┐
│ Pending Middleware intercepts request               │
│ • Store request details in database                 │
│ • Status: PENDING                                   │
│ • Return request ID (202 Accepted)                  │
└─────────────────────────────────────────────────────┘
                         │
                         ▼
Phase 2: Admin Reviews
┌─────────────────────────────────────────────────────┐
│ Admin views pending requests                        │
│ GET /api/admin/pending-requests                     │
└─────────────────────────────────────────────────────┘
                         │
                         ▼
Phase 3a: Approval                Phase 3b: Rejection
┌─────────────────────┐           ┌─────────────────────┐
│ POST /api/admin/    │           │ POST /api/admin/    │
│ approve/:requestId  │           │ reject/:requestId   │
└──────────┬──────────┘           └──────────┬──────────┘
           │                                  │
           ▼                                  ▼
┌─────────────────────┐           ┌─────────────────────┐
│ • Update status to  │           │ • Update status to  │
│   APPROVED          │           │   REJECTED          │
│ • Replay original   │           │ • Send notification │
│   request           │           │   email             │
│ • Execute report    │           └─────────────────────┘
│   generation        │
│ • Notify user       │
└─────────────────────┘
```

## Caching Flow

```md
┌──────────────────────────────────────────────────────────────────┐
│                       CACHING FLOW                               │
└──────────────────────────────────────────────────────────────────┘

Request Received
       │
       ▼
┌──────────────────┐
│ Generate Cache   │
│ Key from request │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐     ┌──────────────────┐
│ Check Redis for  │ ───►│   Cache Hit?     │
│ existing cache   │     └────────┬─────────┘
└──────────────────┘              │
                          ┌───────┴───────┐
                          │               │
                          ▼               ▼
                       ┌─────┐         ┌─────┐
                       │ Yes │         │ No  │
                       └──┬──┘         └──┬──┘
                          │               │
                          ▼               ▼
              ┌──────────────────┐  ┌──────────────────┐
              │ Return cached    │  │ Execute request  │
              │ response         │  │ normally         │
              │ (Add cache meta) │  └────────┬─────────┘
              └──────────────────┘           │
                                             ▼
                                   ┌──────────────────┐
                                   │ Store response   │
                                   │ in Redis cache   │
                                   │ (TTL: 5 minutes) │
                                   └────────┬─────────┘
                                            │
                                            ▼
                                   ┌──────────────────┐
                                   │ Return response  │
                                   │ to client        │
                                   └──────────────────┘
```

## Error Handling Flow

```md
┌──────────────────────────────────────────────────────────────────┐
│                   ERROR HANDLING FLOW                            │
└──────────────────────────────────────────────────────────────────┘

Error Occurs in Handler
         │
         ▼
┌──────────────────┐
│ next(error)      │ ◄── Pass to error middleware
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Error Middleware │
│ Categorize error │
└────────┬─────────┘
         │
    ┌────┴────────────────────┐
    │                         │
    ▼                         ▼
┌───────────────┐    ┌───────────────┐
│ Known Error   │    │ Unknown Error │
│ (Validation,  │    │ (500 Internal)│
│ Auth, etc.)   │    └───────┬───────┘
└───────┬───────┘            │
        │                    │
        ▼                    ▼
┌───────────────────────────────────────┐
│ Log error with context                │
│ • Stack trace                         │
│ • Request details                     │
│ • User information                    │
└───────────────────┬───────────────────┘
                    │
                    ▼
┌───────────────────────────────────────┐
│ Build error response                  │
│ {                                     │
│   "success": false,                   │
│   "message": "Error description",     │
│   "error": {                          │
│     "code": "ERROR_CODE",             │
│     "timestamp": "ISO8601"            │
│   }                                   │
│ }                                     │
└───────────────────────────────────────┘
```
