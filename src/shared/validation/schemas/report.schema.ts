import { z } from "zod";

/**
 * Schema for report generation request parameters
 */
export const reportQuerySchema = z.object({
  school_id: z
    .string()
    .regex(/^\d+$/, "school_id must be a valid number")
    .transform((val) => parseInt(val, 10)),
  grade: z.enum(["6", "9", "10"], {
    errorMap: () => ({ message: "grade must be one of: 6, 9, 10" }),
  }),
  section: z.string().min(1, "section is required"),
  student_id: z
    .string()
    .regex(/^\d+$/, "student_id must be a valid number")
    .transform((val) => parseInt(val, 10))
    .optional(),
});

/**
 * Schema for chapter-specific report generation
 */
export const chapterReportQuerySchema = reportQuerySchema.extend({
  chapter: z.enum(["1", "2", "3", "4", "5"], {
    errorMap: () => ({ message: "chapter must be between 1 and 5" }),
  }),
});

/**
 * Schema for ninebox report generation
 */
export const nineboxReportQuerySchema = z.object({
  school_id: z
    .string()
    .regex(/^\d+$/, "school_id must be a valid number")
    .transform((val) => parseInt(val, 10)),
  grade: z.enum(["9"], {
    errorMap: () => ({ message: "Ninebox reports are only available for grade 9" }),
  }),
  section: z.string().min(1, "section is required"),
});

/**
 * Schema for bulk report generation
 */
export const bulkReportQuerySchema = z.object({
  school_id: z
    .string()
    .regex(/^\d+$/, "school_id must be a valid number")
    .transform((val) => parseInt(val, 10)),
  grade: z.enum(["6", "9", "10"], {
    errorMap: () => ({ message: "grade must be one of: 6, 9, 10" }),
  }),
  section: z.string().min(1, "section is required"),
  student_ids: z
    .string()
    .optional()
    .transform((val) => {
      if (!val) return undefined;
      return val.split(",").map((id) => parseInt(id.trim(), 10));
    }),
});

/**
 * Type exports
 */
export type ReportQueryParams = z.infer<typeof reportQuerySchema>;
export type ChapterReportQueryParams = z.infer<typeof chapterReportQuerySchema>;
export type NineboxReportQueryParams = z.infer<typeof nineboxReportQuerySchema>;
export type BulkReportQueryParams = z.infer<typeof bulkReportQuerySchema>;
