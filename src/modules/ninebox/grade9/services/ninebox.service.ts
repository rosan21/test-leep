// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { UserResponse, CoordinatesMap } from "@/modules/ninebox/types";

/**
 * Service class for processing nine-box responses.
 */
export class NineBoxService {
  /**
   * Processes the user response to organize users by their coordinates.
   * @param response - Array of user responses containing user details and their coordinates.
   * @returns An object mapping coordinates to arrays of user details.
   * @description
   * This function takes an array of user responses, extracts the user ID, email, name,
   * and coordinates from each response, and organizes them into a structured object.
   * Each coordinate (e.g., "A0", "A1", etc.) is a key in the resulting object,
   * with each key containing an array of user details for that coordinate.
   * The function initializes the result object with predefined coordinate keys,
   * ensuring that even if no users are assigned to a coordinate, it will still be present
   * in the result with an empty array.
   */
  static async processCoordinates(response: UserResponse[]): Promise<CoordinatesMap> {
    // Define the coordinate keys we expect
    const coordinates = ["A0", "A1", "A2", "B0", "B1", "B2", "C0", "C1", "C2"];

    // Initialize the result object with empty arrays for each coordinate
    const result: CoordinatesMap = coordinates.reduce((acc, coord) => {
      acc[coord] = [];
      return acc;
    }, {} as CoordinatesMap);

    // Iterate through the response to populate the result object
    for (const user of response) {
      const { "User ID": userId, Email: email, Name: name, Coordinates: coord } = user;

      // Check if the coordinate exists in our predefined keys
      if (result[coord]) {
        result[coord].push({ userId, email, name });
      }
    }

    return result;
  }
}
