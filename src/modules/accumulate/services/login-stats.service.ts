// ============================================================================
// TYPES IMPORTS
// ============================================================================
import {
  ILoginStatsFilterParams,
  IApiLoginData,
  IChartJsFormat,
  IChartDataset,
  IMonthMap,
} from "@/modules/accumulate/types";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import { loginStats } from "@/modules/accumulate/queries";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { runQuery } from "@/core/database/query";

// ============================================================================
// CACHING IMPORTS
// ============================================================================
import { CacheService } from "@/core/cache/cache.service";

/**
 * Service class for handling login statistics business logic
 */
export class LoginStatsService {
  private static readonly CACHE_TTL = 600; // 10 minutes
  private static readonly OPERATION = "login-stats";

  /**
   * Retrieves login statistics based on provided filters
   *
   * @param filters - Filter parameters for login stats query
   * @returns {Promise<IApiLoginData[]>} - Promise resolving to login statistics data
   * @throws {Error} - Throws error if database query fails
   */
  static async getLoginStats(filters: ILoginStatsFilterParams): Promise<IApiLoginData[]> {
    try {
      const cacheKey = CacheService.generateKey({
        operation: this.OPERATION,
        filters,
        version: "v1",
      });

      const cachedData = await CacheService.get<IApiLoginData[]>(cacheKey);

      return cachedData
        ? cachedData
        : await (async () => {
            await CacheService.deleteByPattern(`*:${this.OPERATION}:*`);
            const loginStats = await this.fetchStatsFromDatabase(filters);
            await CacheService.set(cacheKey, loginStats, { ttl: this.CACHE_TTL });
            return loginStats;
          })();
    } catch (error) {
      throw new Error(
        `Failed to fetch login statistics: ${error instanceof Error ? error.message : "Unknown error"}`,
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
    filters: ILoginStatsFilterParams,
  ): Promise<IApiLoginData[]> {
    // Prepare parameters array for the query
    // Format: ['2024-09-01', '2025-06-01', '9']
    const params = [
      filters.startDate, // For start date filter
      filters.endDate, // For end date filter
      filters.school_id, // For school filter
    ];

    // Execute the query with the parameters
    const loginStatsData = await runQuery(loginStats(), params, {
      operation: "login_stats",
    });

    return loginStatsData as IApiLoginData[];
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
   * Main transformation function to convert API data to Chart.js format
   *
   * @param apiData - Raw API login data
   * @param schoolId - School ID
   * @param schoolName - Optional school name
   * @returns {IChartJsFormat} - Chart.js formatted data
   */
  static transformApiDataToChartJs(
    apiData: IApiLoginData[],
    schoolId: number,
    schoolName?: string,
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
        return item ? item.total_logins : 0;
      });

      return {
        label: userType,
        data: userTypeData,
      };
    });

    // Return the Chart.js formatted object
    return {
      school_id: schoolId,
      school_name: schoolName || "Unknown School",
      chart: "loginStats",
      labels,
      data,
    };
  }

  /**
   * Gets login statistics and transforms them to Chart.js format
   *
   * @param filters - Filter parameters for login stats query
   * @param schoolId - School ID for the chart
   * @param schoolName - Optional school name for the chart
   * @returns {Promise<IChartJsFormat>} - Promise resolving to Chart.js formatted data
   */
  static async getLoginStatsChart(
    filters: ILoginStatsFilterParams,
    schoolId: number,
    schoolName?: string,
  ): Promise<IChartJsFormat> {
    try {
      const apiData = await this.getLoginStats(filters);
      return this.transformApiDataToChartJs(apiData, schoolId, schoolName);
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
  static validateFilters(filters: ILoginStatsFilterParams): boolean {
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
