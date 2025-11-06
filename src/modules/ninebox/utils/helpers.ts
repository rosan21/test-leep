// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { ChapterDataResult } from "@/modules/ninebox/types/ninebox-response.types";

// ============================================================================
// CONSTANTS IMPORTS
// ============================================================================
import { nineBoxConfig } from "./constants";

/**
 * Validates that the specified chapters exist in the Nine Box configuration.
 * @param chapters - Array of chapter numbers to validate
 */
export function validateChapters(chapters: number[]): void {
  if (!chapters || chapters.length === 0) {
    throw new Error("At least one chapter must be specified");
  }

  const availableChapters = Object.keys(nineBoxConfig.chapters).map((ch) => parseInt(ch, 10));
  const invalidChapters = chapters.filter((ch) => !availableChapters.includes(ch));

  if (invalidChapters.length > 0) {
    throw new Error(
      `Invalid chapters: ${invalidChapters.join(
        ", ",
      )}. Available chapters: ${availableChapters.join(", ")}`,
    );
  }

  // Check if chapters are consecutive
  const sortedChapters = [...chapters].sort((a, b) => a - b);
  for (let i = 1; i < sortedChapters.length; i++) {
    if (sortedChapters[i] !== sortedChapters[i - 1] + 1) {
      throw new Error("Chapters must be consecutive. Example: [1, 2, 3] or [2, 3]");
    }
  }
}

/**
 * Retrieves form and field IDs for the specified chapters.
 * @param chapters - Array of chapter numbers to retrieve data for
 * @returns Object containing form IDs, question 3 fields, question 4 fields, and week columns
 */
export function getChapterData(chapters: number[]): ChapterDataResult {
  const allForms: number[] = [];
  const allQuestion3Fields: number[] = [];
  const allQuestion4Fields: number[] = [];
  const weekColumns: { week: string; q3Select: string; q4Select: string }[] = [];

  // Sort chapters to ensure consistent ordering
  const sortedChapters = [...chapters].sort((a, b) => a - b);

  sortedChapters.forEach((chapterNum: number) => {
    const chapter = nineBoxConfig.chapters[chapterNum];

    if (!chapter) {
      throw new Error(`Chapter ${chapterNum} not found in configuration`);
    }

    Object.entries(chapter.forms).forEach(([weekKey, weekData]) => {
      allForms.push(weekData.formId);
      allQuestion3Fields.push(weekData.fields.question3);
      allQuestion4Fields.push(weekData.fields.question4);

      // Generate week column selects
      weekColumns.push({
        week: `Ch${chapterNum}_${weekKey}`,
        q3Select: `MAX(CASE WHEN i.form_id = ${weekData.formId} AND fm.field_id = ${weekData.fields.question3} THEN LEFT(fm.meta_value, 1) END)`,
        q4Select: `MAX(CASE WHEN i.form_id = ${weekData.formId} AND fm.field_id = ${weekData.fields.question4} THEN LEFT(fm.meta_value, 1) END)`,
      });
    });
  });

  return {
    allForms: [...new Set(allForms)], // Remove duplicates
    allQuestion3Fields: [...new Set(allQuestion3Fields)],
    allQuestion4Fields: [...new Set(allQuestion4Fields)],
    weekColumns,
  };
}
