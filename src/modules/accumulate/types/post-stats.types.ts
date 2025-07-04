// ============================================================================
// POST STATS TYPES
// ============================================================================

/**
 * Interface for post stats query parameters
 */
export interface IPostStatsQueryParams {
  startDate?: string | null;
  endDate?: string | null;
  school_id?: string | null;
}

/**
 * Interface for post stats filter parameters used in database queries
 */
export interface IPostStatsFilterParams {
  startDate: string | null;
  endDate: string | null;
  school_id: string | null;
}

/**
 * Interface for raw API forum data from database
 */
export interface IApiForumData {
  month_key: string;
  month_label: string;
  user_type: string;
  total_posts: number;
}
