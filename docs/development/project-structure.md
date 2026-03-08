# Project Structure

```md
docs/
├── README.md
├── api/
├── architecture/
├── core/
├── deployment/
├── development/
├── getting-started/
└── modules/

src/
├── app.ts
├── server.ts
├── config/
├── core/
│   ├── cache/
│   ├── database/
│   ├── logger/
│   ├── middleware/
│   ├── queue/
│   └── swagger/
├── modules/
│   ├── accumulate/
│   ├── admin/
│   ├── grades/
│   ├── jobs/
│   ├── ninebox/
│   └── report/
├── routes/
└── shared/

tests/
├── integration/
└── unit/
```

## Notes

- Queue runtime flow is implemented under `src/core/queue/`.
- Queue request entrypoint for report APIs is `src/shared/services/report-queue.service.ts`.
- Job status API is served by `src/modules/jobs/controllers/jobs.controller.ts`.
