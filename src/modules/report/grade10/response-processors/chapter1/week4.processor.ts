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
  question1: {
    field: "Question 1 Response" as keyof ISurveyResponse,
    options: ["a) Not at all", "b) A little", "c) Kind of", "d) Yes", "e) Absolutely"],
  },

  question8: {
    field: "Question 8 Response" as keyof ISurveyResponse,
    options: ["a) Never", "b) Rarely", "c) Sometimes", "d) Often", "e) Almost always"],
  },

  question9: {
    field: "Question 9 Response" as keyof ISurveyResponse,
    options: [
      "a) I ignore it",
      "b) I get defensive or upset",
      "c) I think about it later",
      "d) I try to use it in my next assignment",
      "e) I reflect and make time to improve right away",
    ],
  },

  question10: {
    field: "Question 10 Response" as keyof ISurveyResponse,
    options: [
      "a) I don’t think about the future",
      "b) I wish I did more",
      "c) Sometimes I try",
      "d) I often connect the two",
      "e) I always use time to build toward my future",
    ],
  },
};

// ============================================================================
// IMPLEMENTATION OF WEEK 4 QUESTION PROCESSORS
// ============================================================================
export const week4Question1Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question1;
  return processSurveyQuestion(responses, config.field, config.options);
};

export const week4Question8Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question8;
  return processSurveyQuestion(responses, config.field, config.options);
};

export const week4Question9Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question9;
  return processSurveyQuestion(responses, config.field, config.options);
};

export const week4Question10Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question10;
  return processSurveyQuestion(responses, config.field, config.options);
};
