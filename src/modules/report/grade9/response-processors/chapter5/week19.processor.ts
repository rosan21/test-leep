// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { ISurveyResponse } from "../../../../../shared/types";

export const week19Question1Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) STEM (Science, Technology, Engineering, Mathematics)",
    "b) Humanities (Social Sciences, Languages, Arts)",
    "c) Business and Economics",
    "d) Healthcare and Medicine",
    "e) Undecided",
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

export const week19Question2Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) Prioritize academics and limit extracurricular involvement",
    "b) Participate in a few meaningful extracurricular activities",
    "c) Engage in a wide range of extracurricular activities",
    "d) Focus solely on academics",
    "e) Not sure yet",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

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

export const week19Question6Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) Join academic clubs and organizations",
    "b) Seek help from teachers and counselors when needed",
    "c) Participate in study groups and tutoring sessions",
    "d) Attend workshops on time management and study skills",
    "e) Unsure of my approach yet",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  responses.forEach((response) => {
    const answer = response["Question 6 Response"];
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
