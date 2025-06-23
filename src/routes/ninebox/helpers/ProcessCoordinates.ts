import { UserResponse, CoordinatesMap } from "../../../types/nineBoxResponse";

export function processCoordinates(response: UserResponse[]): CoordinatesMap {
  // Define the coordinate keys we expect
  const coordinates = ["A0", "A1", "A2", "B0", "B1", "B2", "C0", "C1", "C2"];

  // Initialize the result object with empty arrays for each coordinate
  const result: CoordinatesMap = coordinates.reduce((acc, coord) => {
    acc[coord] = [];
    return acc;
  }, {} as CoordinatesMap);

  // Iterate through the response to populate the result object
  for (const user of response) {
    const {
      "User ID": userId,
      Email: email,
      Name: name,
      Coordinates: coord,
    } = user;

    // Check if the coordinate exists in our predefined keys
    if (result[coord]) {
      result[coord].push({ userId, email, name });
    }
  }

  return result;
}

export default processCoordinates;
