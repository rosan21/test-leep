# Project Structure

## Directory Overview

```md
leep-report-stats/
├── src/                          # Source code
│   ├── app.ts                    # Express application setup
│   ├── server.ts                 # Server entry point
│   ├── config/                   # Configuration modules
│   ├── core/                     # Core infrastructure
│   ├── modules/                  # Feature modules
│   ├── routes/                   # API routes
│   ├── shared/                   # Shared utilities
│   └── assets/                   # Templates and styles
├── docs/                         # Documentation
├── tests/                        # Test files
├── dist/                         # Compiled JavaScript (generated)
├── node_modules/                 # Dependencies (generated)
├── .env                          # Environment variables
├── .env.example                  # Environment template
├── package.json                  # Project configuration
├── tsconfig.json                 # TypeScript configuration
├── docker-compose.yml            # Docker services (Redis)
├── docker-compose.prod.yml       # Production Docker setup
└── Dockerfile                    # Application container
```

## Source Code Structure

### Configuration (`src/config/`)

```md
config/
├── index.ts                      # Configuration aggregator
├── app.config.ts                 # Application settings
├── aws.config.ts                 # AWS configuration
├── database.config.ts            # MySQL configuration
├── logger.config.ts              # Logging configuration
└── redis.config.ts               # Redis configuration
```

### Core Infrastructure (`src/core/`)

```md
core/
├── cache/                        # Redis caching
│   ├── cache.service.ts          # Cache operations
│   └── redis.connection.ts       # Redis client singleton
├── database/                     # MySQL database
│   ├── connection.ts             # Connection management
│   ├── pool.ts                   # Connection pool
│   ├── query.ts                  # Query execution
│   └── transaction.ts            # Transaction support
├── logger/                       # Winston logging
│   ├── logger.service.ts         # Logger singleton
│   └── transports/               # Log transports
│       ├── console.transport.ts
│       ├── file.transport.ts
│       └── cloudwatch.transport.ts
├── middleware/                   # Express middleware
│   ├── index.ts                  # Middleware exports
│   ├── jwt.middleware.ts         # JWT authentication
│   ├── error.middleware.ts       # Error handling
│   ├── not-found.middleware.ts   # 404 handler
│   ├── rate-limiter.middleware.ts# Rate limiting
│   ├── cache.middleware.ts       # Response caching
│   ├── pending.middleware.ts     # Request approval
│   ├── request-logger.middleware.ts
│   └── validation.middleware.ts
└── swagger/                      # API documentation
    ├── config.ts                 # Swagger configuration
    ├── decorators.ts             # @Swagger decorator
    ├── generator.ts              # Doc generation
    ├── helpers.ts                # Utility functions
    └── types.ts                  # Type definitions
```

### Feature Modules (`src/modules/`)

```md
modules/
├── accumulate/                   # Statistics module
│   ├── controllers/
│   │   ├── assessment.controller.ts
│   │   ├── dashboard.controller.ts
│   │   ├── login.controller.ts
│   │   ├── posts.controller.ts
│   │   └── survey.controller.ts
│   ├── services/
│   │   ├── assessment.service.ts
│   │   ├── dashboard.service.ts
│   │   ├── login.service.ts
│   │   ├── posts.service.ts
│   │   └── survey.service.ts
│   ├── queries/
│   ├── types/
│   └── routes.ts
├── report/                       # Report generation
│   ├── grade6/
│   │   ├── chapter-1/
│   │   ├── chapter-2/
│   │   ├── chapter-3/
│   │   └── chapter-4/
│   ├── grade9/
│   │   ├── chapter-1/
│   │   ├── chapter-2/
│   │   ├── chapter-3/
│   │   ├── chapter-4/
│   │   └── chapter-5/
│   ├── grade10/
│   │   ├── chapter-1/
│   │   ├── chapter-2/
│   │   ├── chapter-3/
│   │   └── chapter-4/
│   └── routes.ts
├── ninebox/                      # Nine-box analysis
│   ├── grade9/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── queries/
│   │   └── generators/
│   ├── types/
│   ├── utils/
│   └── routes.ts
├── grades/                       # Grade management
│   ├── controllers/
│   ├── services/
│   └── routes.ts
└── admin/                        # Admin module
    ├── controllers/
    ├── services/
    └── routes.ts
```

### Shared Code (`src/shared/`)

```md
shared/
├── errors/                       # Error classes
│   ├── database.error.ts
│   └── validation.error.ts
├── queries/                      # Shared SQL queries
│   └── report-generation.query.ts
├── services/                     # Shared services
│   ├── pdf-generator.service.ts
│   ├── aws-s3.service.ts
│   ├── cache.service.ts
│   └── error-handle.service.ts
├── types/                        # Global types
│   └── index.ts
└── utils/                        # Utility functions
    ├── response-builder.util.ts
    ├── date.util.ts
    ├── validation.util.ts
    ├── get_school_name.util.ts
    ├── get_section_name.util.ts
    └── render-school-info.util.ts
```

### Assets (`src/assets/`)

```md
assets/
├── templates/                    # HTML templates
│   ├── grade6/
│   ├── grade9/
│   ├── grade10/
│   └── ninebox/
├── styles/                       # CSS styles
│   ├── grade6/
│   ├── grade9/
│   ├── grade10/
│   └── ninebox/
└── images/                       # Static images
```

### Routes (`src/routes/`)

```md
routes/
├── index.ts                      # Main router
└── handlers.ts                   # Home route handlers
```

## File Naming Conventions

| Pattern | Usage | Example |
| --- | --- | --- |
| `*.controller.ts` | HTTP handlers | `assessment.controller.ts` |
| `*.service.ts` | Business logic | `pdf-generator.service.ts` |
| `*.query.ts` | SQL queries | `ninebox.query.ts` |
| `*.middleware.ts` | Middleware | `jwt.middleware.ts` |
| `*.types.ts` | Type definitions | `ninebox-response.types.ts` |
| `*.util.ts` | Utilities | `response-builder.util.ts` |
| `*.config.ts` | Configuration | `database.config.ts` |
| `*.template.ts` | HTML templates | `ninebox.template.ts` |
| `*.style.ts` | CSS styles | `ninebox.style.ts` |

## Module Structure Pattern

Each feature module follows this structure:

```md
module-name/
├── controllers/                  # HTTP request handlers
│   └── feature.controller.ts
├── services/                     # Business logic
│   └── feature.service.ts
├── queries/                      # Database queries
│   └── feature.query.ts
├── types/                        # TypeScript types
│   └── feature.types.ts
├── utils/                        # Module utilities
│   └── feature.util.ts
└── routes.ts                     # Route definitions
```
