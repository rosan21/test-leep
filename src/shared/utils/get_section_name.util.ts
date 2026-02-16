import { runQuery } from "@/core/database/query";
import { querySectionName } from "@/shared/queries/section.query";

/**
 * Get the name of a secttion by its ID.
 * @param section_id The ID of the section.
 * @returns The name of the section or "Unknown" if not found.
 */
export default async function getSectionName(section_id: number): Promise<string> {
  const result = await runQuery(querySectionName, [section_id]);
  if (Array.isArray(result) && result.length > 0) {
    return result[0].section_name;
  }
  return "Unknown";
}
