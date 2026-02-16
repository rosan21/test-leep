# Database Layer

## Overview

The database layer provides MySQL connectivity with connection pooling, transaction support, and error handling.

## Location

```
src/core/database/
├── connection.ts      # Connection management
├── pool.ts            # Connection pool
├── query.ts           # Query execution
└── transaction.ts     # Transaction support
```

## Configuration

### Environment Variables

```env
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USERNAME=root
DATABASE_PASSWORD=your_password
DATABASE_NAME=leep_report
DB_POOL_SIZE=50
DB_ACQUIRE_TIMEOUT=60000
DB_CONNECT_TIMEOUT=60000
DB_QUEUE_LIMIT=50
```

### Pool Settings

```typescript
const poolConfig = {
  host: process.env.DATABASE_HOST,
  port: parseInt(process.env.DATABASE_PORT || '3306'),
  user: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  connectionLimit: parseInt(process.env.DB_POOL_SIZE || '50'),
  acquireTimeout: parseInt(process.env.DB_ACQUIRE_TIMEOUT || '60000'),
  connectTimeout: parseInt(process.env.DB_CONNECT_TIMEOUT || '60000'),
  queueLimit: parseInt(process.env.DB_QUEUE_LIMIT || '50'),
  waitForConnections: true,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
};
```

## Connection Management

### Connect to Database

```typescript
import { connectDB } from '@/core/database/connection';

// Test connection on startup
await connectDB();
// Logs: "Database connection established successfully"
```

### Get Connection from Pool

```typescript
import { getConnection } from '@/core/database/connection';

const connection = await getConnection();
try {
  // Use connection
} finally {
  connection.release();
}
```

### Close Pool

```typescript
import { closePool } from '@/core/database/connection';

// Graceful shutdown
await closePool();
```

## Query Execution

### Basic Query

```typescript
import { runQuery } from '@/core/database/query';

// Simple query
const users = await runQuery('SELECT * FROM users WHERE school_id = ?', [1]);

// With context for logging
const results = await runQuery(
  'SELECT * FROM students WHERE grade = ?',
  [9],
  { requestId: 'req-123', userId: 'user-456' }
);
```

### Parameterized Queries

```typescript
// Insert
await runQuery(
  'INSERT INTO reports (school_id, grade, file_url) VALUES (?, ?, ?)',
  [1, '9', 'https://s3.../report.pdf']
);

// Update
await runQuery(
  'UPDATE reports SET status = ? WHERE id = ?',
  ['completed', 123]
);

// Delete
await runQuery(
  'DELETE FROM pending_requests WHERE id = ?',
  ['uuid-123']
);
```

## Transactions

### Using withTransaction

```typescript
import { withTransaction } from '@/core/database/transaction';

const result = await withTransaction(async (connection) => {
  // All queries use the same connection
  await runQuery('INSERT INTO logs ...', [...], { connection });
  await runQuery('UPDATE counters ...', [...], { connection });

  // Return value from transaction
  return { success: true };
});
// Auto-commits on success, auto-rollbacks on error
```

### Manual Transaction

```typescript
import { getConnection } from '@/core/database/connection';
import { runQuery } from '@/core/database/query';

const connection = await getConnection();
try {
  await connection.beginTransaction();

  await runQuery('INSERT INTO ...', [...], { connection });
  await runQuery('UPDATE ...', [...], { connection });

  await connection.commit();
} catch (error) {
  await connection.rollback();
  throw error;
} finally {
  connection.release();
}
```

## Error Handling

### Database Errors

```typescript
import {
  createConnectionError,
  createQueryError,
  createTimeoutError
} from '@/shared/errors/database.error';

try {
  await runQuery(sql, params);
} catch (error) {
  if (error.code === 'ECONNREFUSED') {
    throw createConnectionError('Database connection refused');
  }
  if (error.code === 'ER_LOCK_WAIT_TIMEOUT') {
    throw createTimeoutError('Query timed out');
  }
  throw createQueryError(error.message);
}
```

### Error Types

| Error Code | Description |
|------------|-------------|
| `ECONNREFUSED` | Database server unavailable |
| `ER_ACCESS_DENIED` | Invalid credentials |
| `ER_DUP_ENTRY` | Duplicate key violation |
| `ER_LOCK_WAIT_TIMEOUT` | Lock timeout |
| `ER_NO_SUCH_TABLE` | Table doesn't exist |

## Best Practices

### 1. Always Use Parameterized Queries

```typescript
// Good
await runQuery('SELECT * FROM users WHERE id = ?', [userId]);

// Bad - SQL Injection risk!
await runQuery(`SELECT * FROM users WHERE id = ${userId}`);
```

### 2. Release Connections

```typescript
const connection = await getConnection();
try {
  // Use connection
} finally {
  connection.release(); // Always release!
}
```

### 3. Use Transactions for Multiple Operations

```typescript
// Good - atomic operation
await withTransaction(async (conn) => {
  await runQuery('INSERT ...', [], { connection: conn });
  await runQuery('UPDATE ...', [], { connection: conn });
});

// Bad - non-atomic
await runQuery('INSERT ...');
await runQuery('UPDATE ...'); // If this fails, INSERT is not rolled back
```

### 4. Handle Errors Appropriately

```typescript
try {
  await runQuery(sql, params);
} catch (error) {
  logger.error('Query failed', { error, sql, params: maskParams(params) });
  throw new DatabaseError('Operation failed');
}
```

## Monitoring

### Connection Pool Status

```typescript
import { getPool } from '@/core/database/pool';

const pool = getPool();
const status = {
  totalConnections: pool.pool._allConnections.length,
  freeConnections: pool.pool._freeConnections.length,
  pendingRequests: pool.pool._connectionQueue.length
};
```

### Query Logging

All queries are logged with:
- Query text (truncated)
- Execution time
- Connection ID
- Request context (if provided)
