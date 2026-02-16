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
 * Represents a student with their coordinate information.
 * Includes optional pastCoordinate to show previous position for comparison.
 */
export type NineboxStudent = {
  userId: number;
  email: string;
  name: string;
  pastCoordinate?: string | null;
};

/**
 * Maps Nine Box grid coordinates to arrays of users positioned at those specific locations.
 * Each key represents a coordinate pair (e.g., "1,1", "2,3") corresponding to positions
 * in the 3x3 Nine Box matrix, with values containing user identification information.
 */
export type CoordinatesMap = {
  [key: string]: NineboxStudent[];
};

/**
 * Map of user IDs to their past coordinates.
 * Used for looking up a student's previous position.
 */
export type PastCoordinatesMap = {
  [userId: number]: string;
};

/**
 * Represents the data structure for a specific week in the Nine Box survey system.
 */
export type WeekData = {
  formId: number;
  fields: {
    question3: number;
    question4: number;
  };
};

/**
 * Represents the data structure for a specific chapter in the Nine Box survey system.
 */
export type ChapterData = {
  forms: {
    [weekKey: string]: WeekData;
  };
};

/**
 * Represents the data structure for the Nine Box survey configuration.
 * Updated for NEW database structure (wp_omn_*)
 */
export type NineBoxConfig = {
  tables: {
    submissions: string;
    answers: string;
    userMeta: string;
    users: string;
    schools: string;
    grades: string;
    sections: string;
    userSchools: string;
    userGrades: string;
    userSections: string;
  };
  chapters: {
    [chapterNumber: number]: ChapterData;
  };
  meta: {
    gradeId: number;
    argumentsKey: string;
    schoolIdKey: string;
    sectionKey: string;
  };
};

/**
 * Represents the result structure when extracting chapter data.
 */
export interface ChapterDataResult {
  allForms: number[];
  allQuestion3Fields: number[];
  allQuestion4Fields: number[];
  weekColumns: {
    week: string;
    q3Select: string;
    q4Select: string;
  }[];
}

/**
 * Final response structure for the Grade 9 Nine-Box report.
 */
export interface IFinalResponseNinebox {
  year: number;
  schoolName: string;
  teacherName: string;
  sectionName: string | null | undefined;
  chapters: number[];
  grade: string;
  coordinates: CoordinatesMap;
}

/**
 * Represents the structure of a successful Nine Box report generation response.
 */
export interface INineboxGenerationSuccess {
  fileUrl: string;
  fileName: string;
  schoolId: number;
  schoolName: string;
  grade: string;
  section: string | null | undefined;
  selectedChapters: number[];
  teacherName: string;
  generatedAt: string;
  reportType: string;
  fileSize: number;
}
