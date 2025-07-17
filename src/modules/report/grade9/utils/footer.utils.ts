// ============================================================================
// CONSTANTS IMPORTS
// ============================================================================
import { FOOTER_IMAGE_PATH } from "../../utils/constants";

/**
 * Generates footer component HTML
 * @param schoolName Name of the school
 * @param teacherName Name of the teacher (optional)
 * @returns HTML string for the footer
 */
export const generateFooter = (
  schoolName: string = "SCHOOL NAME",
  teacherName: string = "TEACHER NAME",
): string => {
  return `
    <div class="mainFooter">
      <div class="name">${schoolName} | ${teacherName}</div>
      <div class="photoText">
        <img 
          src="${FOOTER_IMAGE_PATH}/footerImg.webp" 
          width="30%"
        />
        <div>
          <div>POWERED BY</div>
          <div>OPEN MY NETWORK</div>
        </div>
      </div>
    </div>
  `;
};
