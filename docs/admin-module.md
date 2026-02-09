# Admin Module

This document explains how the Admin module works: responsibilities, data flow, middleware, services, controllers, and endpoints.

## Overview

- **Purpose**: Manage pending, approvable requests captured by middleware, and allow admins to view, approve, or reject them. Also provides listings and statistics.
- **Stack**: Express with custom middleware, services layer, Swagger decorators for API docs, and SQL queries executed via a query util.
- **Auth**: All routes under `/api/admin` require admin auth via `authAndRequireAdmin` middleware (applied at the top-level router).

## Router and Access Control

- The root router mounts admin routes under `/admin` with admin auth:
  - See `src/routes/index.ts`: `router.use("/admin", authAndRequireAdmin, adminRouter);`
- Admin router defines endpoints handled by `AdminController`:
  - See `src/modules/admin/routes.ts`.

## Pending Request Capture Flow

- Middleware `pendingMiddleware` captures requests that should require admin approval and stores them as "pending".
  - File: `src/core/middleware/pending.middleware.ts`
  - Skips internal replays when header `x-internal-replay: true` is present.
  - Persists the incoming request (method, path, params, query, body, headers, ip, original_url) using `PendingRequestService.createPendingRequest`.
  - Responds `202 Accepted` with a payload containing a generated `requestId` so clients can track the request pending approval.

## Services

### PendingRequestService (`src/modules/admin/services/pending.service.ts`)

Responsibilities:

- Create pending requests (generates UUID, serializes JSON fields, persists via SQL queries).
- Approve or reject a pending request (updates status in DB).
- Retrieve a pending request by ID.
- List pending requests with pagination and status filter.
- Provide request statistics for dashboards.

Key methods:

- `createPendingRequest(data)` → returns `requestId`.
- `approveRequest(requestId)` / `rejectRequest(requestId)` → returns updated request data.
- `getPendingRequestById(requestId)` → returns request.
- `listPendingRequests(status, page, limit)` → returns `{ requests, total }`.

### AdminService (`src/modules/admin/services/admin.service.ts`)

Responsibilities:

- Orchestrate business processes for admins: fetch single request, list paginated requests, approve-and-execute, reject.
- Safely parse stored JSON request fields when returning to clients.
- Execute the original pending request against the app after approval.

Key flows:

- `getRequestById(requestId)`
  - Reads via `PendingRequestService.getPendingRequestById` and throws if not found.
- `listPendingRequests(status, page, limit)`
  - Calls `PendingRequestService.listPendingRequests` and parses JSON fields, returns pagination metadata.
- `approveAndExecuteRequest(requestId, baseUrl)`
  - Validates the request exists and is PENDING.
  - Executes the original request first (replay) using Axios to call back into the app (`baseUrl + original_url`) with `x-internal-replay: true` header so middleware bypasses capture.
  - If execution succeeds, marks the request APPROVED; otherwise, does not approve and returns an error.
- `rejectRequest(requestId)`
  - Marks as REJECTED and returns a rejection payload with timestamp and original request info.

## Controllers and Endpoints

File: `src/modules/admin/controllers/admin.controller.ts`

- `GET /api/admin/request/:requestId`
  - Summary: Get a single pending request by ID.
  - Handler: `AdminController.listRequestById`
  - Calls: `AdminService.getRequestById`

- `GET /api/admin/pending-requests`
  - Summary: List pending requests with pagination and optional status filter.
  - Query params: `page` (number), `limit` (number), `status` ("PENDING" | "APPROVED" | "REJECTED")
  - Handler: `AdminController.listPendingRequests`
  - Calls: `AdminService.listPendingRequests`

- `POST /api/admin/approve/:requestId`
  - Summary: Approve and execute a pending request.
  - Handler: `AdminController.approveRequest`
  - Calls: `AdminService.approveAndExecuteRequest`
  - Notes: The service replays the original request with `x-internal-replay: true` to bypass the pending middleware.

- `POST /api/admin/reject/:requestId`
  - Summary: Reject a pending request.
  - Handler: `AdminController.rejectRequest`
  - Calls: `AdminService.rejectRequest`

All endpoints use a standard response shape created by `ApiResponseBuilder` and document Swagger metadata via decorators.

## Data Model (conceptual)

- Pending request fields persisted include:
  - `id`, `method`, `path`, `params` (JSON), `query` (JSON), `body` (JSON), `headers` (JSON), `ip`, `original_url`, `status` (e.g., PENDING/APPROVED/REJECTED), timestamps.
- Interactions happen through SQL queries defined under `src/modules/admin/queries` and executed via `runQuery`.

## Typical Lifecycle

1. A protected route is called; `pendingMiddleware` is in the chain.
2. The middleware persists the request and returns `202` with a `requestId`.
3. An admin lists pending items and reviews the request.
4. Admin approves → system replays the original request internally; on success, status becomes APPROVED and the original operation takes effect.
5. Admin rejects → status becomes REJECTED; the original operation is not executed.

## Operational Notes

- Ensure `baseUrl` configured for `approveAndExecuteRequest` points to the current app host so the replay succeeds.
- Internal replay is gated by header `x-internal-replay: true` to avoid re-capturing.
- All JSON-like fields stored as strings are parsed with a safe helper before returning to clients.

## Related Files

- Router mount: `src/routes/index.ts`
- Admin router: `src/modules/admin/routes.ts`
- Controller: `src/modules/admin/controllers/admin.controller.ts`
- Admin service: `src/modules/admin/services/admin.service.ts`
- Pending service: `src/modules/admin/services/pending.service.ts`
- Pending middleware: `src/core/middleware/pending.middleware.ts`
- Query layer: `src/modules/admin/queries`
