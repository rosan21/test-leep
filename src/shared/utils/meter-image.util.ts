/**
 * Utility function to determine the image path based on option percentages.
 * @param optionPercentages - Array of percentages for each option
 * @param imagePath - Path to the images directory
 * @returns - The image path corresponding to the highest percentage option
 */
export default function meterImage(optionPercentages: number[], imagePath: string): string {
  // Find the index of the highest value
  const maxIndex = optionPercentages.indexOf(Math.max(...optionPercentages));

  // Map each option to its image
  const optionImages = [
    `${imagePath}/5 (1).png`, // for Option 1
    `${imagePath}/4 (1).png`, // for Option 2
    `${imagePath}/3 (1).png`, // for Option 3
    `${imagePath}/2 (1).png`, // for Option 4
    `${imagePath}/1 (1).png`, // for Option 5
  ];

  // Return the image for the highest option
  return optionImages[maxIndex];
}
