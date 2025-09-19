// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { ISurveyResponse } from "../../../shared/types";

/**
 * Generic function to process survey responses for any question.
 * Counts responses for each option and returns either counts or percentages.
 *
 * @param responses - Array of survey responses
 * @param questionField - The field name in the response object
 * @param options - Array of valid options for the question
 * @param returnType - Whether to return 'counts' or 'percentage' (default: 'percentage')
 * @returns Array of tuples where each tuple contains the option string and its count/percentage
 */
export const processSurveyQuestion = (
  responses: ISurveyResponse[],
  questionField: keyof ISurveyResponse,
  options: readonly string[],
  returnType: "counts" | "percentage" = "percentage",
): [string, number][] => {
  // Initialize counts to zero for each option
  const counts: { [key: string]: number } = {};
  options.forEach((option) => (counts[option] = 0));

  // Count the responses
  responses.forEach((response) => {
    const answer = response[questionField];
    if (answer && typeof answer === "string" && counts.hasOwnProperty(answer)) {
      counts[answer]++;
    }
  });

  // Return counts if requested
  if (returnType === "counts") {
    return options.map((option) => [option, counts[option]]);
  }

  // Calculate total responses for percentage calculation
  const totalResponses = Object.values(counts).reduce((sum, count) => sum + count, 0);

  // Convert counts to percentages
  return options.map((option) => {
    const count = counts[option];
    const percentage = totalResponses > 0 ? (count / totalResponses) * 100 : 0;
    return [option, Math.round(percentage * 100) / 100]; // Rounds to 2 decimal places
  });
};

// ============================================================================
// UTILITY FUNCTION
// ============================================================================
/**
 * Generic function to process survey responses for questions with recommendations.
 * Counts responses for each option and returns tuples containing the option,
 * its corresponding recommendation, and the percentage.
 * @param responses - Array of survey responses
 * @param questionField - The field name in the response object
 * @param optionRecommendationPairs - Array of objects containing option-recommendation pairs
 * @returns Array of tuples where each tuple contains [option, recommendation, percentage]
 */
export const processSurveyQuestionWithRecommendations = (
  responses: ISurveyResponse[],
  questionField: keyof ISurveyResponse,
  optionRecommendationPairs: { option: string; recommendation: string }[],
): [string, string, number][] => {
  // Extract just the options for counting
  const options = optionRecommendationPairs.map((pair) => pair.option);

  // Initialize counts to zero for each option
  const counts: { [key: string]: number } = {};
  options.forEach((option) => (counts[option] = 0));

  // Count the responses
  responses.forEach((response) => {
    const answer = response[questionField];
    if (answer && typeof answer === "string" && counts.hasOwnProperty(answer)) {
      counts[answer]++;
    }
  });

  // Calculate total responses for percentage calculation
  const totalResponses = Object.values(counts).reduce((sum, count) => sum + count, 0);

  // Convert counts to an array of tuples with option, recommendation, and percentage
  return optionRecommendationPairs.map(({ option, recommendation }) => {
    const count = counts[option];
    const percentage = totalResponses > 0 ? (count / totalResponses) * 100 : 0;
    return [option, recommendation, Math.round(percentage * 100) / 100];
  });
};
