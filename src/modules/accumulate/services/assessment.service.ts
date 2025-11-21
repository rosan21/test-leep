// ============================================================================
// TYPES IMPORTS
// ============================================================================
import {
  IAssessmentFilterParams,
  IAssessment,
  IAssessmentServiceResponse,
} from "@/modules/accumulate/types";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import { assessment } from "@/modules/accumulate/queries";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { runQuery } from "@/core/database/query";

/**
 * Service class for handling assessment-related business logic
 */
export class AssessmentService {
  /**
   * Retrieves assessments based on provided filters
   *
   * @param filters - Filter parameters for assessment query
   * @returns {Promise<IAssessment[]>} - Promise resolving to assessment data
   * @throws {Error} - Throws error if database query fails
   */
  static async getAssessments(filters: IAssessmentFilterParams): Promise<IAssessment[]> {
    try {
      // Prepare parameters array for the query
      // Note: Duplicating parameters as per original logic
      const params = [
        filters.school_id,
        filters.school_id, // For school filter
        filters.grade,
        filters.grade, // For grades filter
        filters.section,
        filters.section, // For section filter
      ];

      // Execute the query with the parameters
      const assessmentData = await runQuery(assessment(), params);

      return assessmentData as IAssessment[];
    } catch (error) {
      throw new Error(
        `Failed to fetch assessments: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  }

  /**
   * Retrieves assessments with additional metadata
   *
   * @param filters - Filter parameters for assessment query
   * @returns {Promise<IAssessmentServiceResponse>} - Promise resolving to assessment data with metadata
   */
  static async getAssessmentsWithMetadata(
    filters: IAssessmentFilterParams,
  ): Promise<IAssessmentServiceResponse> {
    try {
      const data = await this.getAssessments(filters);

      return {
        data,
        total: data.length,
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Validates filter parameters
   *
   * @param filters - Filter parameters to validate
   * @returns {boolean} - Returns true if filters are valid
   */
  static validateFilters(filters: IAssessmentFilterParams): boolean {
    // Add validation logic as needed
    // For example, check if school_id is a valid number when provided
    if (filters.school_id && isNaN(Number(filters.school_id))) {
      return false;
    }

    return true;
  }
}
