// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter1 } from "../types";

// ============================================================================
// TEMPLATE IMPORTS
// ============================================================================
import { getChapterOneHtmlTemplate } from "../../../../assets/templates/report/grade9/chapter1/chapter1.template";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { generateFooter } from "../utils/footer.utils";

/**
 * Generates the HTML document for Chapter 1 of the report.
 * @param params Object containing all the necessary data for the report.
 * @returns HTML string representing the complete report.
 */
export const chapterOneDocumentGenerator = ({
  year,
  schoolName,
  section,
  teacherName,

  averageAll,
  averageSchool,
  totalStudentsPercentage,
  weekOneQ5OptionOne,
  weekOneQ5OptionTwo,
  weekOneQ5OptionThree,
  weekOneQ5OptionFour,
  weekOneQ5OptionFive,
  cheerOne,
  cheerTwo,
  fearOne,
  fearTwo,
  weekTwoQ6OptionOne,
  weekTwoQ6OptionTwo,
  weekTwoQ6OptionThree,
  weekTwoQ6OptionFour,
  weekTwoQ6OptionFive,
  weekTwoQ7OptionOne,
  weekTwoQ7OptionTwo,
  weekTwoQ7OptionThree,
  weekTwoQ7OptionFour,
  weekTwoQ7OptionFive,
  weekFourQ1OptionOne,
  weekFourQ1OptionTwo,
  weekFourQ1OptionThree,
  weekFourQ1OptionFour,
  weekFourQ1OptionFive,
  weekFourQ2OptionOne,
  weekFourQ2OptionTwo,
  weekFourQ2OptionThree,
  weekFourQ2OptionFour,
  weekFourQ2OptionFive,
  weekFourQ5OptionOne,
  weekFourQ5OptionTwo,
  weekFourQ5OptionThree,
  weekFourQ5OptionFour,
  weekFourQ5OptionFive,
  recommendationOne,
  recommendationTwo,
  recommendationThree,
  recommendationFour,
}: IFinalResponseChapter1): string => {
  const params = {
    year,
    schoolName,
    section,
    teacherName,

    averageAll,
    averageSchool,
    totalStudentsPercentage,
    weekOneQ5OptionOne,
    weekOneQ5OptionTwo,
    weekOneQ5OptionThree,
    weekOneQ5OptionFour,
    weekOneQ5OptionFive,
    cheerOne,
    cheerTwo,
    fearOne,
    fearTwo,
    weekTwoQ6OptionOne,
    weekTwoQ6OptionTwo,
    weekTwoQ6OptionThree,
    weekTwoQ6OptionFour,
    weekTwoQ6OptionFive,
    weekTwoQ7OptionOne,
    weekTwoQ7OptionTwo,
    weekTwoQ7OptionThree,
    weekTwoQ7OptionFour,
    weekTwoQ7OptionFive,
    weekFourQ1OptionOne,
    weekFourQ1OptionTwo,
    weekFourQ1OptionThree,
    weekFourQ1OptionFour,
    weekFourQ1OptionFive,
    weekFourQ2OptionOne,
    weekFourQ2OptionTwo,
    weekFourQ2OptionThree,
    weekFourQ2OptionFour,
    weekFourQ2OptionFive,
    weekFourQ5OptionOne,
    weekFourQ5OptionTwo,
    weekFourQ5OptionThree,
    weekFourQ5OptionFour,
    weekFourQ5OptionFive,
    recommendationOne,
    recommendationTwo,
    recommendationThree,
    recommendationFour,
  };

  return getChapterOneHtmlTemplate(params, generateFooter);
};
