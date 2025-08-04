// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { ISurveyResponse } from "../../../../../shared/types";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { processSurveyQuestion } from "../../../utils/survey-question-processor.util";

const SURVEY_QUESTIONS = {
  question1: {
    field: "Question 1 Response" as keyof ISurveyResponse,
    options: [
      "a) 0 - 2 Not feeling confident",
      "b) 3 - 4 A little confident",
      "c) 5 - 7 Average confident",
      "d) 8 & 9 Very confident",
      "e) 10  feeling really confident",
    ],
  },
  question5: {
    field: "Question 5 Response" as keyof ISurveyResponse,
    options: [
      "a) Not happy with it",
      "b) Somewhat disappointed",
      "c) Neutral/indifferent",
      "d) The experience met my expectations",
      "e) The experience exceeded my expectation",
    ],
  },
};
/**
 * Processes responses for Week 1, Question 1 of the survey.
 * This function counts the number of responses for each option
 * and returns an array of tuples containing the option and its corresponding count.
 *
 * @param responses - Array of survey responses for Week 1
 * @returns Array of tuples where each tuple contains the option string and the count of responses
 */
export const week1Question1Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question1;
  return processSurveyQuestion(responses, config.field, config.options, "counts");
};

/**
 * Processes responses for Week 1, Question 5 of the survey.
 * This function counts the number of responses for each option
 * and returns an array of tuples containing the option and its corresponding percentage.
 *
 * @param responses - Array of survey responses for Week 1
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week1Question5Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question5;
  return processSurveyQuestion(responses, config.field, config.options);
};

/**
 * Calculates the average confidence level based on the counts of responses
 * for each confidence option. The options are weighted by their midpoints.
 * @param optionsAndCounts - Array of tuples where each tuple contains the option string and its count
 * @returns The average confidence level rounded to two decimal places
 */
export const calculateAverageConfidence = (optionsAndCounts: [string, number][]): number => {
  // Define the midpoints for each confidence range
  const midpoints = [1, 3.5, 6, 8.5, 10];

  let weightedSum = 0;
  let totalResponses = 0;

  // Calculate weighted sum and total responses
  optionsAndCounts.forEach((option, index) => {
    const count = option[1]; // Get the count of responses for this option
    weightedSum += midpoints[index] * count; // Add the weighted value to the sum
    totalResponses += count; // Add the count to the total number of responses
  });

  // Calculate the average confidence level
  let averageConfidence = weightedSum / totalResponses;
  let roundedValue = Math.round(averageConfidence * 100) / 100;

  // Return the average confidence value
  return roundedValue;
};

/**
 * Calculates the participation percentage based on total students and total participation.
 * @param totalStudentsResponse - Array containing the total number of students
 * @param totalParticipationResponse - Array containing the total number of students who participated
 * @returns The participation percentage rounded to two decimal places
 */
export const calculateParticipationPercentage = (
  totalStudentsResponse: { "Total Students": number }[],
  totalParticipationResponse: { "Total Students Participation": number }[],
): number => {
  const totalStudents = totalStudentsResponse[0]["Total Students"];
  const totalParticipation = totalParticipationResponse[0]["Total Students Participation"];

  const participationPercentage = (totalParticipation / totalStudents) * 100;
  return parseFloat(participationPercentage.toFixed(2));
};
