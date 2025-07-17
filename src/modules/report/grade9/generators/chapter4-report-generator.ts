// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter4 } from "../types";

// ============================================================================
// TEMPLATE IMPORTS
// ============================================================================
import { getChapterFourHtmlTemplate } from "../../../../assets/templates/report/grade9/chapter4/chapter4.template";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { generateFooter } from "../utils/footer.utils";

/**
 * Generates the HTML document for Chapter 4 of the report.
 * @param params Object containing all the necessary data for the report.
 * @returns HTML string representing the complete report.
 */
export const chapterFourDocumentGenerator = ({
  year,
  schoolName,
  section,
  teacherName,
  weekFifteenQ1OptionOne,
  weekFifteenQ1OptionTwo,
  weekFifteenQ1OptionThree,
  weekFifteenQ1OptionFour,
  weekFifteenQ1OptionFive,
  weekFifteenQ5OptionOne,
  weekFifteenQ5OptionTwo,
  weekFifteenQ5OptionThree,
  weekFifteenQ5OptionFour,
  weekFifteenQ5OptionFive,
  weekSixteenQ1OptionOne,
  weekSixteenQ1OptionTwo,
  weekSixteenQ1OptionThree,
  weekSixteenQ1OptionFour,
  weekSixteenQ1OptionFive,
  weekSixteenQ2OptionOne,
  weekSixteenQ2OptionTwo,
  weekSixteenQ2OptionThree,
  weekSixteenQ2OptionFour,
  weekSixteenQ2OptionFive,
  weekSixteenQ6OptionOne,
  weekSixteenQ6OptionTwo,
  weekSixteenQ6OptionThree,
  weekSixteenQ6OptionFour,
  weekSixteenQ6OptionFive,
  weekSeventeenQ1OptionOne,
  weekSeventeenQ1OptionTwo,
  weekSeventeenQ1OptionThree,
  weekSeventeenQ1OptionFour,
  weekSeventeenQ1OptionFive,
  weekSeventeenQ3OptionOne,
  weekSeventeenQ3OptionTwo,
  weekSeventeenQ3OptionThree,
  weekSeventeenQ3OptionFour,
  weekSeventeenQ3OptionFive,
  weekSeventeenQ6OptionOne,
  weekSeventeenQ6OptionTwo,
  weekSeventeenQ6OptionThree,
  weekSeventeenQ6OptionFour,
  weekSeventeenQ6OptionFive,
  recommendationOne,
  recommendationTwo,
  recommendationThree,
  recommendationFour,
}: IFinalResponseChapter4) => {
  const params = {
    year,
    schoolName,
    section,
    teacherName,
    weekFifteenQ1OptionOne,
    weekFifteenQ1OptionTwo,
    weekFifteenQ1OptionThree,
    weekFifteenQ1OptionFour,
    weekFifteenQ1OptionFive,
    weekFifteenQ5OptionOne,
    weekFifteenQ5OptionTwo,
    weekFifteenQ5OptionThree,
    weekFifteenQ5OptionFour,
    weekFifteenQ5OptionFive,
    weekSixteenQ1OptionOne,
    weekSixteenQ1OptionTwo,
    weekSixteenQ1OptionThree,
    weekSixteenQ1OptionFour,
    weekSixteenQ1OptionFive,
    weekSixteenQ2OptionOne,
    weekSixteenQ2OptionTwo,
    weekSixteenQ2OptionThree,
    weekSixteenQ2OptionFour,
    weekSixteenQ2OptionFive,
    weekSixteenQ6OptionOne,
    weekSixteenQ6OptionTwo,
    weekSixteenQ6OptionThree,
    weekSixteenQ6OptionFour,
    weekSixteenQ6OptionFive,
    weekSeventeenQ1OptionOne,
    weekSeventeenQ1OptionTwo,
    weekSeventeenQ1OptionThree,
    weekSeventeenQ1OptionFour,
    weekSeventeenQ1OptionFive,
    weekSeventeenQ3OptionOne,
    weekSeventeenQ3OptionTwo,
    weekSeventeenQ3OptionThree,
    weekSeventeenQ3OptionFour,
    weekSeventeenQ3OptionFive,
    weekSeventeenQ6OptionOne,
    weekSeventeenQ6OptionTwo,
    weekSeventeenQ6OptionThree,
    weekSeventeenQ6OptionFour,
    weekSeventeenQ6OptionFive,
    recommendationOne,
    recommendationTwo,
    recommendationThree,
    recommendationFour,
  };

  return getChapterFourHtmlTemplate(params, generateFooter);
};
