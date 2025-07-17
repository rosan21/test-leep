// ============================================================================
//  CONSTANT IMPORTS
// ============================================================================
import { METER_IMAGE_PATH } from "../../modules/report/utils/constants";

/**
 * Utility function to determine the type of meter image based on the highest percentage option.
 * @param optionPercentages - Array of percentages for each option
 * @returns - The image path for the option with the highest percentage
 */
export default function meterImage(optionPercentages: number[]): string {
  // Find the index of the highest value
  const maxIndex = optionPercentages.indexOf(Math.max(...optionPercentages));

  // Map each option to its image
  const optionImages = [
    `${METER_IMAGE_PATH}/very_unhappy.webp`, // for Option 1
    `${METER_IMAGE_PATH}/unhappy.webp`, // for Option 2
    `${METER_IMAGE_PATH}/neutral.webp`, // for Option 3
    `${METER_IMAGE_PATH}/happy.webp`, // for Option 4
    `${METER_IMAGE_PATH}/very_happy.webp`, // for Option 5
  ];

  // Return the image for the highest option
  return optionImages[maxIndex];
}
