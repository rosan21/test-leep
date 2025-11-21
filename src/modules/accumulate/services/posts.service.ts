// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { IPostFilterParams, IPost, IPostServiceResponse } from "@/modules/accumulate/types";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import { post } from "@/modules/accumulate/queries";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { runQuery } from "@/core/database/query";

/**
 * Service class for handling post-related business logic
 */
export class PostService {
  /**
   * Retrieves posts based on provided filters
   *
   * @param filters - Filter parameters for post query
   * @returns {Promise<IPost[]>} - Promise resolving to post data
   * @throws {Error} - Throws error if database query fails
   */
  static async getPosts(filters: IPostFilterParams): Promise<IPost[]> {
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
      const postData = await runQuery(post(), params);

      return postData as IPost[];
    } catch (error) {
      throw new Error(
        `Failed to fetch posts: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  }

  /**
   * Retrieves posts with additional metadata
   *
   * @param filters - Filter parameters for post query
   * @returns {Promise<IPostServiceResponse>} - Promise resolving to post data with metadata
   */
  static async getPostsWithMetadata(filters: IPostFilterParams): Promise<IPostServiceResponse> {
    try {
      const data = await this.getPosts(filters);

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
  static validateFilters(filters: IPostFilterParams): boolean {
    // Add validation logic as needed
    // For example, check if school_id is a valid number when provided
    if (filters.school_id && isNaN(Number(filters.school_id))) {
      return false;
    }

    return true;
  }
}
