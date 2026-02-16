# Development Guide

## Getting Started

### Prerequisites

- Node.js v16+
- npm v8+
- MySQL 8.0+
- Redis 7.0+
- Git

### Setup

```bash
# Clone repository
git clone https://gitlab.com/leep-report1/leep-report-stats.git
cd leep-report-stats

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your configuration

# Start Redis
npm run services:up

# Start development server
npm run dev
```

## Development Workflow

### Branch Strategy

```md
main          # Production-ready code
├── develop   # Integration branch
│   ├── feature/xxx  # New features
│   ├── fix/xxx      # Bug fixes
│   └── chore/xxx    # Maintenance
```

### Commit Convention

```md
[PREFIX]- Description

Prefixes:
- [FE]   - Frontend changes
- [BE]   - Backend changes
- [FIX]  - Bug fixes
- [FEAT] - New features
- [DOCS] - Documentation
- [TEST] - Tests
- [CHORE]- Maintenance
```

Example:

```md
[FE]- Add dashboard statistics component
[FIX]- Resolve database connection timeout
[FEAT]- Implement nine-box report generation
```

## Code Structure

### Adding a New Module

1. Create module directory:

```md
src/modules/new-module/
├── controllers/
├── services/
├── queries/
├── types/
└── routes.ts
```

1. Create controller:

```typescript
// controllers/new.controller.ts
export class NewController {
  static async handler(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await NewService.getData();
      res.json(ApiResponseBuilder.success('Success', data));
    } catch (error) {
      next(error);
    }
  }
}
```

1. Create service:

```typescript
// services/new.service.ts
export class NewService {
  static async getData() {
    const results = await runQuery(query, params);
    return results;
  }
}
```

1. Create routes:

```typescript
// routes.ts
import { Router } from 'express';
import { NewController } from './controllers/new.controller';

const router = Router();
router.get('/', NewController.handler);

export default router;
```

1. Register in main router:

```typescript
// src/routes/index.ts
import newRoutes from '@/modules/new-module/routes';
router.use('/new', newRoutes);
```

### Adding a New Endpoint

1. Create controller method with Swagger decorator:

```typescript
@Swagger({
  path: '/api/module/endpoint',
  method: 'get',
  summary: 'Endpoint summary',
  tags: ['Module'],
  requiresAuth: true
})
static async endpoint(req: Request, res: Response, next: NextFunction) {
  // Implementation
}
```

1. Add route:

```typescript
router.get('/endpoint', controller.endpoint);
```

## Testing

### Run Tests

```bash
# All tests
npm test

# Watch mode
npm run test:watch
```

### Test Structure

```md
tests/
├── unit/
│   ├── services/
│   └── utils/
├── integration/
│   └── api/
├── fixtures/
└── helpers/
```

### Writing Tests

```typescript
// tests/unit/services/example.test.ts
describe('ExampleService', () => {
  describe('getData', () => {
    it('should return data for valid input', async () => {
      const result = await ExampleService.getData(1);
      expect(result).toBeDefined();
      expect(result.id).toBe(1);
    });

    it('should throw error for invalid input', async () => {
      await expect(ExampleService.getData(-1))
        .rejects.toThrow('Invalid input');
    });
  });
});
```

## Code Quality

### Linting

```bash
# Check for issues
npm run eslint

# Auto-fix issues
npm run eslint-fix
```

### Formatting

```bash
# Format all files
npm run prettier
```

### Pre-commit Hooks

Husky automatically runs:

- Prettier formatting on staged files
- ESLint checks

## Database Operations

### Creating Queries

```typescript
// queries/example.query.ts
export const getExampleQuery = `
  SELECT id, name, created_at
  FROM examples
  WHERE school_id = ?
  ORDER BY created_at DESC
`;

export const insertExampleQuery = `
  INSERT INTO examples (name, school_id)
  VALUES (?, ?)
`;
```

### Running Queries

```typescript
import { runQuery } from '@/core/database/query';

// Select
const results = await runQuery(getExampleQuery, [schoolId]);

// Insert
const result = await runQuery(insertExampleQuery, [name, schoolId]);
const insertId = result.insertId;
```

### Transactions

```typescript
import { withTransaction } from '@/core/database/transaction';

await withTransaction(async (connection) => {
  await runQuery(query1, params1, { connection });
  await runQuery(query2, params2, { connection });
});
```

## Debugging

### Enable Debug Logging

```env
LOG_CONSOLE_LEVEL=debug
REDIS_DEBUG=true
```

### VS Code Launch Configuration

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug Server",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["run", "dev"],
      "console": "integratedTerminal"
    }
  ]
}
```

## Common Tasks

### Add New Report Type

1. Create chapter directory in appropriate grade
2. Create controller, service, queries
3. Create HTML template and styles
4. Add route
5. Test PDF generation

### Add Database Migration

1. Create migration file in `src/core/database/migrations/`
2. Run migration manually or add to startup

### Update Dependencies

```bash
# Check outdated packages
npm outdated

# Update package
npm update package-name

# Update all
npm update
```

## Troubleshooting

### Port in Use

```bash
# Find process
lsof -i :3000

# Kill process
kill -9 <PID>
```

### Database Connection Issues

1. Check MySQL is running
2. Verify credentials in `.env`
3. Check database exists

### Redis Connection Issues

1. Check Redis is running
2. Verify password in `.env`
3. Test: `redis-cli ping`

### TypeScript Errors

```bash
# Clean and rebuild
rm -rf dist
npm run build
```
