// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { IFinalResponseNinebox } from "@/modules/ninebox/types";

// ============================================================================
// TEMPLATE IMPORTS
// ============================================================================

import { getNineBoxHtmlTemplate } from "@/assets/templates/ninebox/ninebox.template";

/**
 * Generates the HTML content for the nine-box report, including the nine-box grid and student lists.
 *
 * @param props - An object containing the result data for the nine-box report
 * @returns A string representing the complete HTML content for the nine-box report
 */
export const nineBoxGenerator = ({
  year,
  schoolName,
  section,
  chapters,
  grade,
  teacherName,

  coordinates,
}: IFinalResponseNinebox): string => {
  const params = {
    year,
    schoolName,
    section,
    chapters,
    grade,
    teacherName,

    coordinates,
  };

  return getNineBoxHtmlTemplate(params);
};
