// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { IFinalResponseNinebox } from "@/modules/ninebox/types";

// ============================================================================
// TEMPLATE IMPORTS
// ============================================================================
import { getNineBoxHtmlTemplate } from "@/assets/templates/ninebox/ninebox.template";

// ============================================================================
// UTIL IMPORTS
// ============================================================================
import {
  extractCoordinatesCount,
  extractCoordinatesStudents,
} from "@/modules/ninebox/utils/coordinates.util";

/**
 * Generates the HTML content for the nine-box report, including the nine-box grid and student lists.
 *
 * @param props - An object containing the result data for the nine-box report
 * @returns A string representing the complete HTML content for the nine-box report
 */
export const nineBoxGenerator = ({
  year,
  schoolName,
  sectionName,
  chapters,
  grade,
  teacherName,
  coordinates,
}: IFinalResponseNinebox): string => {
  const baseParams = {
    year,
    schoolName,
    sectionName,
    chapters,
    grade,
    teacherName,
    coordinates,
  };

  const counts = extractCoordinatesCount(coordinates);
  const students = extractCoordinatesStudents(coordinates);

  // Merge everything into a single object
  const templateParams = {
    ...baseParams,
    ...counts,
    ...students,
  };

  return getNineBoxHtmlTemplate(templateParams);
};
