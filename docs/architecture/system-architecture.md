# System Architecture

## Overview

LEEP Report Stats follows a layered architecture pattern with clear separation of concerns.

## Architecture Diagram

```md
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                             │
│         (Web Browsers, Mobile Apps, API Consumers)              │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                      GATEWAY LAYER                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │ Rate Limiter│  │    CORS     │  │  Security (Helmet)      │  │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                   AUTHENTICATION LAYER                          │
│  ┌─────────────────────┐  ┌───────────────────────────────────┐ │
│  │  JWT Verification   │  │   Role-Based Authorization        │ │
│  └─────────────────────┘  └───────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    APPLICATION LAYER                            │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────────┐ │
│  │ Accumulate│  │  Report   │  │  Ninebox  │  │    Admin      │ │
│  │  Module   │  │  Module   │  │  Module   │  │    Module     │ │
│  └───────────┘  └───────────┘  └───────────┘  └───────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                     SERVICE LAYER                               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │ PDF Service │  │ S3 Service  │  │  Other Service          │  │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                      DATA LAYER                                 │
│  ┌─────────────────────┐        ┌─────────────────────────────┐ │
│  │   MySQL Database    │        │     Redis Cache             │ │
│  │   (Primary Store)   │        │   (Session & Cache)         │ │
│  └─────────────────────┘        └─────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    EXTERNAL SERVICES                            │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │  AWS S3     │  │ CloudWatch  │  │                         │  │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## Layer Descriptions

### 1. Client Layer

External consumers of the API including:

- Web applications
- Mobile applications
- Third-party integrations
- API testing tools

### 2. Gateway Layer

First point of contact for all requests:

| Component | Purpose |
| --- | --- |
| Rate Limiter | 100 requests per 15 minutes per IP |
| CORS | Cross-origin resource sharing |
| Helmet | Security headers (XSS, CSP, etc.) |
| Compression | Gzip response compression |

### 3. Authentication Layer

Security and access control:

| Component | Purpose |
| --- | --- |
| JWT Middleware | Token verification and decoding |
| Role Authorization | Admin/Teacher role checking |
| Queue Entry Service | Publish report jobs to RabbitMQ |

### 4. Application Layer

Business logic organized into modules:

| Module | Purpose |
| --- | --- |
| Accumulate | Dashboard statistics and analytics |
| Report | Grade-specific report queue entrypoints and generation logic |
| Ninebox | Nine-box report queue entrypoint and generation logic |
| Grades | Grade management and information |
| Admin | Failed job operations and manual retry |

### 5. Service Layer

Shared services across modules:

| Service | Purpose |
| --- | --- |
| PDF Generator | HTML to PDF conversion |
| S3 Service | File upload to AWS S3 |
| Cache Service | Redis caching operations |

### 6. Data Layer

Persistent storage:

| Store | Purpose |
| --- | --- |
| MySQL | Primary data storage |
| Redis | Caching and session storage |

### 7. External Services

Third-party integrations:

| Service | Purpose |
| --- | --- |
| AWS S3 | PDF file storage |
| CloudWatch | Log aggregation |

## Design Principles

### 1. Separation of Concerns

Each layer has distinct responsibilities:

- Controllers handle HTTP
- Services handle business logic
- Queries handle database operations

### 2. Dependency Injection

Services are injected where needed, not instantiated directly.

### 3. Single Responsibility

Each module/service has one primary purpose.

### 4. DRY (Don't Repeat Yourself)

Shared utilities and services prevent code duplication.

### 5. Fail-Fast

Validation occurs early in the request pipeline.

## Scalability Considerations

### Horizontal Scaling

- Cluster mode with multiple workers
- Stateless design (session in Redis)
- Database connection pooling

### Vertical Scaling

- Configurable pool sizes
- Memory-efficient PDF generation
- Lazy loading of heavy modules

### Caching Strategy

- 5-minute default TTL
- User-specific cache isolation
- Pattern-based cache invalidation

## High Availability

### Database

- Connection pooling (50 connections)
- Automatic reconnection
- Query timeout handling

### Redis

- Automatic reconnection
- Graceful degradation (cache miss = database hit)

### Application

- Cluster mode (multi-worker)
- Graceful shutdown
- Health check endpoints
