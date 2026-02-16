import { z } from "zod";

/**
 * Schema for assessment query parameters
 */
export const assessmentQuerySchema = z.object({
  school_id: z
    .string()
    .regex(/^\d+$/, "school_id must be a valid number")
    .transform((val) => parseInt(val, 10))
    .optional()
    .nullable(),
  grade: z
    .enum(["6", "9", "10"], {
      errorMap: () => ({ message: "grade must be one of: 6, 9, 10" }),
    })
    .optional()
    .nullable(),
  section: z.string().optional().nullable(),
  startDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
    .optional(),
  endDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
    .optional(),
});

/**
 * Schema for assessment filters (after transformation)
 */
export const assessmentFilterSchema = z.object({
  school_id: z.number().nullable().optional(),
  grade: z.string().nullable().optional(),
  section: z.string().nullable().optional(),
  startDate: z.string().nullable().optional(),
  endDate: z.string().nullable().optional(),
});

/**
 * Type exports
 */
export type AssessmentQueryParams = z.infer<typeof assessmentQuerySchema>;
export type AssessmentFilterParams = z.infer<typeof assessmentFilterSchema>;
