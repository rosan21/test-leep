// ============================================================================
// POST TYPES
// ============================================================================

/**
 * Interface for post query parameters
 */
export interface IPostQueryParams {
  school_id?: string | null;
  grade?: string | null;
  section?: string | null;
}

/**
 * Interface for post filter parameters used in database queries
 */
export interface IPostFilterParams {
  school_id: string | null;
  grade: string | null;
  section: string | null;
}

/**
 * Interface for post data structure
 */
export interface IPost {
  id: number;
  school_id: number;
  grade: string;
  section: string;
  title: string;
  content: string;
  created_at: Date;
  updated_at: Date;
}

/**
 * Interface for post service response
 */
export interface IPostServiceResponse {
  data: IPost[];
  total: number;
}
