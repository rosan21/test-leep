/**
 * Renders the school information string.
 * If the section is provided, it includes it in the output.
 * If not, it only includes the school and teacher names.
 *
 * @param schoolName - The name of the school.
 * @param teacherName - The name of the teacher.
 * @param section - The section of the class (optional).
 * @returns The formatted school information string.
 */
export default function renderSchoolInfo(
  schoolName: string,
  teacherName: string,
  section?: string | null,
): string {
  return section ? `${schoolName} | ${teacherName} | ${section}` : `${schoolName} | ${teacherName}`;
}
