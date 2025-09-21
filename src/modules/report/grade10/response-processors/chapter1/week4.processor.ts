// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { ISurveyResponse } from "../../../../../shared/types";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import {
  processSurveyQuestion,
  processSurveyQuestionWithRecommendations,
} from "../../../utils/survey-question-processor.util";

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

const SURVEY_QUESTIONS_WITH_RECOMMENDATIONS = {
  question1: {
    field: "Question 1 Response" as keyof ISurveyResponse,
    optionRecommendationPairs: [
      {
        option: "a) Not at all",
        recommendation: "Focus: Building a safe, welcoming space for students to reflect honestly.",
      },
      {
        option: "b) A little",
        recommendation: "Use icebreakers and small-group trust activities; emphasize belonging.",
      },
      {
        option: "c) Kind of",
        recommendation:
          "Encourage sharing of “what makes school feel good vs. tough” to normalize ups/downs.",
      },
      {
        option: "d) Yes",
        recommendation:
          " Assign them as peer leaders to model positive engagement and set culture.",
      },
      {
        option: "e) Absolutely",
        recommendation: "Assign them as peer leaders to model positive engagement and set culture.",
      },
    ],
  },
  question2: {
    field: "Question 2 Response" as keyof ISurveyResponse,
    optionRecommendationPairs: [
      {
        option: "a) Never",
        recommendation: "Focus: Helping students connect their daily work to bigger goals.",
      },
      {
        option: "b) Not really",
        recommendation:
          "Start with vision boards or short reflection prompts (“What excites me outside of school?”).",
      },
      {
        option: "c) Sometimes",
        recommendation:
          "Use storytelling from relatable role models who discovered their “why” later.",
      },
      {
        option: "d) Yes",
        recommendation: "Guide them in drafting personal “why statements” tied to future goals.",
      },
      {
        option: "e) Love them",
        recommendation:
          " Empower them to mentor peers by sharing their journey and fueling group discussion",
      },
    ],
  },
  question3: {
    field: "Question 3 Response" as keyof ISurveyResponse,
    optionRecommendationPairs: [
      {
        option: "a) Not really",
        recommendation: "Focus: Reframing failure as a stepping stone, not a dead end.",
      },
      {
        option: "b) Sometimes",
        recommendation: "Provide low-risk practice activities where “mistakes = learning points.”",
      },
      {
        option: "c) Kind of",
        recommendation:
          "Use reflection journals where students identify 1 past setback and the lesson learned.",
      },
      {
        option: "d) Yes",
        recommendation: "Engage in structured peer-sharing (“My comeback story”).",
      },
      {
        option: "e) Love it",
        recommendation:
          "Position them as “resilience coaches” to encourage peers during activities.",
      },
    ],
  },
  question4: {
    field: "Question 4 Response" as keyof ISurveyResponse,
    optionRecommendationPairs: [
      {
        option: "a) I always stop",
        recommendation: "Focus: Training students to see ability as expandable through effort.",
      },
      {
        option: "b) Sometimes",
        recommendation:
          "Introduce growth mindset through simple, visual games (e.g., brain-as-a-muscle analogy).",
      },
      {
        option: "c) I try",
        recommendation:
          "Run activities contrasting fixed vs. growth phrases (“I can’t do this” → “I can’t do this yet”).",
      },
      {
        option: "d) I keep going",
        recommendation:
          "Have students set SMART goals and track progress in real-time (LEEP points tied in).",
      },
      {
        option: "e) I push through",
        recommendation:
          "Encourage them to be mindset champions by spotting and rephrasing fixed-mindset talk in class.",
      },
    ],
  },
};

// ============================================================================
// IMPLEMENTATION OF WEEK 4 QUESTION PROCESSORS
// ============================================================================
// export const week4Question1Responses = (responses: ISurveyResponse[]): [string, number][] => {
//   const config = SURVEY_QUESTIONS.question1;
//   return processSurveyQuestion(responses, config.field, config.options);
// };

export const week4Question1Responses = (
  responses: ISurveyResponse[],
): [string, string, number][] => {
  const config = SURVEY_QUESTIONS_WITH_RECOMMENDATIONS.question1;
  return processSurveyQuestionWithRecommendations(
    responses,
    config.field,
    config.optionRecommendationPairs,
  );
};

export const week4Question2Responses = (
  responses: ISurveyResponse[],
): [string, string, number][] => {
  const config = SURVEY_QUESTIONS_WITH_RECOMMENDATIONS.question2;
  return processSurveyQuestionWithRecommendations(
    responses,
    config.field,
    config.optionRecommendationPairs,
  );
};

export const week4Question3Responses = (
  responses: ISurveyResponse[],
): [string, string, number][] => {
  const config = SURVEY_QUESTIONS_WITH_RECOMMENDATIONS.question3;
  return processSurveyQuestionWithRecommendations(
    responses,
    config.field,
    config.optionRecommendationPairs,
  );
};

export const week4Question4Responses = (
  responses: ISurveyResponse[],
): [string, string, number][] => {
  const config = SURVEY_QUESTIONS_WITH_RECOMMENDATIONS.question4;
  return processSurveyQuestionWithRecommendations(
    responses,
    config.field,
    config.optionRecommendationPairs,
  );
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
