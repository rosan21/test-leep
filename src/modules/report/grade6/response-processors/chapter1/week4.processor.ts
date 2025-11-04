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
  question5: {
    field: "Question 5 Response" as keyof ISurveyResponse,
    options: [
      "a) Very confident",
      "b) Mostly confident",
      "c) Sometimes confident",
      "d) Rarely confident",
      "e) Not confident at all",
    ],
  },
  question6: {
    field: "Question 6 Response" as keyof ISurveyResponse,
    options: [
      "a) Distractions like phone, friends, or games",
      "b) I forget what I need to do",
      "c) I don’t understand the assignment",
      "d) I get bored or lose focus",
      "e) I don’t know",
    ],
  },
  question7: {
    field: "Question 7 Response" as keyof ISurveyResponse,
    options: [
      "a) Someone to check in and help me stay on track",
      "b) A schedule I can follow with breaks and reminders",
      "c) Tips and examples from other students",
      "d) I’m not sure — I need help figuring it out",
      "e) More workshops to help me with this",
    ],
  },
};

const SURVEY_QUESTIONS_WITH_RECOMMENDATIONS = {
  question1: {
    field: "Question 1 Response" as keyof ISurveyResponse,
    optionRecommendationPairs: [
      {
        option: "a) Always",
        recommendation: "Focus: Building a safe, welcoming space for students to reflect honestly.",
      },
      {
        option: "b) Most of the time",
        recommendation: "Assign them as peer leaders to model positive engagement and set culture.",
      },
      {
        option: "c) Sometimes",
        recommendation:
          "Encourage sharing of “what makes school feel good vs. tough” to normalize ups/downs.",
      },
      {
        option: "d) Rarely",
        recommendation: "Use icebreakers and small-group trust activities; emphasize belonging.",
      },
      {
        option: "e) Never",
        recommendation: "Use icebreakers and small-group trust activities; emphasize belonging.",
      },
    ],
  },
  question2: {
    field: "Question 2 Response" as keyof ISurveyResponse,
    optionRecommendationPairs: [
      {
        option: "a) Always",
        recommendation: "Focus: Create safe ways for students to practice relationship skills.",
      },
      {
        option: "b) Most of the time",
        recommendation:
          "Guided pair-share activities, friendship circles, and “find someone who…” games.",
      },
      {
        option: "c) Sometimes",
        recommendation: "Group challenges that require cooperation and shared problem-solving.",
      },
      {
        option: "d) Rarely",
        recommendation:
          "Encourage them to host/share positive experiences about making new friends.",
      },
      {
        option: "e) Never",
        recommendation: "Empower as “friendship ambassadors” who model inclusivity and kindness.",
      },
    ],
  },
  question3: {
    field: "Question 3 Response" as keyof ISurveyResponse,
    optionRecommendationPairs: [
      {
        option: "a) Never",
        recommendation: "Focus: Build speaking, listening, and nonverbal communication skills.",
      },
      {
        option: "b) Rarely",
        recommendation:
          " Practice active listening games (“repeat back what you heard”) to lower speaking pressure.",
      },
      {
        option: "c) Sometimes",
        recommendation:
          "Role-play conversations about common school scenarios (e.g., joining a group at lunch).",
      },
      {
        option: "d) Most of the time",
        recommendation: "Lead short partner or group introductions to practice clear speaking.",
      },
      {
        option: "e) Always",
        recommendation:
          "Act as communication role models; help reframe awkward or unclear student responses positively.",
      },
    ],
  },
  question4: {
    field: "Question 4 Response" as keyof ISurveyResponse,
    optionRecommendationPairs: [
      {
        option: "a) Never",
        recommendation: "Focus: Teach planning skills to reduce stress and build independence.",
      },
      {
        option: "b) Rarely",
        recommendation: "Simple daily checklists (morning/evening routines). Use visual planners.",
      },
      {
        option: "c) Sometimes",
        recommendation: "“Beat the clock” games where tasks are timed to show value of structure.",
      },
      {
        option: "d) Most of the time",
        recommendation:
          "Teach and practice short-term goal-setting (e.g., homework done before TV).",
      },
      {
        option: "e) Always",
        recommendation:
          "Mentor peers by sharing tips and demonstrating organization (agenda use, prioritizing tasks).",
      },
    ],
  },
};

// ============================================================================
// IMPLEMENTATION OF WEEK 2 QUESTION PROCESSORS
// ============================================================================
export const week4Question5Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question5;
  return processSurveyQuestion(responses, config.field, config.options);
};

export const week4Question6Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question6;
  return processSurveyQuestion(responses, config.field, config.options);
};

export const week4Question7Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question7;
  return processSurveyQuestion(responses, config.field, config.options);
};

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
