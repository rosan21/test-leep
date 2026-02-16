// ============================================================================
// TYPE IMPORTS
// ============================================================================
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
 * Formats a student's display name with optional past coordinate.
 * Shows past coordinate in brackets if different from current coordinate.
 * Example: "John Doe (B1)" where B1 was the previous coordinate.
 *
 * @param student - The student object with name and optional pastCoordinate
 * @param currentCoordinate - The current coordinate bucket (optional, for comparison)
 * @returns Formatted student name string
 */
const formatStudentName = (student: NineboxStudent, currentCoordinate?: string): string => {
  const { name, pastCoordinate } = student;

  // Only show past coordinate if it exists and is different from current
  if (pastCoordinate && pastCoordinate !== currentCoordinate) {
    return `${name} (${pastCoordinate})`;
  }

  return name;
};

/**
 * Renders a list of students into HTML columns
 *
 * @param students - Array of student objects with name, email, userId, and optional pastCoordinate
 * @param maxPerColumn - Maximum number of students per column
 * @param currentCoordinate - The current coordinate bucket these students belong to
 * @returns HTML string representing the students divided into columns
 */
export const renderStudentList = (
  students: NineboxStudent[],
  maxPerColumn: number = 10,
  currentCoordinate?: string,
): string => {
  if (!students || students.length === 0) {
    return '<div class="student-column"><p style="color: #999; font-style: italic;">No students</p></div>';
  }

  const columns: NineboxStudent[][] = [];
  let currentColumn: NineboxStudent[] = [];

  students.forEach((student, index) => {
    currentColumn.push(student);

    // When we reach maxPerColumn or it's the last student, push the column
    if (currentColumn.length === maxPerColumn || index === students.length - 1) {
      columns.push([...currentColumn]);
      currentColumn = [];
    }
  });

  return columns
    .map(
      (column) => `
        <div class="column">
          <ul>
            ${column.map((student) => `<li>${formatStudentName(student, currentCoordinate)}</li>`).join("\n            ")}
          </ul>
        </div>
      `,
    )
    .join("\n      ");
};

// ============================================================================
// TYPES EXPORTS
// ============================================================================
export type ExtractCoordinatesCount = ReturnType<typeof extractCoordinatesCount>;
export type ExtractCoordinatesStudents = ReturnType<typeof extractCoordinatesStudents>;
