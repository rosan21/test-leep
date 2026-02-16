import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";

/**
 * Validation target - which part of the request to validate
 */
type ValidationTarget = "body" | "query" | "params";

/**
 * Formats Zod validation errors into a user-friendly format
 */
const formatZodErrors = (error: ZodError): string[] => {
  return error.errors.map((err) => {
    const path = err.path.join(".");
    return path ? `${path}: ${err.message}` : err.message;
  });
};

/**
 * Creates a validation middleware for the specified request target
 *
 * @param schema - Zod schema to validate against
 * @param target - Part of request to validate (body, query, or params)
 * @returns Express middleware function
 *
 * @example
 * // Validate query parameters
 * router.get('/assessments',
 *   validate(assessmentQuerySchema, 'query'),
 *   assessmentController
 * );
 *
 * @example
 * // Validate request body
 * router.post('/users',
 *   validate(createUserSchema, 'body'),
 *   userController
 * );
 */
export const validate = (schema: ZodSchema, target: ValidationTarget = "body") => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      const dataToValidate = req[target];
      const result = schema.safeParse(dataToValidate);

      if (!result.success) {
        const errors = formatZodErrors(result.error);
        const errorResponse = ApiResponseBuilder.error("Validation failed", {
          code: "VALIDATION_ERROR",
          details: errors.join("; "),
          requestId: req.headers["x-request-id"] as string | undefined,
        });

        res.status(400).json(errorResponse);
        return;
      }

      // Replace the request data with the parsed/transformed data
      // This allows transformations (like string to number) to be applied
      req[target] = result.data;

      next();
    } catch (error) {
      next(error);
    }
  };
};

/**
 * Validates request query parameters
 *
 * @param schema - Zod schema to validate against
 * @returns Express middleware function
 */
export const validateQuery = (schema: ZodSchema) => validate(schema, "query");

/**
 * Validates request body
 *
 * @param schema - Zod schema to validate against
 * @returns Express middleware function
 */
export const validateBody = (schema: ZodSchema) => validate(schema, "body");

/**
 * Validates route parameters
 *
 * @param schema - Zod schema to validate against
 * @returns Express middleware function
 */
export const validateParams = (schema: ZodSchema) => validate(schema, "params");

/**
 * Validates multiple parts of the request at once
 *
 * @param schemas - Object containing schemas for each target
 * @returns Express middleware function
 *
 * @example
 * router.put('/users/:id',
 *   validateAll({
 *     params: userIdSchema,
 *     body: updateUserSchema,
 *   }),
 *   userController
 * );
 */
export const validateAll = (schemas: Partial<Record<ValidationTarget, ZodSchema>>) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const allErrors: string[] = [];

    for (const [target, schema] of Object.entries(schemas)) {
      if (schema) {
        const dataToValidate = req[target as ValidationTarget];
        const result = schema.safeParse(dataToValidate);

        if (!result.success) {
          const errors = formatZodErrors(result.error);
          allErrors.push(...errors.map((e) => `${target}.${e}`));
        } else {
          req[target as ValidationTarget] = result.data;
        }
      }
    }

    if (allErrors.length > 0) {
      const errorResponse = ApiResponseBuilder.error("Validation failed", {
        code: "VALIDATION_ERROR",
        details: allErrors.join("; "),
        requestId: req.headers["x-request-id"] as string | undefined,
      });

      res.status(400).json(errorResponse);
      return;
    }

    next();
  };
};
