// ============================================================================
// QUERY IMPORTS
// ============================================================================
import { postStats } from "@/modules/accumulate/queries";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { runQuery } from "@/core/database/query";

// ============================================================================
// CACHING IMPORTS
// ============================================================================
import { CacheService } from "@/core/cache/cache.service";

// ============================================================================
// TYPES IMPORTS
// ============================================================================
import {
  IPostStatsFilterParams,
  IApiForumData,
  IChartJsFormat,
  IChartDataset,
  IMonthMap,
} from "@/modules/accumulate/types";

/**
 * Service class for handling post statistics business logic
 */
export class PostStatsService {
  private static readonly CACHE_TTL = 600; // 10 minutes
  private static readonly OPERATION = "posts-stats";

  /**
   * Retrieves post statistics based on provided filters
   *
   * @param filters - Filter parameters for post stats query
   * @returns {Promise<IApiForumData[]>} - Promise resolving to post statistics data
   * @throws {Error} - Throws error if database query fails
   */
  static async getPostStats(filters: IPostStatsFilterParams): Promise<IApiForumData[]> {
    try {
      const cacheKey = CacheService.generateKey({
        operation: this.OPERATION,
        filters,
        version: "v1",
      });

      const cachedData = await CacheService.get<IApiForumData[]>(cacheKey);

      return cachedData
        ? cachedData
        : await (async () => {
            await CacheService.deleteByPattern(`*:${this.OPERATION}:*`);
            const postStats = await this.fetchStatsFromDatabase(filters);
            await CacheService.set(cacheKey, postStats, { ttl: this.CACHE_TTL });
            return postStats;
          })();
    } catch (error) {
      throw new Error(
        `Failed to fetch post statistics: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  }

  /**
   * Fetches statistics from database
   *
   * @param filters - Filter parameters for posts stats query
   * @returns {Promise<IApiForumData[]>} - Promise resolving to posts statistics data
   */
  private static async fetchStatsFromDatabase(
    filters: IPostStatsFilterParams,
  ): Promise<IApiForumData[]> {
    // Prepare parameters array for the query
    // Format: ['2024-09-01', '2025-06-01', '9']
    const params = [
      filters.startDate, // For start date filter
      filters.endDate, // For end date filter
      filters.school_id, // For school filter
    ];

    // Execute the query with the parameters
    const postStatsData = await runQuery(postStats(), params);
    return postStatsData as IApiForumData[];
  }

  /**
   * Helper function to convert month labels (keeping year for clarity)
   *
   * @param monthLabel - Month label in format "Jan 2024"
   * @returns {string} - Converted month label
   */
  static convertMonthLabel(monthLabel: string): string {
    const monthMap: IMonthMap = {
      Jan: "Jan",
      Feb: "Feb",
      Mar: "Mar",
      Apr: "Apr",
      May: "May",
      Jun: "June",
      Jul: "July",
      Aug: "Aug",
      Sep: "Sept",
      Oct: "Oct",
      Nov: "Nov",
      Dec: "Dec",
    };

    // Split "Jan 2024" into ["Jan", "2024"]
    const [monthPart, yearPart] = monthLabel.split(" ");
    const convertedMonth = monthMap[monthPart] || monthPart;

    // Return format: "Jan 2024"
    return `${convertedMonth} ${yearPart}`;
  }

  /**
   * Main transformation function to convert forum data to Chart.js format
   *
   * @param apiData - Raw API forum data
   * @param schoolId - School ID
   * @param schoolName - Optional school name
   * @returns {IChartJsFormat} - Chart.js formatted data
   */
  static transformForumDataToChartJs(
    apiData: IApiForumData[],
    schoolId: number,
    schoolName: string,
  ): IChartJsFormat {
    // Extract unique months and user types
    const uniqueMonths = [...new Set(apiData.map((item) => item.month_key))].sort();
    const uniqueUserTypes = [...new Set(apiData.map((item) => item.user_type))];

    // Create labels array (convert month format)
    const labels = uniqueMonths.map((monthKey) => {
      const item = apiData.find((d) => d.month_key === monthKey);
      return item ? this.convertMonthLabel(item.month_label) : monthKey;
    });

    // Create data array for each user type
    const data: IChartDataset[] = uniqueUserTypes.map((userType) => {
      const userTypeData = uniqueMonths.map((monthKey) => {
        const item = apiData.find((d) => d.month_key === monthKey && d.user_type === userType);
        return item ? item.total_posts : 0;
      });

      return {
        label: userType,
        data: userTypeData,
      };
    });

    // Return the Chart.js formatted object
    return {
      school_id: schoolId,
      school_name: schoolName,
      chart: "forumPosts",
      labels,
      data,
    };
  }

  /**
   * Gets post statistics and transforms them to Chart.js format
   *
   * @param filters - Filter parameters for post stats query
   * @param schoolId - School ID for the chart
   * @param schoolName - Optional school name for the chart
   * @returns {Promise<IChartJsFormat>} - Promise resolving to Chart.js formatted data
   */
  static async getPostStatsChart(
    filters: IPostStatsFilterParams,
    schoolId: number,
    schoolName: string,
  ): Promise<IChartJsFormat> {
    try {
      const apiData = await this.getPostStats(filters);
      return this.transformForumDataToChartJs(apiData, schoolId, schoolName);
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
  static validateFilters(filters: IPostStatsFilterParams): boolean {
    // Validate school_id if provided
    if (filters.school_id && isNaN(Number(filters.school_id))) {
      return false;
    }

    // Validate date format if provided (basic validation)
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (filters.startDate && !dateRegex.test(filters.startDate)) {
      return false;
    }
    if (filters.endDate && !dateRegex.test(filters.endDate)) {
      return false;
    }

    // Validate that startDate is before endDate if both are provided
    if (filters.startDate && filters.endDate) {
      const startDate = new Date(filters.startDate);
      const endDate = new Date(filters.endDate);
      if (startDate > endDate) {
        return false;
      }
    }

    return true;
  }
}
