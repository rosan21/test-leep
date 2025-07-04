// ============================================================================
// LOGIN STATS TYPES
// ============================================================================

/**
 * Interface for login stats query parameters
 */
export interface ILoginStatsQueryParams {
  startDate?: string | null;
  endDate?: string | null;
  school_id?: string | null;
}

/**
 * Interface for login stats filter parameters used in database queries
 */
export interface ILoginStatsFilterParams {
  startDate: string | null;
  endDate: string | null;
  school_id: string | null;
}

/**
 * Interface for raw API login data from database
 */
export interface IApiLoginData {
  month_key: string;
  month_label: string;
  user_type: string;
  total_logins: number;
}
