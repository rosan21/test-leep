import { StatusCodes } from "http-status-codes";
import { Request, Response, NextFunction } from "express";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { ApiResponseBuilder } from "../../../../shared/utils/response-builder.util";

// ============================================================================
// VALIDATION FUNCTIONS
// ============================================================================

/**
 * Generic report validation (reusable for all chapters)
 */
export const validateReportParams = (req: Request, res: Response, next: NextFunction) => {
  const { school_id, section, teacher_name } = req.query;
  const errors: string[] = [];

  // Validate school_id (required)
  if (!school_id) {
    errors.push("school_id is required");
  } else {
    const schoolIdNum = Number(school_id);
    if (isNaN(schoolIdNum) || schoolIdNum <= 0 || !Number.isInteger(schoolIdNum)) {
      errors.push("school_id must be a positive integer");
    }
  }

  // Validate section (optional)
  if (section) {
    if (typeof section !== "string" || section.trim().length === 0) {
      errors.push("section must be a non-empty string");
    } else if (section.length < 1) {
      errors.push("section must be at least 1 character long");
    } else if (!/^[A-Za-z0-9]+$/.test(section)) {
      errors.push("section must contain only letters and numbers");
    }
  }

  // Validate teacher_name (optional)
  if (teacher_name) {
    if (typeof teacher_name !== "string" || teacher_name.trim().length === 0) {
      errors.push("teacher_name must be a non-empty string");
    } else if (teacher_name.length < 2 || teacher_name.length > 100) {
      errors.push("teacher_name must be between 2 and 100 characters long");
    } else if (!/^[A-Za-z\s]+$/.test(teacher_name)) {
      errors.push("teacher_name must contain only letters and spaces");
    }
  }

  // If there are validation errors, return them
  if (errors.length > 0) {
    const response = ApiResponseBuilder.error("Validation failed", {
      code: StatusCodes.BAD_REQUEST,
      details: errors.join(", "),
      requestId: req.headers["x-request-id"] as string | undefined,
    });

    return res.status(StatusCodes.BAD_REQUEST).json(response);
  }

  // If validation passes, proceed to next middleware/controller
  next();
};
