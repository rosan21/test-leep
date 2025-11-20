import { CoordinatesMap } from "@/modules/ninebox/types/ninebox-response.types";

export const extractCoordinatesCount = (coordinates: CoordinatesMap) => {
  const keys = ["A0", "A1", "A2", "B0", "B1", "B2", "C0", "C1", "C2"] as const;

  return keys.reduce(
    (acc, key) => {
      acc[`${key.toLowerCase()}_count`] = coordinates[key]?.length ?? 0;
      return acc;
    },
    {} as Record<string, number>,
  );
};
