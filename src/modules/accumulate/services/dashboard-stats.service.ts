// ============================================================================
// TYPES IMPORTS
// ============================================================================
import {
  IDashboardFilterParams,
  IDashboardStats,
  IDashboardStatResult,
} from "@/modules/accumulate/types";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import { dashboardStats } from "@/modules/accumulate/queries";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { runQuery } from "@/core/database/query";
import { logger } from "@/core/logger/logger.service";

// ============================================================================
// CACHING IMPORTS
// ============================================================================
import { CacheService } from "@/core/cache/cache.service";

/**
 * Service class for handling dashboard statistics business logic
 */
export class DashboardService {
  private static readonly CACHE_TTL = 600; // 10 minutes
  private static readonly OPERATION = "dashboard-stats";

  /**
   * Retrieves dashboard statistics based on provided filters
   *
   * @param filters - Filter parameters for dashboard queries
   * @returns {Promise<DashboardStats>} - Promise resolving to dashboard statistics
   * @throws {Error} - Throws error if database queries fail
   */
  static async getDashboardStats(filters: IDashboardFilterParams): Promise<IDashboardStats> {
    try {
      // Generate cache key
      const cacheKey = CacheService.generateKey({
        operation: this.OPERATION,
        filters,
        version: "v1",
      });

      const cachedData = await CacheService.get<IDashboardStats>(cacheKey);

      return cachedData
        ? cachedData
        : await (async () => {
            // delete all cache entries for this operation to ensure data consistency
            await CacheService.deleteByPattern(`*:${this.OPERATION}:*`);
            // Fetch fresh stats from database
            const stats = await this.fetchStatsFromDatabase(filters);
            await CacheService.set(cacheKey, stats, { ttl: this.CACHE_TTL });
            return stats;
          })();
    } catch (error) {
      throw new Error(
        `Failed to fetch dashboard statistics: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  }

  /**
   * Fetches statistics from database
   *
   * @param filters - Filter parameters for login stats query
   * @returns {Promise<IApiLoginData[]>} - Promise resolving to login statistics data
   */
  private static async fetchStatsFromDatabase(
    filters: IDashboardFilterParams,
  ): Promise<IDashboardStats> {
    // Prepare parameters array for all queries
    const params = [filters.school_id, filters.school_id];

    // Execute all queries in parallel for better performance
    const [totalLoginsResult, totalPostsResult, totalStudentsResult, totalSectionsResult] =
      await Promise.all([
        runQuery(dashboardStats.totalLogins(), params, {
          operation: "dashboard_stats_logins",
        }),
        runQuery(dashboardStats.totalPosts(), params, {
          operation: "dashboard_stats_posts",
        }),
        runQuery(dashboardStats.totalStudents(), params, {
          operation: "dashboard_stats_students",
        }),
        runQuery(dashboardStats.totalSections(), params, {
          operation: "dashboard_stats_sections",
        }),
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
  }

  /**
   * Validates filter parameters
   *
   * @param filters - Filter parameters to validate
   * @returns {boolean} - True if filters are valid, false otherwise
   */
  static validateFilters(filters: IDashboardFilterParams): boolean {
    // Validate school_id if provided
    if (filters.school_id && isNaN(Number(filters.school_id))) {
      return false;
    }

    return true;
  }

  /**
   * Invalidates dashboard stats cache
   *
   * @param filters - Optional filters to invalidate specific cache entry; if omitted, all entries are invalidated
   * @returns {Promise<void>} - Promise resolving when cache invalidation is complete
   */
  static async invalidateCache(filters?: IDashboardFilterParams): Promise<void> {
    try {
      if (filters) {
        // Invalidate specific cache entry
        const cacheKey = CacheService.generateKey({
          operation: this.OPERATION,
          filters,
          version: "v1",
        });
        await CacheService.delete(cacheKey);
        logger.info("Dashboard stats cache invalidated for specific filters", { filters });
      } else {
        // Invalidate all dashboard stats cache entries
        const pattern = `*:${this.OPERATION}:*`;
        const deletedCount = await CacheService.deleteByPattern(pattern);
        logger.info("All dashboard stats cache entries invalidated", { deletedCount });
      }
    } catch (error) {
      logger.error("Failed to invalidate dashboard stats cache:", error);
    }
  }
}
