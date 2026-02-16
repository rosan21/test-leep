import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";

describe("ApiResponseBuilder", () => {
  describe("success", () => {
    it("should create a successful response with data", () => {
      const data = { id: 1, name: "Test" };
      const response = ApiResponseBuilder.success("Success message", data);

      expect(response.success).toBe(true);
      expect(response.message).toBe("Success message");
      expect(response.data).toEqual(data);
      expect(response.meta?.timestamp).toBeDefined();
    });

    it("should include custom meta data", () => {
      const data = { id: 1 };
      const meta = { processingTime: 100 };
      const response = ApiResponseBuilder.success("Success", data, meta);

      expect(response.meta?.processingTime).toBe(100);
      expect(response.meta?.timestamp).toBeDefined();
    });

    it("should handle empty data", () => {
      const response = ApiResponseBuilder.success("Success", null);

      expect(response.success).toBe(true);
      expect(response.data).toBeNull();
    });

    it("should handle array data", () => {
      const data = [{ id: 1 }, { id: 2 }];
      const response = ApiResponseBuilder.success("Success", data);

      expect(response.data).toHaveLength(2);
      expect(response.data).toEqual(data);
    });
  });

  describe("error", () => {
    it("should create an error response with message", () => {
      const response = ApiResponseBuilder.error("Error occurred");

      expect(response.success).toBe(false);
      expect(response.message).toBe("Error occurred");
      expect(response.error?.timestamp).toBeDefined();
    });

    it("should include error details when provided", () => {
      const errorDetails = {
        code: "ERR_001",
        details: "Detailed error message",
        requestId: "req-123",
      };
      const response = ApiResponseBuilder.error("Error", errorDetails);

      expect(response.error?.code).toBe("ERR_001");
      expect(response.error?.details).toBe("Detailed error message");
      expect(response.error?.requestId).toBe("req-123");
    });

    it("should include numeric error code", () => {
      const response = ApiResponseBuilder.error("Error", { code: 500 });

      expect(response.error?.code).toBe(500);
    });

    it("should always include meta timestamp", () => {
      const response = ApiResponseBuilder.error("Error");

      expect(response.meta?.timestamp).toBeDefined();
    });
  });
});
