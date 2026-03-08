/**
 * Jest Test Setup
 *
 * This file runs before each test file and sets up the test environment.
 */

// Set test environment variables
process.env.NODE_ENV = "test";
process.env.DATABASE_HOST = "localhost";
process.env.DATABASE_USERNAME = "test";
process.env.DATABASE_NAME = "test_db";
process.env.DATABASE_PASSWORD = "test";
process.env.JWT_ALGORITHM = "HS256";
process.env.JWT_PUBLIC_KEY = "test-jwt-secret";
process.env.JWT_PRIVATE_KEY = "test-private-key";
process.env.REDIS_HOST = "localhost";
process.env.REDIS_PORT = "6379";

// Mock the logger to prevent console output during tests
jest.mock("@/core/logger/logger.service", () => ({
  logger: {
    info: jest.fn(),
    error: jest.fn(),
    warn: jest.fn(),
    debug: jest.fn(),
  },
}));

// Mock Redis connection
jest.mock("@/core/cache/redis.connection", () => ({
  redisConnection: {
    connect: jest.fn().mockResolvedValue(undefined),
    disconnect: jest.fn().mockResolvedValue(undefined),
    isClientConnected: jest.fn().mockReturnValue(false),
    getClient: jest.fn().mockReturnValue(null),
  },
}));

// Mock database pool
jest.mock("@/core/database/pool", () => ({
  pool: {
    getConnection: jest.fn().mockResolvedValue({
      query: jest.fn().mockResolvedValue([[]]),
      release: jest.fn(),
      beginTransaction: jest.fn().mockResolvedValue(undefined),
      commit: jest.fn().mockResolvedValue(undefined),
      rollback: jest.fn().mockResolvedValue(undefined),
      threadId: 1,
    }),
    end: jest.fn().mockResolvedValue(undefined),
  },
}));

// Global test utilities
global.console = {
  ...console,
  // Suppress console.log during tests (uncomment if needed)
  // log: jest.fn(),
  // Suppress console.warn during tests (uncomment if needed)
  // warn: jest.fn(),
};

// Clean up after each test
afterEach(() => {
  jest.clearAllMocks();
});

// Clean up after all tests
afterAll(() => {
  jest.restoreAllMocks();
});
