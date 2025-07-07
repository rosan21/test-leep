# 📁 Project Structure

```md
.dockerignore              # Docker ignore rules  
.env                       # Environment variables  
.env.example               # Example environment variables  
.eslintignore              # ESLint ignore rules  
.gitignore                 # Git ignore rules  
.prettierignore            # Prettier ignore rules  
.prettierrc.json           # Prettier configuration  
app.log                    # Application log file  
docker-compose.yml         # Docker Compose configuration  
Dockerfile                 # Docker build instructions  
eslint.config.js           # ESLint configuration  
global.d.ts                # Global TypeScript type definitions  
package.json               # NPM package configuration  
README.md                  # Project overview  
tsconfig.json              # TypeScript configuration  

docs/                      # Project documentation  
├── README.md  
├── api/  
│   └── queries/  
├── deployment/  
│   └── README.md  
└── development/  
    ├── project-structure.md  
    └── README.md  

src/                       # Source code (Main application logic)  
├── app.ts                 # Application entry point  
├── server.ts              # Server startup script  
├── assets/                # Static assets  
│   ├── images/            # Image files  
│   ├── styles/            # CSS/SCSS files  
│   ├── scripts/           # JavaScript files  
│   └── templates/         # Template files  
├── config/                # Configuration files  
│   ├── app.config.ts      # Application configuration  
│   ├── aws.config.ts      # AWS configuration  
│   ├── database.config.ts # Database configuration  
│   ├── index.ts           # Main configuration index  
│   └── logger.config.ts   # Logger configuration  
├── core/                  # Core modules (e.g., database, utilities)  
│   ├── database/          # Database connection and models  
│   │   ├── connection.ts  # Database connection setup  
│   │   ├── pool.ts        # Database connection pool  
│   │   └── query.ts       # Database query utilities  
│   ├── logger/            # Logging utilities  
│   │   ├── transports/    # Logging transports  
│   │   │   ├── console.transport.ts     # Console transport for logging  
│   │   │   ├── cloudwatch.transport.ts  # CloudWatch transport for logging  
│   │   │   └── file.transport.ts        # File transport for logging  
│   │   └── logger.service.ts            # Logger service  
│   ├── middleware/       # Middleware functions  
│   │   ├── error.middleware.ts         # Error handling middleware  
│   │   ├── index.ts                  # Main middleware index  
│   │   ├── not-found.middleware.ts    # 404 Not Found middleware  
│   │   ├── rate-limiter.middleware.ts # Rate limiting middleware  
│   │   ├── request-logger.middleware.ts # Request logging middleware  
│   │   └── validation.middleware.ts   # Validation middleware  
│   └── swagger/          # Swagger API documentation  
│       ├── config.ts     # Swagger configuration  
│       ├── decorators.ts # Swagger decorators  
│       ├── generator.ts  
│       ├── helpers.ts  
│       └── types.ts  
├── modules/               # Feature modules  
│   ├── accumulate/  
│   ├── ninebox/  
│   └── reports/  
├── routes/                # API route definitions  
│   ├── handlers.ts        # Home route handlers  
│   └── index.ts           # Main route index  
├── shared/                # Shared utilities and types  
│   ├── errors/            # Custom error classes  
│   │   ├── database.error.ts   # Database error class  
│   │   └── validation.error.ts # Validation error class  
│   ├── services/          # Shared services  
│   ├── types/             # Shared TypeScript types  
│   └── utils/             # Utility functions  
└── ...                    # Other source files  

tests/                     # Test suite  
├── README.md  
├── setup.ts              # Test setup  
├── fixtures/             # Test fixtures  
├── helpers/              # Test helpers  
├── integration/          # Integration tests  
└── unit/                 # Unit tests  
```