// ============================================================================
// Nine Box RESPONSE TYPES DEFINITIONS
// ============================================================================

/**
 * Represents the complete structure of a user's response in the Nine Box survey system.
 */
export type UserResponse = {
  "User ID": number;
  Name: string;
  Email: string;
  Week1Question3Response: string;
  "Week1 Question 4 Response": string;
  "Week2 Question 3 Response": string;
  "Week2 Question 4 Response": string;
  "Week3 Question 3 Response": string;
  "Week3 Question 4 Response": string;
  "Week4 Question 3 Response": string;
  "Week4 Question 4 Response": string;
  Q3_Count_a: number;
  Q3_Count_b: number;
  Q3_Count_c: number;
  Q3_Count_d: number;
  Q3_Count_e: number;
  Q4_Count_a: number;
  Q4_Count_b: number;
  Q4_Count_c: number;
  Q4_Count_d: number;
  Q4_Count_e: number;
  "School Engagement": string;
  "Social-Emotional Learning": number;
  Coordinates: string;
};

/**
 * Maps Nine Box grid coordinates to arrays of users positioned at those specific locations.
 * Each key represents a coordinate pair (e.g., "1,1", "2,3") corresponding to positions
 * in the 3x3 Nine Box matrix, with values containing user identification information.
 */
export type CoordinatesMap = {
  [key: string]: { userId: number; email: string; name: string }[];
};
