# LEEP Report Stats - Documentation

## Overview

LEEP Report Stats is a comprehensive Node.js application designed to automate data reporting processes for educational institutions. This system provides analytics, dashboard statistics, and automated report generation capabilities.

## Documentation Index

### Getting Started

- [Quick Start Guide](./getting-started/quick-start.md)
- [Installation](./getting-started/installation.md)
- [Configuration](./getting-started/configuration.md)

### Architecture

- [System Architecture](./architecture/system-architecture.md)
- [Project Structure](./architecture/project-structure.md)
- [Request Flow](./architecture/request-flow.md)

### API Reference

- [API Overview](./api/overview.md)
- [Authentication](./api/authentication.md)
- [Endpoints Reference](./api/endpoints.md)

### Modules

- [Accumulate Module](./modules/accumulate.md)
- [Report Module](./modules/report.md)
- [Ninebox Module](./modules/ninebox.md)
- [Grades Module](./modules/grades.md)
- [Admin Module](./modules/admin.md)

### Core Services

- [Database](./core/database.md)
- [Caching (Redis)](./core/caching.md)
- [RabbitMQ Queueing](./core/rabbitmq-queueing.md)
- [Logging](./core/logging.md)
- [PDF Generation](./core/pdf-generation.md)
- [AWS S3 Integration](./core/aws-s3.md)

### Development

- [Development Guide](./development/guide.md)
- [Development README](./development/README.md)
- [Report Flow](./development/report-flow.md)

### Deployment

- [Deployment Guide](./deployment/guide.md)
- [Docker Setup](./deployment/docker.md)
- [Deployment README](./deployment/README.md)

## Tech Stack

| Component | Technology |
| --- | --- |
| Runtime | Node.js |
| Language | TypeScript |
| Framework | Express.js |
| Database | MySQL |
| Cache | Redis |
| PDF Generation | Puppeteer |
| File Storage | AWS S3 |
| Logging | Winston |
| Authentication | JWT |

## Quick Links

- **API Documentation (Swagger):** `http://localhost:9004/api/docs`
- **Health Check:** `GET /api/health`
- **Main Repository:** [GitLab](https://gitlab.com/leep-report1/leep-report-stats)
