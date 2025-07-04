// ============================================================================
// LOGIN TYPES
// ============================================================================

/**
 * Interface for login query parameters
 */
export interface ILoginQueryParams {
  school_id?: string | null;
  grade?: string | null;
  section?: string | null;
}

/**
 * Interface for login filter parameters used in database queries
 */
export interface ILoginFilterParams {
  school_id: string | null;
  grade: string | null;
  section: string | null;
}

/**
 * Interface for login data structure based on the SQL query result
 */
export interface ILogin {
  username: string;
  userID: number;
  login_count: number;
}
