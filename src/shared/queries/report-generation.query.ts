export const insertReportGenerationQuery = `
  INSERT INTO report_generations
  (report_type, school_id, grade, section, file_url, file_name, file_size, generation_time_ms)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`;
