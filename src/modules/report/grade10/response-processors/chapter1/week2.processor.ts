// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { ISurveyResponse } from "../../../../../shared/types";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { processSurveyQuestion } from "../../../utils/survey-question-processor.util";

// ============================================================================
// CONFIGURATION
// ============================================================================
const SURVEY_QUESTIONS = {
  question2: {
    field: "Question 2 Response" as keyof ISurveyResponse,
    options: [
      "a) I haven’t thought about it",
      "b) A little bit",
      "c) Kind of",
      "d) Mostly",
      "e) Yes, I can see it clearly",
    ],
  },
  question5: {
    field: "Question 5 Response" as keyof ISurveyResponse,
    options: ["a) Not really", "b) Maybe", "c) Kind of", "d) I think so", "e) Absolutely"],
  },

  question7: {
    field: "Question 7 Response" as keyof ISurveyResponse,
    options: ["a) Never", "b) Rarely", "c) Sometimes", "d) Often", "e) Almost always"],
  },

  question8: {
    field: "Question 8 Response" as keyof ISurveyResponse,
    options: [
      "a) Yes, I feel supported and have a good plan.",
      "b) Kind of, but I still need more help figuring things out.",
      "c) Still trying to decide that but would like more help definitely.",
      "d) Not really, I don’t feel like I have a clear plan yet.",
      "e) No, I don’t feel like I’ve started thinking about my purpose yet.",
    ],
  },
};

// ============================================================================
// IMPLEMENTATION OF WEEK 2 QUESTION PROCESSORS
// ============================================================================
export const week2Question2Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question2;
  return processSurveyQuestion(responses, config.field, config.options);
};

export const week2Question5Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question5;
  return processSurveyQuestion(responses, config.field, config.options);
};

export const week2Question7Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question7;
  return processSurveyQuestion(responses, config.field, config.options);
};

export const week2Question8Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question8;
  return processSurveyQuestion(responses, config.field, config.options);
};
