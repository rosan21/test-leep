// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter1 } from "@/modules/report/grade10/types";

// ============================================================================
// TEMPLATE IMPORTS
// ============================================================================
import { getChapterOneHtmlTemplate } from "@/assets/templates/report/grade10/chapter1/chapter1.template";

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

  // Week 1
  averageAll,
  averageSchool,
  totalStudentsPercentage,

  // Week 1 Question 1 responses
  weekOneQ1OptionOne,
  weekOneQ1OptionTwo,
  weekOneQ1OptionThree,
  weekOneQ1OptionFour,
  weekOneQ1OptionFive,

  // Week 1 Question 5 responses
  weekOneQ5OptionOne,
  weekOneQ5OptionTwo,
  weekOneQ5OptionThree,
  weekOneQ5OptionFour,
  weekOneQ5OptionFive,

  // Week 1 Question 7 responses
  weekOneQ7OptionOne,
  weekOneQ7OptionTwo,
  weekOneQ7OptionThree,
  weekOneQ7OptionFour,
  weekOneQ7OptionFive,

  // Week 1 Question 8 responses
  weekOneQ8OptionOne,
  weekOneQ8OptionTwo,
  weekOneQ8OptionThree,
  weekOneQ8OptionFour,
  weekOneQ8OptionFive,

  // Week 1 Question 9 responses
  weekOneQ9OptionOne,
  weekOneQ9OptionTwo,
  weekOneQ9OptionThree,
  weekOneQ9OptionFour,
  weekOneQ9OptionFive,

  // Week 2 Question 2 responses
  weekTwoQ2OptionOne,
  weekTwoQ2OptionTwo,
  weekTwoQ2OptionThree,
  weekTwoQ2OptionFour,
  weekTwoQ2OptionFive,

  // Week 2 Question 5 responses
  weekTwoQ5OptionOne,
  weekTwoQ5OptionTwo,
  weekTwoQ5OptionThree,
  weekTwoQ5OptionFour,
  weekTwoQ5OptionFive,

  // Week 2 Questions 7 responses
  weekTwoQ7OptionOne,
  weekTwoQ7OptionTwo,
  weekTwoQ7OptionThree,
  weekTwoQ7OptionFour,
  weekTwoQ7OptionFive,

  // Week 2 Questions 8 responses
  weekTwoQ8OptionOne,
  weekTwoQ8OptionTwo,
  weekTwoQ8OptionThree,
  weekTwoQ8OptionFour,
  weekTwoQ8OptionFive,

  // Week 3 Question 2 responses
  weekThreeQ2OptionOne,
  weekThreeQ2OptionTwo,
  weekThreeQ2OptionThree,
  weekThreeQ2OptionFour,
  weekThreeQ2OptionFive,

  // Week 3 Question 5 responses
  weekThreeQ5OptionOne,
  weekThreeQ5OptionTwo,
  weekThreeQ5OptionThree,
  weekThreeQ5OptionFour,
  weekThreeQ5OptionFive,

  // Week 3 Question 6 responses
  weekThreeQ6OptionOne,
  weekThreeQ6OptionTwo,
  weekThreeQ6OptionThree,
  weekThreeQ6OptionFour,
  weekThreeQ6OptionFive,

  // Week 4 Question 1 responses
  weekFourQ1OptionOne,
  weekFourQ1OptionTwo,
  weekFourQ1OptionThree,
  weekFourQ1OptionFour,
  weekFourQ1OptionFive,

  // Week 4 Question 8 responses
  weekFourQ8OptionOne,
  weekFourQ8OptionTwo,
  weekFourQ8OptionThree,
  weekFourQ8OptionFour,
  weekFourQ8OptionFive,

  // Week 4 Question 9 responses
  weekFourQ9OptionOne,
  weekFourQ9OptionTwo,
  weekFourQ9OptionThree,
  weekFourQ9OptionFour,
  weekFourQ9OptionFive,

  // Week 4 Question 10 responses
  weekFourQ10OptionOne,
  weekFourQ10OptionTwo,
  weekFourQ10OptionThree,
  weekFourQ10OptionFour,
  weekFourQ10OptionFive,

  // Recommendations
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

    // Week 1
    averageAll,
    averageSchool,
    totalStudentsPercentage,

    // Week 1 Question 1 responses
    weekOneQ1OptionOne,
    weekOneQ1OptionTwo,
    weekOneQ1OptionThree,
    weekOneQ1OptionFour,
    weekOneQ1OptionFive,

    // Week 1 Question 5 responses
    weekOneQ5OptionOne,
    weekOneQ5OptionTwo,
    weekOneQ5OptionThree,
    weekOneQ5OptionFour,
    weekOneQ5OptionFive,

    // Week 1 Question 7 responses
    weekOneQ7OptionOne,
    weekOneQ7OptionTwo,
    weekOneQ7OptionThree,
    weekOneQ7OptionFour,
    weekOneQ7OptionFive,

    // Week 1 Question 8 responses
    weekOneQ8OptionOne,
    weekOneQ8OptionTwo,
    weekOneQ8OptionThree,
    weekOneQ8OptionFour,
    weekOneQ8OptionFive,

    // Week 1 Question 9 responses
    weekOneQ9OptionOne,
    weekOneQ9OptionTwo,
    weekOneQ9OptionThree,
    weekOneQ9OptionFour,
    weekOneQ9OptionFive,

    // Week 2 Question 2 responses
    weekTwoQ2OptionOne,
    weekTwoQ2OptionTwo,
    weekTwoQ2OptionThree,
    weekTwoQ2OptionFour,
    weekTwoQ2OptionFive,

    // Week 2 Question 5 responses
    weekTwoQ5OptionOne,
    weekTwoQ5OptionTwo,
    weekTwoQ5OptionThree,
    weekTwoQ5OptionFour,
    weekTwoQ5OptionFive,

    // Week 2 Questions 7 responses
    weekTwoQ7OptionOne,
    weekTwoQ7OptionTwo,
    weekTwoQ7OptionThree,
    weekTwoQ7OptionFour,
    weekTwoQ7OptionFive,

    // Week 2 Questions 8 responses
    weekTwoQ8OptionOne,
    weekTwoQ8OptionTwo,
    weekTwoQ8OptionThree,
    weekTwoQ8OptionFour,
    weekTwoQ8OptionFive,

    // Week 3 Question 2 responses
    weekThreeQ2OptionOne,
    weekThreeQ2OptionTwo,
    weekThreeQ2OptionThree,
    weekThreeQ2OptionFour,
    weekThreeQ2OptionFive,

    // Week 3 Question 5 responses
    weekThreeQ5OptionOne,
    weekThreeQ5OptionTwo,
    weekThreeQ5OptionThree,
    weekThreeQ5OptionFour,
    weekThreeQ5OptionFive,

    // Week 3 Question 6 responses
    weekThreeQ6OptionOne,
    weekThreeQ6OptionTwo,
    weekThreeQ6OptionThree,
    weekThreeQ6OptionFour,
    weekThreeQ6OptionFive,

    // Week 4 Question 1 responses
    weekFourQ1OptionOne,
    weekFourQ1OptionTwo,
    weekFourQ1OptionThree,
    weekFourQ1OptionFour,
    weekFourQ1OptionFive,

    // Week 4 Question 8 responses
    weekFourQ8OptionOne,
    weekFourQ8OptionTwo,
    weekFourQ8OptionThree,
    weekFourQ8OptionFour,
    weekFourQ8OptionFive,

    // Week 4 Question 9 responses
    weekFourQ9OptionOne,
    weekFourQ9OptionTwo,
    weekFourQ9OptionThree,
    weekFourQ9OptionFour,
    weekFourQ9OptionFive,

    // Week 4 Question 10 responses
    weekFourQ10OptionOne,
    weekFourQ10OptionTwo,
    weekFourQ10OptionThree,
    weekFourQ10OptionFour,
    weekFourQ10OptionFive,

    // Recommendations
    recommendationOne,
    recommendationTwo,
    recommendationThree,
    recommendationFour,
  } as IFinalResponseChapter1;

  return getChapterOneHtmlTemplate(params);
};
