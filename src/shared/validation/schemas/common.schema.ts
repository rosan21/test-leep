import { z } from "zod";

/**
 * Common validation schemas used across the application
 */

/**
 * Schema for pagination parameters
 */
export const paginationSchema = z.object({
  page: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 1))
    .pipe(z.number().min(1).default(1)),
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 10))
    .pipe(z.number().min(1).max(100).default(10)),
});

/**
 * Schema for date range parameters
 */
export const dateRangeSchema = z
  .object({
    startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format"),
    endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format"),
  })
  .refine(
    (data) => {
      const start = new Date(data.startDate);
      const end = new Date(data.endDate);
      return start <= end;
    },
    {
      message: "startDate must be before or equal to endDate",
      path: ["startDate"],
    },
  );

/**
 * Schema for optional date range parameters
 */
export const optionalDateRangeSchema = z
  .object({
    startDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
      .optional(),
    endDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
      .optional(),
  })
  .refine(
    (data) => {
      if (data.startDate && data.endDate) {
        const start = new Date(data.startDate);
        const end = new Date(data.endDate);
        return start <= end;
      }
      return true;
    },
    {
      message: "startDate must be before or equal to endDate",
      path: ["startDate"],
    },
  );

/**
 * Schema for numeric ID parameter (from query string)
 */
export const numericIdSchema = z
  .string()
  .regex(/^\d+$/, "Must be a valid numeric ID")
  .transform((val) => parseInt(val, 10));

/**
 * Schema for optional numeric ID parameter
 */
export const optionalNumericIdSchema = z
  .string()
  .regex(/^\d+$/, "Must be a valid numeric ID")
  .transform((val) => parseInt(val, 10))
  .optional()
  .nullable();

/**
 * Schema for UUID parameter
 */
export const uuidSchema = z.string().uuid("Must be a valid UUID");

/**
 * Schema for school filter (commonly used across endpoints)
 */
export const schoolFilterSchema = z.object({
  school_id: z
    .string()
    .regex(/^\d+$/, "school_id must be a valid number")
    .transform((val) => parseInt(val, 10)),
});

/**
 * Schema for optional school filter
 */
export const optionalSchoolFilterSchema = z.object({
  school_id: z
    .string()
    .regex(/^\d+$/, "school_id must be a valid number")
    .transform((val) => parseInt(val, 10))
    .optional()
    .nullable(),
});

/**
 * Schema for grade filter
 */
export const gradeFilterSchema = z.object({
  grade: z.enum(["6", "9", "10"], {
    errorMap: () => ({ message: "grade must be one of: 6, 9, 10" }),
  }),
});

/**
 * Schema for optional grade filter
 */
export const optionalGradeFilterSchema = z.object({
  grade: z
    .enum(["6", "9", "10"], {
      errorMap: () => ({ message: "grade must be one of: 6, 9, 10" }),
    })
    .optional()
    .nullable(),
});

/**
 * Schema for section filter
 */
export const sectionFilterSchema = z.object({
  section: z.string().min(1, "section is required"),
});

/**
 * Schema for optional section filter
 */
export const optionalSectionFilterSchema = z.object({
  section: z.string().optional().nullable(),
});

/**
 * Type exports for use in controllers
 */
export type PaginationParams = z.infer<typeof paginationSchema>;
export type DateRangeParams = z.infer<typeof dateRangeSchema>;
export type OptionalDateRangeParams = z.infer<typeof optionalDateRangeSchema>;
export type SchoolFilterParams = z.infer<typeof schoolFilterSchema>;
export type OptionalSchoolFilterParams = z.infer<typeof optionalSchoolFilterSchema>;
export type GradeFilterParams = z.infer<typeof gradeFilterSchema>;
export type OptionalGradeFilterParams = z.infer<typeof optionalGradeFilterSchema>;
