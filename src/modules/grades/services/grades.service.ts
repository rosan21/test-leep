// ==========================================
// TYPES IMPORTS
// ==========================================
import { GradeKey, WorkshopItem } from "@/modules/grades/types";

// ==========================================
// UTILS IMPORTS
// ==========================================
import { grades } from "@/modules/grades/utils/constants.util";

/**
 * Service for handling grades operations.
 */
export class GradesService {
  /**
   * Get all available grades
   *
   * @returns An array of grade keys
   */
  static async getAllGrades(): Promise<GradeKey[]> {
    return Object.keys(grades) as GradeKey[];
  }

  /**
   * Get details of a specific grade
   *
   * @param grade - The grade key to retrieve details for (e.g., "grade-6", "grade-9", "grade-10").
   * @returns An array of workshop items for the specified grade
   * @throws Error if the specified grade does not exist
   */
  static async getGradeDetails(grade: GradeKey): Promise<WorkshopItem[]> {
    try {
      const gradeData = grades[grade];

      console.log("Grade Data:", gradeData);

      if (!gradeData) {
        throw new Error(`Grade "${grade}" not found`);
      }

      const result = Object.entries(gradeData).map(([id, title]) => ({
        id: Number(id),
        title,
      }));
      // TODO: remove this log
      console.log("Mapped Result:", result);
      return result;
    } catch (error) {
      throw error;
    }
  }
}
