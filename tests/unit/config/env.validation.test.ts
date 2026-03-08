import { validateEnv } from "@/config/env.validation";

describe("Environment Validation", () => {
  const originalEnv = process.env;
  const unsetEnv = (key: string) => {
    const env = process.env as Record<string, string | undefined>;
    delete env[key];
  };

  beforeEach(() => {
    // Reset environment variables before each test
    jest.resetModules();
    process.env = { ...originalEnv };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  describe("validateEnv", () => {
    it("should pass validation when all required variables are set", () => {
      process.env.DATABASE_HOST = "localhost";
      process.env.DATABASE_USERNAME = "user";
      process.env.DATABASE_NAME = "testdb";
      process.env.JWT_PUBLIC_KEY = "public-key";

      const result = validateEnv();

      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it("should fail validation when DATABASE_HOST is missing", () => {
      unsetEnv("DATABASE_HOST");
      process.env.DATABASE_USERNAME = "user";
      process.env.DATABASE_NAME = "testdb";
      process.env.JWT_PUBLIC_KEY = "public-key";

      const result = validateEnv();

      expect(result.isValid).toBe(false);
      expect(result.errors.some((e) => e.includes("DATABASE_HOST"))).toBe(true);
    });

    it("should fail validation when DATABASE_USERNAME is missing", () => {
      process.env.DATABASE_HOST = "localhost";
      unsetEnv("DATABASE_USERNAME");
      process.env.DATABASE_NAME = "testdb";
      process.env.JWT_PUBLIC_KEY = "public-key";

      const result = validateEnv();

      expect(result.isValid).toBe(false);
      expect(result.errors.some((e) => e.includes("DATABASE_USERNAME"))).toBe(true);
    });

    it("should fail validation when DATABASE_NAME is missing", () => {
      process.env.DATABASE_HOST = "localhost";
      process.env.DATABASE_USERNAME = "user";
      unsetEnv("DATABASE_NAME");
      process.env.JWT_PUBLIC_KEY = "public-key";

      const result = validateEnv();

      expect(result.isValid).toBe(false);
      expect(result.errors.some((e) => e.includes("DATABASE_NAME"))).toBe(true);
    });

    it("should fail validation when no JWT key is provided", () => {
      process.env.DATABASE_HOST = "localhost";
      process.env.DATABASE_USERNAME = "user";
      process.env.DATABASE_NAME = "testdb";
      unsetEnv("JWT_PUBLIC_KEY");
      unsetEnv("JWT_PRIVATE_KEY");

      const result = validateEnv();

      expect(result.isValid).toBe(false);
      expect(result.errors.some((e) => e.includes("JWT"))).toBe(true);
    });

    it("should fail validation with only JWT_PRIVATE_KEY", () => {
      process.env.DATABASE_HOST = "localhost";
      process.env.DATABASE_USERNAME = "user";
      process.env.DATABASE_NAME = "testdb";
      unsetEnv("JWT_PUBLIC_KEY");
      process.env.JWT_PRIVATE_KEY = "private-key";

      const result = validateEnv();

      expect(result.isValid).toBe(false);
      expect(result.errors.some((e) => e.includes("JWT_PUBLIC_KEY"))).toBe(true);
    });

    it("should include warnings for recommended but missing variables", () => {
      process.env.DATABASE_HOST = "localhost";
      process.env.DATABASE_USERNAME = "user";
      process.env.DATABASE_NAME = "testdb";
      process.env.JWT_PUBLIC_KEY = "public-key";
      unsetEnv("REDIS_HOST");
      unsetEnv("AWS_BUCKET_NAME");

      const result = validateEnv();

      expect(result.isValid).toBe(true);
      expect(result.warnings.length).toBeGreaterThan(0);
    });

    it("should collect multiple errors when multiple required vars are missing", () => {
      unsetEnv("DATABASE_HOST");
      unsetEnv("DATABASE_USERNAME");
      unsetEnv("DATABASE_NAME");
      unsetEnv("JWT_PUBLIC_KEY");
      unsetEnv("JWT_PRIVATE_KEY");

      const result = validateEnv();

      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(1);
    });
  });
});
