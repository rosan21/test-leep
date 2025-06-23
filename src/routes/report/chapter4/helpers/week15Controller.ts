import {SurveyResponse} from "../../../../types/surveyResponse"

export const week15Question1Responses = (
  responses: SurveyResponse[]
): [string, number][] => {
  const options = [
    "a) Not confident at all",
    "b) Not very confident",
    "c) Neutral",
    "d) Fairly confident",
    "e) Extremely confident",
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
  const totalResponses = Object.values(counts).reduce(
    (sum, count) => sum + count,
    0
  );

  // Convert counts to an array of key-value pairs with percentages
  return options.map((option) => {
    const count = counts[option];
    const percentage = totalResponses > 0 ? (count / totalResponses) * 100 : 0;
    return [option, Math.round(percentage * 100) / 100]; // Rounds to 2 decimal places
  });
};

export const week15Question5Responses = (
  responses: SurveyResponse[]
): [string, number][] => {
  const options = [
    "a) Love them, always excited",
    "b) Mostly enjoy, sometimes stressful",
    "c) Neutral, it depends on the project",
    "d) Dislike, find them tedious",
    "e) Hate them, always stressful",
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
  const totalResponses = Object.values(counts).reduce(
    (sum, count) => sum + count,
    0
  );

  // Convert counts to an array of key-value pairs with percentages
  return options.map((option) => {
    const count = counts[option];
    const percentage = totalResponses > 0 ? (count / totalResponses) * 100 : 0;
    return [option, Math.round(percentage * 100) / 100]; // Rounds to 2 decimal places
  });
};