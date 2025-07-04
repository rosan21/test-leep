// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { IDashboardFilterParams, IDashboardStats, IDashboardStatResult } from "../types";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import { dashboardStats } from "../queries/dashboardStats.query";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { runQuery } from "../../../core/database/query";

/**
 * Service class for handling dashboard statistics business logic
 */
export class DashboardService {
  /**
   * Retrieves dashboard statistics based on provided filters
   *
   * @param filters - Filter parameters for dashboard queries
   * @returns {Promise<DashboardStats>} - Promise resolving to dashboard statistics
   * @throws {Error} - Throws error if database queries fail
   */
  static async getDashboardStats(filters: IDashboardFilterParams): Promise<IDashboardStats> {
    try {
      // Prepare parameters array for all queries
      const params = [filters.school_id, filters.school_id];

      // Execute all queries in parallel
      const [totalLoginsResult, totalPostsResult, totalStudentsResult, totalSectionsResult] =
        await Promise.all([
          runQuery(dashboardStats.totalLogins(), params),
          runQuery(dashboardStats.totalPosts(), params),
          runQuery(dashboardStats.totalStudents(), params),
          runQuery(dashboardStats.totalSections(), params),
        ]);

      // Extract counts from the results with proper type assertion
      const totalLogins = (totalLoginsResult[0] as IDashboardStatResult)?.total_logins || 0;
      const totalPosts = (totalPostsResult[0] as IDashboardStatResult)?.total_posts || 0;
      const totalStudents = (totalStudentsResult[0] as IDashboardStatResult)?.total_students || 0;
      const totalSections = (totalSectionsResult[0] as IDashboardStatResult)?.total_sections || 0;

      return {
        totalLogins,
        totalPosts,
        totalStudents,
        totalSections,
      };
    } catch (error) {
      throw new Error(
        `Failed to fetch dashboard statistics: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  }

  /**
   * Validates filter parameters
   *
   * @param filters - Filter parameters to validate
   * @returns {boolean} - Returns true if filters are valid
   */
  static validateFilters(filters: IDashboardFilterParams): boolean {
    // Validate school_id if provided
    if (filters.school_id && isNaN(Number(filters.school_id))) {
      return false;
    }

    return true;
  }
}
