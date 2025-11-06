import { runQuery } from "@/core/database/query";
import { querySchoolName } from "@/shared/queries/school.query";

/**
 * Get the name of a school by its ID.
 * @param school_id The ID of the school.
 * @returns The name of the school or "Unknown" if not found.
 */
export default async function getSchoolName(school_id: number): Promise<string> {
  const result = await runQuery(querySchoolName, [school_id]);
  if (Array.isArray(result) && result.length > 0) {
    return result[0].school_name;
  }
  return "Unknown";
}
