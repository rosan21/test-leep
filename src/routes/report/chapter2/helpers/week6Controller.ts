import { SurveyResponse } from "../../../../types/surveyResponse";

export const week6Question1Responses = (
    responses: SurveyResponse[]
  ): [string, number][] => {
    const options = [
      "a) Sports teams and other social clubs",
      "b) Volunteer opportunities within school",
      "c) Building relationships with Teacher and Staff",
      "d) Initiate my own projects and propose them to school",
      "e) Other or none identified as of yet",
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
  
  export const week6Question2Responses = (
      responses: SurveyResponse[]
    ): [string, number][] => {
      const options = [
        "a) Sports teams and other social clubs",
        "b) Volunteer opportunities within school",
        "c) Building relationships with Teacher and Staff",
        "d) Initiate my own projects and propose them to school",
        "e) Other or none identified as of yet",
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
  
    export const week6Question3Responses = (
      responses: SurveyResponse[]
    ): [string, number][] => {
      const options = [
        "a) Extremely Uncommitted",
        "b) Not very committed",
        "c) I am not sure how committed I am",
        "d) I am committed",
        "e) There is no doubt I am committed to completing",
      ];
    
      const counts: { [key: string]: number } = {};
    
      // Initialize counts to zero for each option
      options.forEach((option) => (counts[option] = 0));
    
      // Count the responses for Question 5
      responses.forEach((response) => {
        const answer = response["Question 3 Response"];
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