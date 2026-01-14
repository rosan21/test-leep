// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { CoordinatesMap } from "@/modules/ninebox/types/ninebox-response.types";

const keys = ["A0", "A1", "A2", "B0", "B1", "B2", "C0", "C1", "C2"] as const;

type CoordinateKey = (typeof keys)[number];

// Output key helpers
type LowerKey<K extends string> = Lowercase<K>;
type StudentsKey<K extends string> = `${LowerKey<K>}Students`;
type CountKey<K extends string> = `${LowerKey<K>}_count`;

// Each student entry comes from CoordinatesMap value type
type CoordinateStudent = CoordinatesMap[keyof CoordinatesMap][number];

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
 * Renders a list of students into HTML columns
 *
 * @param students - Array of student names
 * @param maxPerColumn - Maximum number of students per column
 * @returns HTML string representing the students divided into columns
 */
export const renderStudentList = (
  students: { userId: number; email: string; name: string }[],
  maxPerColumn: number = 10,
): string => {
  if (!students || students.length === 0) {
    return '<div class="student-column"><p style="color: #999; font-style: italic;">No students</p></div>';
  }

  const columns: { userId: number; email: string; name: string }[][] = [];
  let currentColumn: { userId: number; email: string; name: string }[] = [];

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
            ${column.map((student) => `<li>${student.name}</li>`).join("\n            ")}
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
