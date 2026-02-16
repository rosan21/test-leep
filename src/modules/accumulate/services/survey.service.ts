// ============================================================================
// TYPES IMPORTS
// ============================================================================
import {
  ISurveyFilterParams,
  ICurrentSurveyData,
  ITransformedSurveyData,
  ISurveyServiceResponse,
} from "@/modules/accumulate/types";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import { survey } from "@/modules/accumulate/queries";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { runQuery } from "@/core/database/query";

/**
 * Service class for handling survey-related business logic
 */
export class SurveyService {
  /**
   * Retrieves survey data based on provided filters
   *
   * @param filters - Filter parameters for survey query
   * @returns {Promise<ICurrentSurveyData[]>} - Promise resolving to survey data
   * @throws {Error} - Throws error if database query fails
   */
  static async getSurveyData(filters: ISurveyFilterParams): Promise<ICurrentSurveyData[]> {
    try {
      // Prepare parameters array for the query
      // Note: Complex parameter mapping as per original logic
      const params = [
        filters.form_id,
        filters.form_id, // Outer SELECT: form_id (for output and survey_name subquery)
        filters.school_id,
        filters.grade, // Outer SELECT: school_id, grade
        filters.school_id,
        filters.school_id, // Total: school_id check, value
        filters.grade,
        filters.grade, // Total: grade check, value
        filters.form_id, // Submitters: form_id
        filters.school_id,
        filters.school_id, // Submitters: school_id check, value
        filters.grade,
        filters.grade, // Submitters: grade check, value
      ];

      // Execute the query with the parameters
      const surveyData = await runQuery(survey(), params);

      return surveyData as ICurrentSurveyData[];
    } catch (error) {
      throw new Error(
        `Failed to fetch survey data: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  }

  /**
   * Transforms survey data from current API format to required chart format
   *
   * @param surveyData - Array of current survey data objects
   * @param chartType - Type of chart (default: "surveysChart")
   * @returns {ITransformedSurveyData} - Transformed data object ready for chart rendering
   * @throws {Error} - Throws error if survey data is empty or invalid
   */
  static transformSurveyData(
    surveyData: ICurrentSurveyData[],
    chartType: string = "surveysChart",
  ): ITransformedSurveyData {
    if (!surveyData || surveyData.length === 0) {
      // Return an empty-but-valid structure for the chart when no submissions exist
      return {
        school: "",
        chart: chartType,
        grade: "",
        week: "",
        labels: [],
        data: [
          {
            label: "Completion %",
            data: [],
          },
        ],
      };
    }

    // Extract common properties from first item (assuming all items have same school, grade, etc.)
    const firstItem = surveyData[0];

    // Extract week number from survey_name (assumes format like "Week 1 - ...")
    const weekMatch = firstItem.survey_name.match(/Week\s+(\d+)/i);
    const week = weekMatch ? weekMatch[1] : "1";

    // Extract grade number from grade field (assumes format like "grade-9")
    const gradeMatch = firstItem.grade.match(/grade-(\d+)/i);
    const grade = gradeMatch ? gradeMatch[1] : firstItem.grade;

    // Create labels from section names and completion percentages
    const labels = surveyData.map((item) => item.section);

    // Extract completion percentages
    const completionPercentages = surveyData.map(
      (item) => Math.round(item.submission_percentage * 100) / 100, // Round to 2 decimal places
    );

    return {
      school: firstItem.school_id,
      chart: chartType,
      grade: grade,
      week: week,
      labels: labels,
      data: [
        {
          label: "Completion %",
          data: completionPercentages,
        },
      ],
    };
  }

  /**
   * Retrieves survey data and returns with transformation
   *
   * @param filters - Filter parameters for survey query
   * @param chartType - Type of chart for transformation (default: "surveysChart")
   * @returns {Promise<ISurveyServiceResponse>} - Promise resolving to survey data with transformation
   */
  static async getSurveyDataWithTransformation(
    filters: ISurveyFilterParams,
    chartType: string = "surveysChart",
  ): Promise<ISurveyServiceResponse> {
    try {
      const data = await this.getSurveyData(filters);
      const transformedData = this.transformSurveyData(data, chartType);

      return {
        data,
        transformedData,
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
  static validateFilters(filters: ISurveyFilterParams): boolean {
    // Check if required parameters are provided
    if (!filters.form_id || !filters.school_id || !filters.grade) {
      return false;
    }

    // Add additional validation logic as needed
    if (filters.school_id && isNaN(Number(filters.school_id))) {
      return false;
    }

    return true;
  }
}
