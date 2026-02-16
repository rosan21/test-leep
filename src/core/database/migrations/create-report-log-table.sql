CREATE TABLE report_generations (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  report_type VARCHAR(50) NOT NULL,
  school_id BIGINT UNSIGNED NOT NULL,
  grade VARCHAR(10) NOT NULL,
  section VARCHAR(20) NULL,
  file_url TEXT NOT NULL,
  file_name VARCHAR(255) NOT NULL,
  file_size BIGINT UNSIGNED NULL,
  generation_time_ms INT UNSIGNED NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  INDEX idx_report_type (report_type),
  INDEX idx_school_grade (school_id, grade),
  INDEX idx_created_at (created_at)
);
