import { ChapterDataResult } from "@/modules/ninebox/types/ninebox-response.types";

import { nineBoxConfig } from "./constants";

const getAvailableChapters = (): number[] =>
  Object.keys(nineBoxConfig.chapters)
    .map((ch) => parseInt(ch, 10))
    .filter((ch) => !Number.isNaN(ch))
    .sort((a, b) => a - b);

/**
 * Resolve selected chapters for ninebox query.
 * If chapters are empty/missing/invalid, use all configured chapters.
 */
const resolveChapters = (chapters: number[]): number[] => {
  const available = getAvailableChapters();

  if (!chapters || chapters.length === 0) {
    return available;
  }

  const validSelected = [...new Set(chapters)].filter((ch) => available.includes(ch));
  return validSelected.length > 0 ? validSelected.sort((a, b) => a - b) : available;
};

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

  // Empty/missing chapter selection means use all configured chapters.
  const selectedChapters = resolveChapters(chapters);

  selectedChapters.forEach((chapterNum: number) => {
    const chapter = nineBoxConfig.chapters[chapterNum];

    if (!chapter) {
      return;
    }

    Object.entries(chapter.forms).forEach(([weekKey, weekData]) => {
      allForms.push(weekData.formId);
      allQuestion3Fields.push(weekData.fields.question3);
      allQuestion4Fields.push(weekData.fields.question4);

      // Generate week column selects for NEW structure
      weekColumns.push({
        week: `Ch${chapterNum}_${weekKey}`,
        q3Select: `MAX(CASE WHEN s.form_id = ${weekData.formId} AND a.field_id = ${weekData.fields.question3} THEN LEFT(a.value, 1) END)`,
        q4Select: `MAX(CASE WHEN s.form_id = ${weekData.formId} AND a.field_id = ${weekData.fields.question4} THEN LEFT(a.value, 1) END)`,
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
