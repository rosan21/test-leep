/**
 * Interface for a workshop/course item
 */
export interface WorkshopItem {
  id: number;
  title: string;
}

/**
 * Type for grade keys
 */
export type GradeKey = "grade-6" | "grade-9" | "grade-10";

/**
 * Type for workshop data structure
 */
export type WorkshopData = Record<string, string>;

/**
 * Type for the complete grades structure
 */
export type GradesStructure = Record<GradeKey, WorkshopData>;
