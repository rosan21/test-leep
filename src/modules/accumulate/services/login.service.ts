// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { ILoginFilterParams, ILogin } from "@/modules/accumulate/types";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import { login } from "@/modules/accumulate/queries";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { runQuery } from "@/core/database/query";

/**
 * Service class for handling login-related business logic
 */
export class LoginService {
  /**
   * Retrieves login records based on provided filters
   *
   * @param filters - Filter parameters for login query
   * @returns {Promise<ILogin[]>} - Promise resolving to login data
   * @throws {Error} - Throws error if database query fails
   */
  static async getLogins(filters: ILoginFilterParams): Promise<ILogin[]> {
    try {
      // Prepare parameters array for the query
      const params = [
        filters.school_id, // For school filter
        filters.grade, // For grades filter
        filters.section, // For section filter
      ];

      // Execute the query with the parameters
      const loginData = await runQuery(login(), params);

      return loginData as ILogin[];
    } catch (error) {
      throw new Error(
        `Failed to fetch login records: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  }

  /**
   * Validates filter parameters
   *
   * @param filters - Filter parameters to validate
   * @returns {boolean} - Returns true if filters are valid
   */
  static validateFilters(filters: ILoginFilterParams): boolean {
    // Validate school_id if provided
    if (filters.school_id && isNaN(Number(filters.school_id))) {
      return false;
    }

    return true;
  }
}
