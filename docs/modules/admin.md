# Admin Module

## Overview

The Admin module provides operational controls for administrators, including failed-job review and manual retries for queue-based report generation.

## Active Endpoints

### Failed Jobs

```http
GET /api/admin/jobs/failed
```

Returns failed report or nine-box jobs from `report_jobs`.

### Retry Failed Job

```http
POST /api/admin/jobs/:jobId/retry
```

Re-queues a failed job if it has not exceeded retry limits.

Report and nine-box generation is fully queue-based. Admin operations are limited to failed-job visibility and retry.
