// ============================================================================
// TYPES IMPORTS
// ============================================================================
import {
  UserResponse,
  CoordinatesMap,
  IFinalResponseNinebox,
  PastCoordinatesMap,
} from "@/modules/ninebox/types";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import {
  getPastCoordinatesQuery,
  getPastCoordinatesWithSectionQuery,
  batchUpsertStudentCoordinatesQuery,
} from "@/modules/ninebox/grade9/queries/ninebox-coordinates.query";

// ============================================================================
// DATABASE IMPORTS
// ============================================================================
import { runQuery } from "@/core/database/query";

/**
 * Fetches past coordinates for students from the database.
 * @param schoolId - The school ID to filter by.
 * @param grade - The grade to filter by.
 * @param sectionId - Optional section ID to filter by.
 * @returns A map of user IDs to their past coordinates.
 */
export async function fetchPastCoordinates(
  schoolId: number,
  grade: string,
  sectionId?: number | null,
): Promise<PastCoordinatesMap> {
  const query = sectionId ? getPastCoordinatesWithSectionQuery : getPastCoordinatesQuery;
  const params = sectionId ? [schoolId, grade, sectionId] : [schoolId, grade];

  const results: { user_id: number; coordinate: string }[] = await runQuery(query, params);

  // Convert array to map for O(1) lookup
  const pastCoordinatesMap: PastCoordinatesMap = {};
  for (const row of results) {
    pastCoordinatesMap[row.user_id] = row.coordinate;
  }

  return pastCoordinatesMap;
}

/**
 * Saves current coordinates to the database for future reference.
 * Uses batch upsert for efficiency.
 * @param response - Array of user responses with their current coordinates.
 * @param schoolId - The school ID.
 * @param grade - The grade.
 * @param sectionId - Optional section ID.
 */
export async function saveCurrentCoordinates(
  response: UserResponse[],
  schoolId: number,
  grade: string,
  sectionId?: number | null,
): Promise<void> {
  // Include all users now, including those with null coordinates (below threshold)
  // Filter only truly empty/invalid entries
  const validUsers = response.filter((user) => {
    // Include users with null/undefined coordinates (below 70% threshold)
    if (user.Coordinates === null || user.Coordinates === undefined) {
      return true;
    }
    // Include users with valid string coordinates that aren't empty
    return typeof user.Coordinates === "string" && user.Coordinates.trim() !== "";
  });

  if (validUsers.length === 0) {
    return;
  }

  // Build batch insert params: (user_id, school_id, section_id, grade, coordinate)
  const params: (number | string | null)[] = [];
  for (const user of validUsers) {
    // Store below-threshold students as "N/A" since coordinate column is NOT NULL
    const coordinate =
      user.Coordinates === null || user.Coordinates === undefined ? "N/A" : user.Coordinates;
    params.push(user["User ID"], schoolId, sectionId ?? null, grade, coordinate);
  }

  const query = batchUpsertStudentCoordinatesQuery(validUsers.length);
  await runQuery(query, params);
}

/**
 * Processes the user response to organize users by their coordinates.
 * @param response - Array of user responses containing user details and their coordinates.
 * @param pastCoordinates - Optional map of user IDs to their past coordinates.
 * @returns An object mapping coordinates to arrays of user details.
 * @description
 * This function takes an array of user responses, extracts the user ID, email, name,
 * and coordinates from each response, and organizes them into a structured object.
 * Each coordinate (e.g., "A0", "A1", etc.) is a key in the resulting object,
 * with each key containing an array of user details for that coordinate.
 * The function initializes the result object with predefined coordinate keys,
 * ensuring that even if no users are assigned to a coordinate, it will still be present
 * in the result with an empty array.
 * If pastCoordinates is provided, each student will include their previous coordinate
 * for comparison in the report.
 */
export async function processCoordinates(
  response: UserResponse[],
  pastCoordinates?: PastCoordinatesMap,
): Promise<CoordinatesMap> {
  // Define the coordinate keys we expect, including "null" for students below 70% threshold
  const coordinates = ["A0", "A1", "A2", "B0", "B1", "B2", "C0", "C1", "C2", "null"];

  // Initialize the result object with empty arrays for each coordinate
  const result: CoordinatesMap = coordinates.reduce((acc, coord) => {
    acc[coord] = [];
    return acc;
  }, {} as CoordinatesMap);

  // Iterate through the response to populate the result object
  for (const user of response) {
    const { "User ID": userId, Email: email, Name: name, Coordinates: coord } = user;

    // Convert NULL coordinates (or "N/A" stored in DB) to "null" processing key
    const coordinateKey = coord === null || coord === undefined || coord === "N/A" ? "null" : coord;

    // Check if the coordinate exists in our predefined keys
    if (result[coordinateKey]) {
      // Get past coordinate for this user if available
      const pastCoordinate = pastCoordinates?.[userId] ?? null;

      result[coordinateKey].push({
        userId,
        email,
        name,
        pastCoordinate,
      });
    }
  }

  return result;
}

/**
 * Builds the final response object for the nine-box report.
 *
 * @param schoolName - The name of the school
 * @param section - The section or class
 * @param teacherName - The name of the teacher
 * @param coordinates - The processed coordinates map
 * @returns An object conforming to IFinalResponseNinebox
 */
export const buildNineboxFinalResponseObject = (
  schoolName: string,
  sectionName: string | null,
  chapters: number[],
  grade: string,
  teacherName: string,
  coordinates: CoordinatesMap,
): IFinalResponseNinebox => {
  const currentYear = new Date().getFullYear();

  return {
    year: currentYear,
    schoolName,
    sectionName,
    chapters,
    grade,
    teacherName,
    coordinates,
  };
};
