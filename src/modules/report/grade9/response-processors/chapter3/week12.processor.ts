// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { ISurveyResponse } from "../../../../../shared/types/survey-response.types";

/**
 * Processes responses for Week 12, Question 1 of the survey.
 * This function counts the number of responses for each grit level option
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 12
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week12Question1Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) Not very gritty, I tend to give up easily",
    "b) I struggle to stay motivated when things get tough",
    "c) I try my best to persevere, but sometimes it's hard",
    "d) I am quite resilient and persistent",
    "e) I am extremely gritty and never back down from challenges",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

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
 * Processes responses for Week 12, Question 5 of the survey.
 * This function counts the number of responses for each option regarding setbacks
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 12
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week12Question5Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) I feel defeated and give up easily",
    "b) I get upset but eventually move on and try again",
    "c) I reflect on what went wrong and learn from my mistakes",
    "d) I use setbacks as motivation to work harder and improve",
    "e) I see failures as opportunities for growth and embrace them",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  responses.forEach((response) => {
    const answer = response["Question 5 Response"];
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
