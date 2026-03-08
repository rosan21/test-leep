CREATE TABLE report_jobs (
  id VARCHAR(36) PRIMARY KEY,

  job_type ENUM('grade_report', 'ninebox_report') NOT NULL,
  report_category ENUM('report', 'ninebox') NOT NULL,

  status ENUM('queued', 'processing', 'completed', 'failed', 'retrying') 
    DEFAULT 'queued',

  school_id BIGINT UNSIGNED NOT NULL,
  grade VARCHAR(10) NULL,
  section VARCHAR(20) NULL,

  request_params JSON NOT NULL,

  requested_by VARCHAR(100) NOT NULL,
  requester_email VARCHAR(255) NOT NULL,

  rabbitmq_message_id VARCHAR(255) NULL,

  started_at TIMESTAMP NULL,
  completed_at TIMESTAMP NULL,

  file_url TEXT NULL,
  file_name VARCHAR(255) NULL,
  generation_time_ms INT UNSIGNED NULL,

  error_message TEXT NULL,
  retry_count INT DEFAULT 0,
  max_retries INT DEFAULT 3,
  last_retry_at TIMESTAMP NULL,

  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  INDEX idx_status (status),
  INDEX idx_job_type (job_type),
  INDEX idx_report_category (report_category),
  INDEX idx_school_id (school_id),
  INDEX idx_created_at (created_at)
);
