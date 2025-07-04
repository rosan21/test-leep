// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { ISurveyResponse } from "../../../../../shared/types/survey-response.types";

/**
 * Processes responses for Week 5, Question 1 of the survey.
 * This function counts the number of responses for each confidence level option
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 5
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week5Question1Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) Not at all",
    "b) Slightly",
    "c) Moderately",
    "d) Quite a bit",
    "e) Completely",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  // Count the responses for Question 5
  responses.forEach((response) => {
    const answer = response["Question 1 Response"];
    if (answer && counts.hasOwnProperty(answer)) {
      counts[answer]++;
    }
  });

  // Total number of responses
  const totalResponses = Object.values(counts).reduce((sum, count) => sum + count, 0);

  // Convert counts to an array of key-value pairs with percentages
  return options.map((option) => {
    const count = counts[option];
    const percentage = totalResponses > 0 ? (count / totalResponses) * 100 : 0;
    return [option, Math.round(percentage * 100) / 100]; // Rounds to 2 decimal places
  });
};

/**
 * Processes responses for Week 5, Question 2 of the survey.
 * This function counts the number of responses for each option regarding setbacks
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 5
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week5Question2Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) I tend to give up when I face setbacks",
    "b) I find setbacks frustrating and demotivating",
    "c) I am neutral in my feelings around setbacks",
    "d) I try to stay positive, but setbacks can be discouraging",
    "e) I see setbacks as opportunities to learn and grow",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  // Count the responses for Question 5
  responses.forEach((response) => {
    const answer = response["Question 2 Response"];
    if (answer && counts.hasOwnProperty(answer)) {
      counts[answer]++;
    }
  });

  // Total number of responses
  const totalResponses = Object.values(counts).reduce((sum, count) => sum + count, 0);

  // Convert counts to an array of key-value pairs with percentages
  return options.map((option) => {
    const count = counts[option];
    const percentage = totalResponses > 0 ? (count / totalResponses) * 100 : 0;
    return [option, Math.round(percentage * 100) / 100]; // Rounds to 2 decimal places
  });
};
