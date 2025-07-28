// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { ISurveyResponse } from "../../../../../shared/types";

export const week20Question1Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) Creating a study schedule and planner",
    "b) Using goal-setting apps or tools",
    "c) Seeking guidance from teachers or counselors",
    "d) Sharing goals with friends or family for accountability",
    "e) Unsure of my approach yet",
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

export const week20Question5Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) Yes, I have clear goals for both timeframes",
    "b) I've set some short-term goals, but long-term goals are unclear",
    "c) I've set some long-term goals, but short-term goals are unclear",
    "d) I haven't set any goals yet",
    "e) I'm not sure how to differentiate between short-term and long-term goals",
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
