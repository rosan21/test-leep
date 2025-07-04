// ============================================================================
// ASSESSMENT TYPES
// ============================================================================

/**
 * Interface for assessment query parameters
 */
export interface IAssessmentQueryParams {
  school_id?: string | null;
  grade?: string | null;
  section?: string | null;
}

/**
 * Interface for assessment filter parameters used in database queries
 */
export interface IAssessmentFilterParams {
  school_id: string | null;
  grade: string | null;
  section: string | null;
}

/**
 * Interface for assessment data structure
 */
export interface IAssessment {
  id: number;
  school_id: number;
  grade: string;
  section: string;
  title: string;
  description?: string;
  created_at: Date;
  updated_at: Date;
}

/**
 * Interface for assessment service response
 */
export interface IAssessmentServiceResponse {
  data: IAssessment[];
  total: number;
}
