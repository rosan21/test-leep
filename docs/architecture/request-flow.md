# Request Flow

## Overview

This document describes the current queue-first request flow used by report and nine-box generation.

## Standard Request Flow

1. Request enters Express app.
2. Core middleware runs (security, CORS, compression, parsers, logging).
3. Route-level auth middleware validates JWT and role.
4. Controller delegates to service.
5. Service interacts with cache, database, or queue.
6. Response is returned using standard API response structure.

## Queue-First Report and Nine-Box Flow

1. User calls report or nine-box endpoint.
2. JWT middleware attaches `req.user` including `email`.
3. Controller calls `queueReportRequest(...)`.
4. A `report_jobs` row is inserted with status `queued`.
5. Job is published to RabbitMQ (`report.grade` or `report.ninebox`).
6. API returns `202 Accepted` with `jobId` and 24-hour email notification message.
7. Worker consumes job and executes corresponding sync controller.
8. Worker updates status to `processing`, then `completed` or `failed`.
9. On success, email with file URL is sent to requester.

## Job Failure and Retry Flow

1. If queue publish or processing fails, job is marked `failed` with an error message.
2. Admin lists failed jobs using `GET /api/admin/jobs/failed`.
3. Admin retries using `POST /api/admin/jobs/:jobId/retry`.
4. Job status moves to `retrying`, then continues through normal queue processing.

## Job Status Tracking

- Admin polling endpoint: `GET /api/admin/jobs/:jobId`
- Status values: `queued`, `processing`, `completed`, `failed`, `retrying`
