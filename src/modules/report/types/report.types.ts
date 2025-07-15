/**
 * Specific response type for successful report generation
 */
export interface IReportGenerationSuccess {
  fileUrl: string;
  fileName: string;
  schoolId: number;
  schoolName: string;
  grade: string;
  section: string | null | undefined;
  chapter?: string;
  teacherName: string;
  generatedAt: string;
  reportType: string;
  fileSize?: number;
}
