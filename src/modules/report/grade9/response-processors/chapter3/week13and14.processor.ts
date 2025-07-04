// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { ISurveyResponse } from "../../../../../shared/types/survey-response.types";

/**
 * Processes responses for Week 13 and 14, Question 1 of the survey.
 * This function counts the number of responses for each time management option
 * and returns an array of tuples containing the option, a recommendation based on the response, and the percentage of responses.
 * @param responses - Array of survey responses for Week 13 and 14
 * @returns Array of tuples where each tuple contains the option string, recommendation, and percentage of responses
 */
export const week13and14Question1Responses = (
  responses: ISurveyResponse[],
): [string, string, number][] => {
  const options = [
    "a) Not at all",
    "b) Somewhat",
    "c) Moderately",
    "d) Very well",
    "e) Exceptionally well",
  ];

  const recommendations = [
    "Develop a “Time Management Bootcamp” during the first month of school to instill foundational skills.",
    "Provide structured daily routines in classrooms, such as designated time to plan homework and prioritize tasks.",
    "Partner with parents by hosting a “Time Management Night” to teach families how to support their students in staying organized.",
    "Provide school-wide challenges, such as 'Plan Your Week' competitions, where students can win rewards for effective planning.",
    "Other",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  // Count the responses for Question 1
  responses.forEach((response) => {
    const answer = response["Question 1 Response"];
    if (answer && counts.hasOwnProperty(answer)) {
      counts[answer]++;
    }
  });

  // Total number of responses
  const totalResponses = Object.values(counts).reduce((sum, count) => sum + count, 0);

  // Convert counts to an array of key-value pairs with percentages and recommendations
  return options.map((option, index) => {
    const count = counts[option];
    const percentage = totalResponses > 0 ? (count / totalResponses) * 100 : 0;
    const recommendation = recommendations[index]; // Get the corresponding recommendation
    return [option, recommendation, Math.round(percentage * 100) / 100]; // Return as an array
  });
};

/**
 * Processes responses for Week 13 and 14, Question 2 of the survey.
 * This function counts the number of responses for each emotional response to change option
 * and returns an array of tuples containing the option, a recommendation based on the response, and the percentage of responses.
 * @param responses - Array of survey responses for Week 13 and 14
 * @returns Array of tuples where each tuple contains the option string, recommendation, and percentage of responses
 */
export const week13and14Question2Responses = (
  responses: ISurveyResponse[],
): [string, string, number][] => {
  const options = ["a) Almost always", "b) Often", "c) Sometimes", "d) Rarely", "e) Never"];

  const recommendations = [
    "Continue hosting orientation programs for 9th graders to help them transition smoothly into high school.",
    "Provide ongoing check-ins with school counselors to address emotional responses to change.",
    "Schedule monthly 'Change Chats' where students can ask questions and voice concerns about upcoming school initiatives or changes.",
    "Create visual aids (e.g., posters, infographics) explaining upcoming changes in a clear and student-friendly way.",
    "Other",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  // Count the responses for Question 1
  responses.forEach((response) => {
    const answer = response["Question 2 Response"];
    if (answer && counts.hasOwnProperty(answer)) {
      counts[answer]++;
    }
  });

  // Total number of responses
  const totalResponses = Object.values(counts).reduce((sum, count) => sum + count, 0);

  // Convert counts to an array of key-value pairs with percentages and recommendations
  return options.map((option, index) => {
    const count = counts[option];
    const percentage = totalResponses > 0 ? (count / totalResponses) * 100 : 0;
    const recommendation = recommendations[index]; // Get the corresponding recommendation
    return [option, recommendation, Math.round(percentage * 100) / 100]; // Return as an array
  });
};

/**
 * Processes responses for Week 13 and 14, Question 3 of the survey.
 * This function counts the number of responses for each prioritization strategy option
 * and returns an array of tuples containing the option, a recommendation based on the response, and the percentage of responses.
 * @param responses - Array of survey responses for Week 13 and 14
 * @returns Array of tuples where each tuple contains the option string, recommendation, and percentage of responses
 */
export const week13and14Question3Responses = (
  responses: ISurveyResponse[],
): [string, string, number][] => {
  const options = [
    "a) I struggle to prioritize",
    "b) I prioritize based on importance",
    "c) prioritize based on what I enjoy",
    "d) I prioritize based on my friends",
    "e) I prioritize based on due dates",
  ];

  const recommendations = [
    "Create reflection exercises where students document and celebrate how they overcame a tough challenge.",
    "Pair students with mentors (teachers or community members) who can encourage perseverance during difficult times.",
    "Introduce a “Grit Tracker” where students log their goals and progress, rewarding effort over time.",
    "Develop a peer accountability system where students encourage and support each other to stay committed to long-term goals.",
    "Create a “Resilience Week” with activities and challenges designed to push students out of their comfort zones.",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  // Count the responses for Question 1
  responses.forEach((response) => {
    const answer = response["Question 3 Response"];
    if (answer && counts.hasOwnProperty(answer)) {
      counts[answer]++;
    }
  });

  // Total number of responses
  const totalResponses = Object.values(counts).reduce((sum, count) => sum + count, 0);

  // Convert counts to an array of key-value pairs with percentages and recommendations
  return options.map((option, index) => {
    const count = counts[option];
    const percentage = totalResponses > 0 ? (count / totalResponses) * 100 : 0;
    const recommendation = recommendations[index]; // Get the corresponding recommendation
    return [option, recommendation, Math.round(percentage * 100) / 100]; // Return as an array
  });
};

/**
 * Processes responses for Week 13 and 14, Question 8 of the survey.
 * This function counts the number of responses for each option regarding confidence in academic performance
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 13 and 14
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week13and14Question8Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = ["a) Poor", "b) Below Average", "c) Average", "d) Above Average", "e) Excellent"];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  // Count the responses for Question 5
  responses.forEach((response) => {
    const answer = response["Question 8 Response"];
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
