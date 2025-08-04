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
    options: ["a) Always", "b) Most of the time", "c) Sometimes", "d) Rarely", "e) Never"],
  },
  question3: {
    field: "Question 3 Response" as keyof ISurveyResponse,
    options: ["a) Never", "b) Rarely", "c) Sometimes", "d) Most of the time", "e) Always"],
  },
  question6: {
    field: "Question 6 Response" as keyof ISurveyResponse,
    options: [
      "a) I get to see my friends",
      "b) I like learning new things",
      "c) I enjoy my teachers and classes",
      "d) School environment and extracurricular activities",
      "e) I don't really like school, but I come anyway",
    ],
  },
  question7: {
    field: "Question 7 Response" as keyof ISurveyResponse,
    options: [
      "a) I feel left out or don't have many friends",
      "b) Some classes are hard or confusing",
      "c) I don't feel excited or motivated",
      "d) I get bored or feel like I don't belong",
      "e) I actually do like school most days",
    ],
  },
};

// ============================================================================
// IMPLEMENTATION OF WEEK 2 QUESTION PROCESSORS
// ============================================================================
export const week2Question1Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question1;
  return processSurveyQuestion(responses, config.field, config.options);
};

export const week2Question3Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question3;
  return processSurveyQuestion(responses, config.field, config.options);
};

export const week2Question6Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question6;
  return processSurveyQuestion(responses, config.field, config.options);
};

export const week2Question7Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question7;
  return processSurveyQuestion(responses, config.field, config.options);
};
