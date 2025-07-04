// ============================================================================
// SURVEY RESPONSE TYPES DEFINITIONS
// ============================================================================

/**
 * Represents the basic structure of a survey response containing user identification
 * and responses to survey questions.
 */
export interface ISurveyResponse {
  "User ID": number;
  Name: string;
  Email: string;
  "Survey Grade": string;
  "School Name": string;
  "Question 1 Response": string;
  "Question 2 Response": string;
  "Question 3 Response": string;
  "Question 4 Response": string;
  "Question 5 Response": string;
  "Question 6 Response"?: string;
  "Question 7 Response"?: string;
  "Question 8 Response"?: string;
}
