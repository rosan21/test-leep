// ============================================================================
// DASHBOARD TYPES
// ============================================================================

/**
 * Interface for dashboard query parameters
 */
export interface IDashboardQueryParams {
  school_id?: string | null;
}

/**
 * Interface for dashboard filter parameters used in database queries
 */
export interface IDashboardFilterParams {
  school_id: string | null;
}

/**
 * Interface for individual dashboard stat results from database
 */
export interface IDashboardStatResult {
  total_logins?: number;
  total_posts?: number;
  total_students?: number;
  total_sections?: number;
}

/**
 * Interface for dashboard statistics response
 */
export interface IDashboardStats {
  totalLogins: number;
  totalPosts: number;
  totalStudents: number;
  totalSections: number;
}
