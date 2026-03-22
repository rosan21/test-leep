import { CoordinatesMap, NineboxStudent } from "@/modules/ninebox/types/ninebox-response.types";

const keys = ["A0", "A1", "A2", "B0", "B1", "B2", "C0", "C1", "C2", "null"] as const;

type CoordinateKey = (typeof keys)[number];

// Output key helpers
type LowerKey<K extends string> = Lowercase<K>;
type StudentsKey<K extends string> = `${LowerKey<K>}Students`;
type CountKey<K extends string> = `${LowerKey<K>}_count`;

// Each student entry uses the NineboxStudent type
type CoordinateStudent = NineboxStudent;

/**
 * Extract number of students in each coordinate bucket.
 *
 * @param coordinates - The coordinates map from which to extract counts.
 * @returns An object mapping each coordinate key to its corresponding student count.
 */
export const extractCoordinatesCount = (coordinates: CoordinatesMap) => {
  return keys.reduce(
    (acc, key) => {
      const outKey = `${key.toLowerCase()}_count` as CountKey<CoordinateKey>;
      acc[outKey] = coordinates[key]?.length ?? 0;
      return acc;
    },
    {} as Record<CountKey<CoordinateKey>, number>,
  );
};

/**
 * Extract students grouped by each coordinate bucket.
 *
 * @param coordinates - The coordinates map from which to extract students.
 * @returns An object mapping each coordinate key to its corresponding array of students.
 */
export const extractCoordinatesStudents = (coordinates: CoordinatesMap) => {
  return keys.reduce(
    (acc, key) => {
      const outKey = `${key.toLowerCase()}Students` as StudentsKey<CoordinateKey>;
      acc[outKey] = coordinates[key] ?? [];
      return acc;
    },
    {} as Record<StudentsKey<CoordinateKey>, CoordinateStudent[]>,
  );
};

/**
 * Renders a list of students as student cards with previous grade info
 *
 * @param students - Array of student objects with name, email, userId, and optional pastCoordinate
 * @param _maxPerColumn - Unused, kept for backward compatibility
 * @param currentCoordinate - The current coordinate bucket these students belong to
 * @returns HTML string representing the students as card elements
 */
export const renderStudentList = (
  students: NineboxStudent[],
  _maxPerColumn: number = 10,
  currentCoordinate?: string,
): string => {
  if (!students || students.length === 0) {
    return '<div class="student-card"><span class="student-name">No students</span></div>';
  }

  return students
    .map((student) => {
      const previousGrade =
        student.pastCoordinate && student.pastCoordinate !== currentCoordinate
          ? student.pastCoordinate
          : "N/A";

      return `<div class="student-card"><span class="student-name">${student.name}</span><div class="student-grade-info"><div class="student-grade-label">Previous Grade</div><div class="student-grade-value">${previousGrade}</div></div></div>`;
    })
    .join("\n      ");
};

// TYPES EXPORTS
export type ExtractCoordinatesCount = ReturnType<typeof extractCoordinatesCount>;
export type ExtractCoordinatesStudents = ReturnType<typeof extractCoordinatesStudents>;
