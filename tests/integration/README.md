# Integration Test Map

This folder contains production-oriented integration tests grouped by risk area.

## Suites

- `health.integration.test.ts`
  - Covers service liveness and readiness behavior.
  - Verifies readiness degradation when RabbitMQ is unavailable.

- `metrics.integration.test.ts`
  - Covers runtime observability endpoints.
  - Verifies auth boundaries (`401` unauthenticated, `403` non-admin).
  - Verifies admin success path for JSON and Prometheus metrics outputs.

- `jobs.integration.test.ts`
  - Covers teacher/admin job status APIs.
  - Verifies list/detail happy paths.
  - Injects DB/list failures to validate `500` behavior.

- `report-queue.integration.test.ts`
  - Covers retry and queue-triggered report paths.
  - Verifies retry exhaustion guards (`400`).
  - Injects publish failures for admin retry and report queueing (`500`).

## Shared Helpers

- `helpers/test-utils.ts`
  - Starts/stops in-memory HTTP server for app-level integration tests.
  - Creates valid JWTs for role-based route tests.

## Commands

- Run integration suite:

```bash
npm run test:integration
```

- Run all tests:

```bash
npm test
```

## QA Scope Notes

- These tests validate API behavior contracts and failure handling.
- External infrastructure (actual RabbitMQ/MySQL/Redis instances) is mocked or injected in test paths.
- For full environment QA, pair these tests with staging smoke tests against real services.
