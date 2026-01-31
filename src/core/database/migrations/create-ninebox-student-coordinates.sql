CREATE TABLE IF NOT EXISTS ninebox_student_coordinates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    school_id INT NOT NULL,
    section_id INT NULL,
    grade VARCHAR(10) NOT NULL,
    coordinate VARCHAR(5) NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_user_school_grade (user_id, school_id, grade),

    INDEX idx_school_id (school_id),
    INDEX idx_section_id (section_id),
    INDEX idx_grade (grade)
);
