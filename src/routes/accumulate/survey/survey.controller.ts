import { Request, Response, NextFunction } from "express";
import { survey } from "../../../queries/accumulate/survey.query";
import { runQuery } from "../../../controllers/commonController";

// Define interfaces for type safety
interface CurrentSurveyData {
  form_id: string;
  survey_name: string;
  school_id: string;
  grade: string;
  section: string;
  total_students: number;
  submitters: number;
  submission_percentage: number;
}

interface TransformedSurveyData {
  school: string;
  chart: string;
  grade: string;
  week: string;
  labels: string[];
  data: {
    label: string;
    data: number[];
  }[];
}

/**
 * Transforms survey data from current API format to required chart format
 * @param surveyData - Array of current survey data objects
 * @param chartType - Type of chart (default: "surveysChart")
 * @returns Transformed data object ready for chart rendering
 */
function transformSurveyData(
  surveyData: CurrentSurveyData[],
  chartType: string = "surveysChart"
): TransformedSurveyData {
  if (!surveyData || surveyData.length === 0) {
    throw new Error("Survey data array cannot be empty");
  }

  // Extract common properties from first item (assuming all items have same school, grade, etc.)
  const firstItem = surveyData[0];
  
  // Extract week number from survey_name (assumes format like "Week 1 - ...")
  const weekMatch = firstItem.survey_name.match(/Week\s+(\d+)/i);
  const week = weekMatch ? weekMatch[1] : "1";
  
  // Extract grade number from grade field (assumes format like "grade-9")
  const gradeMatch = firstItem.grade.match(/grade-(\d+)/i);
  const grade = gradeMatch ? gradeMatch[1] : firstItem.grade;
  
  // Create labels from section names and completion percentages
  const labels = surveyData.map(item => item.section);
  
  // Extract completion percentages
  const completionPercentages = surveyData.map(item => 
    Math.round(item.submission_percentage * 100) / 100 // Round to 2 decimal places
  );
  
  return {
    school: firstItem.school_id,
    chart: chartType,
    grade: grade,
    week: week,
    labels: labels,
    data: [
      {
        label: "Completion %",
        data: completionPercentages
      }
    ]
  };
}

export const surveyController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Extract required and optional filter parameters from the query string
    const form_id = req.query.form_id;
    const school_id = req.query.school_id;
    const grade = req.query.grade;

    // Prepare parameters array for the query
    const params = [
      form_id,
      form_id, // Outer SELECT: form_id (for output and survey_name subquery)
      school_id,
      grade, // Outer SELECT: school_id, grade
      school_id,
      school_id, // Total: school_id check, value
      grade,
      grade, // Total: grade check, value
      form_id, // Submitters: form_id
      school_id,
      school_id, // Submitters: school_id check, value
      grade,
      grade, // Submitters: grade check, value
    ];

    // Execute the query with the parameters
    const [surveyQuery] = await Promise.all([runQuery(survey(), params)]);

    const transformedData = transformSurveyData(surveyQuery);

    res.status(200).json(transformedData);
  } catch (error) {
    next(error);
  }
};
