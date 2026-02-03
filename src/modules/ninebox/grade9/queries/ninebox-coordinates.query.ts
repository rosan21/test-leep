// ============================================================================
// NINEBOX PAST COORDINATES QUERIES
// ============================================================================

/**
 * SQL query to fetch past coordinates for students in a specific school/grade.
 * Returns user_id and their last known coordinate.
 */
export const getPastCoordinatesQuery = `
  SELECT user_id, coordinate
  FROM ninebox_student_coordinates
  WHERE school_id = ? AND grade = ?
`;

/**
 * SQL query to fetch past coordinates for students in a specific school/grade/section.
 * Returns user_id and their last known coordinate.
 */
export const getPastCoordinatesWithSectionQuery = `
  SELECT user_id, coordinate
  FROM ninebox_student_coordinates
  WHERE school_id = ? AND grade = ? AND section_id = ?
`;

/**
 * SQL query to upsert (insert or update) a student's coordinate.
 * If the user already has an entry for this school/grade, it updates the coordinate.
 * Otherwise, it inserts a new record.
 */
export const upsertStudentCoordinateQuery = `
  INSERT INTO ninebox_student_coordinates (user_id, school_id, section_id, grade, coordinate)
  VALUES (?, ?, ?, ?, ?)
  ON DUPLICATE KEY UPDATE
    coordinate = VALUES(coordinate),
    section_id = VALUES(section_id),
    updated_at = CURRENT_TIMESTAMP
`;

/**
 * SQL query to batch upsert multiple student coordinates.
 * This is more efficient than individual upserts when processing many students.
 * Placeholder format: (user_id, school_id, section_id, grade, coordinate)
 */
export const batchUpsertStudentCoordinatesQuery = (count: number): string => {
  const placeholders = Array(count).fill("(?, ?, ?, ?, ?)").join(", ");
  return `
    INSERT INTO ninebox_student_coordinates (user_id, school_id, section_id, grade, coordinate)
    VALUES ${placeholders}
    ON DUPLICATE KEY UPDATE
      coordinate = VALUES(coordinate),
      section_id = VALUES(section_id),
      updated_at = CURRENT_TIMESTAMP
  `;
};
