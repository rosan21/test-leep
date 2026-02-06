// ============================================================================
// COMMON SCHEMAS
// ============================================================================
export {
  paginationSchema,
  dateRangeSchema,
  optionalDateRangeSchema,
  numericIdSchema,
  optionalNumericIdSchema,
  uuidSchema,
  schoolFilterSchema,
  optionalSchoolFilterSchema,
  gradeFilterSchema,
  optionalGradeFilterSchema,
  sectionFilterSchema,
  optionalSectionFilterSchema,
} from "./common.schema";

export type {
  PaginationParams,
  DateRangeParams,
  OptionalDateRangeParams,
  SchoolFilterParams,
  OptionalSchoolFilterParams,
  GradeFilterParams,
  OptionalGradeFilterParams,
} from "./common.schema";

// ============================================================================
// ASSESSMENT SCHEMAS
// ============================================================================
export { assessmentQuerySchema, assessmentFilterSchema } from "./assessment.schema";

export type { AssessmentQueryParams, AssessmentFilterParams } from "./assessment.schema";

// ============================================================================
// REPORT SCHEMAS
// ============================================================================
export {
  reportQuerySchema,
  chapterReportQuerySchema,
  nineboxReportQuerySchema,
  bulkReportQuerySchema,
} from "./report.schema";

export type {
  ReportQueryParams,
  ChapterReportQueryParams,
  NineboxReportQueryParams,
  BulkReportQueryParams,
} from "./report.schema";
