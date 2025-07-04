/**
 * Specific response type for successful report generation
 */
export interface IReportGenerationSuccess {
  fileUrl: string;
  schoolId: number;
  schoolName: string;
  grade: string;
  section?: string;
  generatedAt: string;
  reportType: string;
  fileSize?: number;
}
