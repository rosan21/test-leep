/**
 * Generates HTML for student lists divided into columns.
 * @param students Array of student names.
 * @param columns Number of columns to divide the list into (default is 4).
 * @returns HTML string representing the student lists.
 */
export const generateStudentLists = (students: string[], columns: number = 4): string => {
  const columnSize = Math.ceil(students.length / columns);
  let html = '<div style="display: flex; justify-content: space-between;">';

  for (let i = 0; i < columns; i++) {
    html += "<ol>";
    const start = i * columnSize;
    const end = Math.min(start + columnSize, students.length);

    for (let j = start; j < end; j++) {
      html += `<li>${students[j]}</li>`;
    }

    html += "</ol>";
  }

  html += "</div>";
  return html;
};

/**
 * Generates HTML for a page that lists students in a specific nine-box category.
 * @param categoryName Name of the nine-box category.
 * @param students Array of student names in that category.
 * @returns HTML string for the page.
 */
export const includeNineBoxCategoryStudents = (categoryName: string, students: string[]) => {
  return `
    <div class="pageWrapper">
        <div class="page">
            <div class="thirteenthPageDiv">
                <div>
                    <h1>${categoryName} Students</h1>
                </div>
                ${generateStudentLists(students)}
            </div>
        </div>
    </div>
  `;
};
