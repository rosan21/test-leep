// ============================================================================
// SURVEY TYPES
// ============================================================================

/**
 * Interface for survey query parameters
 */
export interface ISurveyQueryParams {
  form_id: string;
  school_id: string;
  grade: string;
  chart_type?: string; // Optional parameter for chart type
}

/**
 * Interface for survey filter parameters used in database queries
 */
export interface ISurveyFilterParams {
  form_id: string;
  school_id: string;
  grade: string;
}

/**
 * Interface for current survey data structure from database
 */
export interface ICurrentSurveyData {
  form_id: string;
  survey_name: string;
  school_id: string;
  grade: string;
  section: string;
  total_students: number;
  submitters: number;
  submission_percentage: number;
}

/**
 * Interface for transformed survey data structure for chart rendering
 */
export interface ITransformedSurveyData {
  school: string;
  chart: string;
  grade: string;
  week: string;
  labels: string[];
  data: {
    label: string;
    data: number[];
  }[];
}

/**
 * Interface for survey service response
 */
export interface ISurveyServiceResponse {
  data: ICurrentSurveyData[];
  transformedData: ITransformedSurveyData;
  total: number;
}
