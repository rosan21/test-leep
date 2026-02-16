import { AssessmentService } from "@/modules/accumulate/services/assessment.service";
import { runQuery } from "@/core/database/query";

// Mock the runQuery function
jest.mock("@/core/database/query", () => ({
  runQuery: jest.fn(),
}));

describe("AssessmentService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("validateFilters", () => {
    it("should return true for valid filters with school_id as number string", () => {
      const filters = {
        school_id: "123",
        grade: "10",
        section: "A",
      };

      expect(AssessmentService.validateFilters(filters)).toBe(true);
    });

    it("should return true for null filters", () => {
      const filters = {
        school_id: null,
        grade: null,
        section: null,
      };

      expect(AssessmentService.validateFilters(filters)).toBe(true);
    });

    it("should return false for invalid school_id (non-numeric)", () => {
      const filters = {
        school_id: "abc",
        grade: null,
        section: null,
      };

      expect(AssessmentService.validateFilters(filters)).toBe(false);
    });

    it("should return true for empty school_id", () => {
      const filters = {
        school_id: "",
        grade: null,
        section: null,
      };

      // Empty string is falsy, so it's treated as not provided
      expect(AssessmentService.validateFilters(filters)).toBe(true);
    });
  });

  describe("getAssessments", () => {
    it("should call runQuery with correct parameters", async () => {
      const mockData = [{ id: 1, name: "Test Assessment" }];
      (runQuery as jest.Mock).mockResolvedValue(mockData);

      const filters = {
        school_id: "123",
        grade: "10",
        section: "A",
      };

      const result = await AssessmentService.getAssessments(filters);

      expect(runQuery).toHaveBeenCalledTimes(1);
      expect(runQuery).toHaveBeenCalledWith(expect.any(String), [
        "123",
        "123",
        "10",
        "10",
        "A",
        "A",
      ]);
      expect(result).toEqual(mockData);
    });

    it("should handle null filter values", async () => {
      const mockData: any[] = [];
      (runQuery as jest.Mock).mockResolvedValue(mockData);

      const filters = {
        school_id: null,
        grade: null,
        section: null,
      };

      const result = await AssessmentService.getAssessments(filters);

      expect(runQuery).toHaveBeenCalledWith(expect.any(String), [
        null,
        null,
        null,
        null,
        null,
        null,
      ]);
      expect(result).toEqual([]);
    });

    it("should throw error when query fails", async () => {
      (runQuery as jest.Mock).mockRejectedValue(new Error("Database error"));

      const filters = {
        school_id: "123",
        grade: null,
        section: null,
      };

      await expect(AssessmentService.getAssessments(filters)).rejects.toThrow(
        "Failed to fetch assessments: Database error",
      );
    });
  });

  describe("getAssessmentsWithMetadata", () => {
    it("should return data with total count", async () => {
      const mockData = [
        { id: 1, name: "Assessment 1" },
        { id: 2, name: "Assessment 2" },
      ];
      (runQuery as jest.Mock).mockResolvedValue(mockData);

      const filters = {
        school_id: "123",
        grade: null,
        section: null,
      };

      const result = await AssessmentService.getAssessmentsWithMetadata(filters);

      expect(result.data).toEqual(mockData);
      expect(result.total).toBe(2);
    });

    it("should return empty data with zero total", async () => {
      (runQuery as jest.Mock).mockResolvedValue([]);

      const filters = {
        school_id: null,
        grade: null,
        section: null,
      };

      const result = await AssessmentService.getAssessmentsWithMetadata(filters);

      expect(result.data).toEqual([]);
      expect(result.total).toBe(0);
    });
  });
});
