import { SurveyResponse } from "../../../../types/surveyResponse";

export const week10and11Question1Responses = (
  responses: SurveyResponse[]
): [string, number][] => {
  const options = [
    "a) Pre Contemplation",
    "b) Contemplation",
    "c) Preparation",
    "d) Action",
    "e) Maintenance",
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

export const week10and11Question2Responses = (
    responses: SurveyResponse[]
  ): [string, number][] => {
    const options = [
      "a) Anxious and uncomfortable since I am unsure about what to expect",
      "b) Overwhelmed and in need of support from others",
      "c) Indifferent and unbothered  since change doesn’t bother you much",
      "d) Confident and prepared to face the change head on",
      "e) Excited and ready for new opportunities change brings",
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


  export const week10and11Question6Responses = (
    responses: SurveyResponse[]
  ): [string, number][] => {
    const options = [
      "a) Overwhelmed and finding it difficult to handle",
      "b) Struggling to adapt and cope with the changes",
      "c) Neutral, not experiencing significant changes",
      "d) Mostly positive, with some minor concerns",
      "e) Excited and motivated to embrace new opportunities",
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