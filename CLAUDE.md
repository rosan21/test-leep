# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Leep Report Stats is a Node.js/TypeScript application for automating educational data reporting. It provides analytics dashboards, assessment tracking, and automated PDF/PPTX report generation for schools.

**Tech Stack:** Express 5.1, TypeScript, MySQL 2, Redis, RabbitMQ (amqplib), Puppeteer (PDF), pptxgenjs (PPTX), Winston logging, AWS S3/CloudWatch

## Commands

```bash
# Development
npm run dev              # Start with nodemon (hot reload)
npm run dev:local        # Start with ts-node-dev

# Build & Production
npm run build            # Compile TypeScript to dist/
npm start                # Run production (node dist/server.js)

# Code Quality
npm run eslint           # Lint check
npm run eslint-fix       # Auto-fix lint issues
npm run prettier         # Format code

# Testing
npm test                 # Run Jest tests
npm run test:watch       # Watch mode
```

## Architecture

### Entry Points

- `src/server.ts` - Main bootstrap with cluster mode support and graceful shutdown
- `src/app.ts` - Express app configuration, middleware chain, Redis init

### Module Structure

```md
src/
├── config/           # Environment-based config (app, database, redis, aws, logger)
├── core/             # Framework infrastructure
│   ├── database/     # MySQL pool, connection, query utilities (runQuery)
│   ├── cache/        # Redis connection and CacheService
│   ├── logger/       # Winston with console/file/CloudWatch transports
│   ├── middleware/   # JWT auth, error handling, rate limiting, validation
│   └── swagger/      # OpenAPI documentation
├── modules/          # Feature domains
│   ├── accumulate/   # Dashboard stats and data aggregation
│   ├── report/       # Report generation by grade (6, 9, 10)
│   ├── ninebox/      # 9-box competency reports
│   ├── grades/       # Grade management
│   └── admin/        # Admin operations and job retry workflow
├── routes/           # API routing with auth middleware
└── shared/           # Cross-cutting concerns
    ├── errors/       # Custom error classes
    ├── services/     # PDF generator, S3 upload
    ├── types/        # Global TypeScript interfaces
    └── utils/        # Response builders
```

### Key Patterns

**Request Flow:** Express middleware → JWT auth → Queue producer → RabbitMQ worker → Synchronous report controller → Database/S3 → Email notification

**Queue-first Report Generation:**

- All grade report and nine-box endpoints should enqueue jobs, not generate files directly in the request lifecycle.
- Use `queueReportRequest` from `src/shared/services/report-queue.service.ts` for HTTP endpoints.
- Use sync controller exports (e.g., `chapter1ReportControllerSync`, `nineBoxReportControllerSync`) only inside worker execution in `src/core/queue/reportQueue.ts`.
- Persist queue jobs via `createJob`/`updateJobStatus` in `src/shared/services/jobService.ts`.
- After completion, send report link email via `sendReportEmail` using requester email from JWT-derived `req.user`.
- For failures, use manual retry endpoints: `GET /api/admin/jobs/failed` and `POST /api/admin/jobs/:jobId/retry`.

**RabbitMQ Core Files:**

- `src/config/rabbitmq.ts` - queue names and RabbitMQ settings
- `src/core/queue/connection.ts` - broker connection/channel lifecycle
- `src/core/queue/reportQueue.ts` - enqueue + consumer worker + report execution dispatch

**Database Transactions:**

```typescript
const connection = await getConnection();
try {
  await runQuery(query1, params1, { connection });
  await runQuery(query2, params2, { connection });
  connection.commit();
} finally {
  connection.release();
}
```

**Caching:** Uses Redis with `CacheService.generateKey()` for consistent key generation. Default TTL is 300 seconds.

**Path Aliases:** Use `@/` instead of relative imports (maps to `dist/` in production)

### Authentication

- JWT via `Authorization: Bearer <token>`, `x-api-key`, or auth cookies (`accessToken`, `access_token`, `jwt`)
- Roles: `administrator` (full access), `teacher` (limited to reports/analytics)
- Protected routes defined in `src/routes/index.ts`
- Ensure JWT includes `email` and role claim (`role` or `roles`) so queue jobs can persist requester identity and send completion email.

## API Documentation

Swagger UI available at `http://localhost:9004/api/docs`

## Conventions

- Controllers handle HTTP, delegate to Services for business logic
- SQL queries go in `*/queries/` directories
- TypeScript interfaces prefixed with `I`
- Pre-commit hooks auto-format with Prettier
- Commit messages: `[FE]-`, `[FIX]-` prefixes
