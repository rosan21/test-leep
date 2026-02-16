// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseNinebox } from "@/modules/ninebox/types";

// ============================================================================
// STYLE IMPORTS
// ============================================================================
import { nineboxStyles } from "@/assets/styles/ninebox/ninebox.style";

// ============================================================================
// CONSTANTS IMPORTS
// ============================================================================
import { NINEBOX_IMAGES_PATH } from "@/modules/report/utils/constants";

// ============================================================================
//  UTILITY IMPORTS
// ============================================================================
import renderSchoolInfo from "@/shared/utils/render-school-info.util";
import { getOrdinal, formatChapters } from "@/modules/ninebox/utils/formatters";
import {
  renderStudentList,
  ExtractCoordinatesCount,
  ExtractCoordinatesStudents,
} from "@/modules/ninebox/utils/coordinates.util";

/**
 * Generates the HTML template for Chapter 1 report
 *
 * @param {IFinalResponseChapter1} params - The parameters containing chapter data
 * @returns {string} - The complete HTML template as a string
 */
export const getNineBoxHtmlTemplate = (
  params: IFinalResponseNinebox & ExtractCoordinatesCount & ExtractCoordinatesStudents,
): string => {
  const {
    year,
    schoolName,
    teacherName,
    sectionName,
    chapters,
    grade,
    a0_count,
    a1_count,
    a2_count,
    b0_count,
    b1_count,
    b2_count,
    c0_count,
    c1_count,
    c2_count,
    null_count,
    a0Students,
    a1Students,
    a2Students,
    b0Students,
    b1Students,
    b2Students,
    c0Students,
    c1Students,
    c2Students,
    nullStudents,
  } = params;

  return `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>9-Box Talent Assessment Report - Complete</title>
    <link href="https://fonts.googleapis.com/css2?family=League+Spartan:wght@400;600;700;800&display=swap" rel="stylesheet">
    <style>
      ${nineboxStyles}
    </style>
  </head>
  <body>
    <!--Cover Page-->
    <div class="cover-container">
      <div class="cover-header">
        <div class="cover-school-name">${renderSchoolInfo(schoolName, teacherName, sectionName)}</div>
        <div class="cover-school-year">SCHOOL YEAR ${year} | ${year + 1}</div>
      </div>

      <div class="cover-content">
        <div class="cover-left-section">
          <div class="cover-image-placeholder">
            <img
              src="${NINEBOX_IMAGES_PATH}/9box.webp"
              alt="LEEP Team"
            />
          </div>
        </div>

        <div class="cover-right-section">
          <div class="cover-leep-text">LEEP 9 BOX</div>
          <div class="cover-grade-box">${getOrdinal(grade)} GRADE</div>
          <div class="cover-chapter-text">CHAPTER ${formatChapters(chapters)} REPORT</div>
        </div>
      </div>

      <div class="logo_container">
        <div class="logo_wrapper">
          <img
            src="${NINEBOX_IMAGES_PATH}/footer_logo.webp"
            alt="LEEP Logo"
            style="height: 40px; width: auto"
          />
          <div class="powered_by">
            <div>POWERED BY</div>
            <div style="font-weight: bold">OPEN MY NETWORK</div>
          </div>
        </div>
      </div>

      <div class="cover-generated-date">Generated on: ${new Date().toLocaleDateString()}</div>
    </div>

    <!--Display Page-->
    <div class="display-page">
      <img
        src="${NINEBOX_IMAGES_PATH}/ninebox.webp"
        alt="LEEP Student Data - Nine Box"
        class="display-image"
      />
      <div class="cover-generated-date">Generated on: ${new Date().toLocaleDateString()}</div>
    </div>

    <!-- PAGE 1: 9-Box Grid -->
    <div class="page-1">
      <div class="container">
        <h1>9-Box Talent Assessment Report</h1>

        <div class="header">
          <div class="subtitle">
            School Engagement vs Social-Emotional Learning Matrix
          </div>
        </div>

        <div class="grid-wrapper">
          <div class="y-axis">Social-Emotional Learning (SEL)</div>

          <div class="y-axis-labels">
            <div>High</div>
            <div>Moderate</div>
            <div>Low</div>
          </div>

          <div class="y-axis-arrow"></div>

          <div class="grid">
            <!-- Row 3 (Top) -->
            <div class="box c2">
              <div class="box-header">C2</div>
              <div class="box-content">
                <div><span class="bullet"></span> Low Engagement</div>
                <div><span class="bullet"></span> Moderate SEL Competence</div>
              </div>
              <div class="student-count">
                <div class="count-circle">${c2_count}</div>
                <div class="student-label">Students</div>
              </div>
            </div>

            <div class="box b2">
              <div class="box-header">B2</div>
              <div class="box-content">
                <div><span class="bullet"></span> Moderate Engagement</div>
                <div><span class="bullet"></span> High SEL Competence</div>
              </div>
              <div class="student-count">
                <div class="count-circle">${b2_count}</div>
                <div class="student-label">Students</div>
              </div>
            </div>

            <div class="box a2">
              <div class="box-header">A2</div>
              <div class="box-content">
                <div><span class="bullet"></span> High Engagement</div>
                <div><span class="bullet"></span> High SEL Competence</div>
              </div>
              <div class="student-count">
                <div class="count-circle">${a2_count}</div>
                <div class="student-label">Students</div>
              </div>
            </div>

            <!-- Row 2 (Middle) -->
            <div class="box c1">
              <div class="box-header">C1</div>
              <div class="box-content">
                <div><span class="bullet"></span> Low Engagement</div>
                <div><span class="bullet"></span> Moderate SEL Competence</div>
              </div>
              <div class="student-count">
                <div class="count-circle">${c1_count}</div>
                <div class="student-label">Students</div>
              </div>
            </div>

            <div class="box b1">
              <div class="box-header">B1</div>
              <div class="box-content">
                <div><span class="bullet"></span> Moderate Engagement</div>
                <div><span class="bullet"></span> Moderate SEL Competence</div>
              </div>
              <div class="student-count">
                <div class="count-circle">${b1_count}</div>
                <div class="student-label">Students</div>
              </div>
            </div>

            <div class="box a1">
              <div class="box-header">A1</div>
              <div class="box-content">
                <div><span class="bullet"></span> High Engagement</div>
                <div><span class="bullet"></span> Moderate SEL Competence</div>
              </div>
              <div class="student-count">
                <div class="count-circle">${a1_count}</div>
                <div class="student-label">Students</div>
              </div>
            </div>

            <!-- Row 1 (Bottom) -->
            <div class="box c0">
              <div class="box-header">C0</div>
              <div class="box-content">
                <div><span class="bullet"></span> Low Engagement</div>
                <div><span class="bullet"></span> Moderate SEL Competence</div>
              </div>
              <div class="student-count">
                <div class="count-circle">${c0_count}</div>
                <div class="student-label">Students</div>
              </div>
            </div>

            <div class="box b0">
              <div class="box-header">B0</div>
              <div class="box-content">
                <div><span class="bullet"></span> Moderate Engagement</div>
                <div><span class="bullet"></span> Moderate SEL Competence</div>
              </div>
              <div class="student-count">
                <div class="count-circle">${b0_count}</div>
                <div class="student-label">Students</div>
              </div>
            </div>

            <div class="box a0">
              <div class="box-header">A0</div>
              <div class="box-content">
                <div><span class="bullet"></span> High Engagement</div>
                <div><span class="bullet"></span> Low SEL Competence</div>
              </div>
              <div class="student-count">
                <div class="count-circle">${a0_count}</div>
                <div class="student-label">Students</div>
              </div>
            </div>
          </div>

          <div class="x-axis-labels">
            <div>Low</div>
            <div>Moderate</div>
            <div>High</div>
          </div>

          <div class="x-axis">School Engagement and Motivation</div>

          <div class="x-axis-arrow"></div>
        </div>

        <!-- 
        <div class="summary">
                <div class="summary-box">Total Summary</div>
                <div class="equals">=</div>
                <div class="summary-item">
                    <div class="top-performers"><span>Top Performers: 48</span></div>
                </div>
                <div class="plus">+</div>
                <div class="summary-item">
                    <div class="average-performers"><span>Average Performers: 40</span></div>
                </div>
                <div class="plus">+</div>
                <div class="summary-item">
                    <div class="needs-development"><span>Needs Development: 20</span></div>
                </div>
            </div> 
          -->
      </div>
      <div class="cover-generated-date">Generated on: ${new Date().toLocaleDateString()}</div>
    </div>

    <!-- PAGE 2: A1 & A2 Student Names -->
    <div class="page-2">
      <div class="container">
        <h1>9-Box Talent Assessment Report: A1 & A2 Student Names</h1>

        <!-- A1 Section -->
        <div class="section">
          <div class="section-header a1-header">
            <div class="box-label">A1</div>
            <span class="badge">High Engagement</span>
            <span class="badge">Moderate SEL</span>
            <div class="student-count">${a1_count} Students</div>
          </div>
          <div class="student-grid">${renderStudentList(a1Students, 10, "A1")}</div>
        </div>

        <!-- A2 Section -->
        <div class="section">
          <div class="section-header a2-header">
            <div class="box-label">A2</div>
            <span class="badge">High Engagement</span>
            <span class="badge">High SEL</span>
            <div class="student-count">${a2_count} Students</div>
          </div>
          <div class="student-grid a2-grid">
            ${renderStudentList(a2Students, 10, "A2")}
          </div>
        </div>
      </div>
      <div class="cover-generated-date">Generated on: ${new Date().toLocaleDateString()}</div>
    </div>

    <!-- PAGE 3: B1 & B2 Student Names -->
    <div class="page-2">
      <div class="container">
        <h1>9-Box Talent Assessment Report: B1 & B2 Student Names</h1>

        <!-- B1 Section -->
        <div class="section">
          <div class="section-header a1-header" style="background: #5a9b9b">
            <div class="box-label">B1</div>
            <span class="badge">Moderate Engagement</span>
            <span class="badge">Moderate SEL Competence</span>
            <div class="student-count">${b1_count} Students</div>
          </div>
          <div class="student-grid" style="background: #a5d9d9">
            ${renderStudentList(b1Students, 10, "B1")}
          </div>
        </div>

        <!-- B2 Section -->
        <div class="section">
          <div class="section-header a2-header" style="background: #4a8b8b">
            <div class="box-label">B2</div>
            <span class="badge">Moderate Engagement</span>
            <span class="badge">High SEL Competence</span>
            <div class="student-count">${b2_count} Students</div>
          </div>
          <div class="student-grid a2-grid" style="background: #7fa9a9">
            ${renderStudentList(b2Students, 10, "B2")}
          </div>
        </div>
      </div>
      <div class="cover-generated-date">Generated on: ${new Date().toLocaleDateString()}</div>
    </div>

    <!-- PAGE 4: A0 & B0 Student Names -->
    <div class="page-2">
      <div class="container">
        <h1>9-Box Talent Assessment Report: A0 & B0 Student Names</h1>

        <!-- A0 Section -->
        <div class="section">
          <div class="section-header a1-header" style="background: #b37373">
            <div class="box-label">A0</div>
            <span class="badge">High Engagement</span>
            <span class="badge">Low SEL Competence</span>
            <div class="student-count">${a0_count} Students</div>
          </div>
          <div class="student-grid" style="background: #ae7777">
            ${renderStudentList(a0Students, 10, "A0")}
          </div>
        </div>

        <!-- B0 Section -->
        <div class="section">
          <div class="section-header a2-header" style="background: #8b5a5a">
            <div class="box-label">B0</div>
            <span class="badge">Moderate Engagement</span>
            <span class="badge">Moderate SEL Competence</span>
            <div class="student-count">${b0_count} Students</div>
          </div>
          <div class="student-grid a2-grid" style="background: #9b6868">
            ${renderStudentList(b0Students, 10, "B0")}
          </div>
        </div>
      </div>
      <div class="cover-generated-date">Generated on: ${new Date().toLocaleDateString()}</div>
    </div>

    <!-- PAGE 5: C1 & C2 Student Names -->
    <div class="page-2">
      <div class="container">
        <h1>9-Box Talent Assessment Report: C1 & C2 Student Names</h1>

        <!-- C1 Section -->
        <div class="section">
          <div class="section-header a1-header" style="background: #9b6ba8">
            <div class="box-label">C1</div>
            <span class="badge">Low Engagement</span>
            <span class="badge">Moderate SEL Competence</span>
            <div class="student-count">${c1_count} Students</div>
          </div>
          <div class="student-grid" style="background: #9f74ab">
            ${renderStudentList(c1Students, 10, "C1")}
          </div>
        </div>

        <!-- C2 Section -->
        <div class="section">
          <div class="section-header a2-header" style="background: #8b6b9e">
            <div class="box-label">C2</div>
            <span class="badge">Low Engagement</span>
            <span class="badge">Moderate SEL Competence</span>
            <div class="student-count">${c2_count} Students</div>
          </div>
          <div class="student-grid a2-grid" style="background: #9173a2">
            ${renderStudentList(c2Students, 10, "C2")}
          </div>
        </div>
      </div>
      <div class="cover-generated-date">Generated on: ${new Date().toLocaleDateString()}</div>
    </div>

    <!-- PAGE 6: C0 Student Names -->
    <div class="page-2">
      <div class="container">
        <h1>9-Box Talent Assessment Report: C0 Student Names</h1>

        <!-- C0 Section -->
        <div class="section">
          <div class="section-header a1-header" style="background: #b8b36d">
            <div class="box-label">C0</div>
            <span class="badge">Low Engagement</span>
            <span class="badge">Moderate SEL Competence</span>
            <div class="student-count">${c0_count} Students</div>
          </div>
          <div class="student-grid a2-grid" style="background: #b2ae75">
            ${renderStudentList(c0Students, 10, "C0")}
          </div>
        </div>
      </div>
      <div class="cover-generated-date">Generated on: ${new Date().toLocaleDateString()}</div>
    </div>

    <!-- PAGE 7: Below Threshold Students (< 70% responses) -->
    <div class="page-2">
      <div class="container">
        <h1>Students Below Response Threshold</h1>

        <!-- Null Coordinate Section (Below 70% threshold) -->
        <div class="section">
          <div class="section-header" style="background: #808080">
            <div class="box-label">Below Threshold</div>
            <span class="badge">Less than 70% survey responses</span>
            <div class="student-count">${null_count} Students</div>
          </div>
          <div class="student-grid" style="background: #999999; padding: 20px;">
            <div style="color: #333; font-size: 14px; margin-bottom: 15px; font-style: italic;">
              These students did not meet the minimum 70% response threshold for either
              School Engagement or Social-Emotional Learning questions and cannot be
              accurately placed in the 9-Box grid.
            </div>
            ${renderStudentList(nullStudents, 10, "null")}
          </div>
        </div>
      </div>
      <div class="cover-generated-date">Generated on: ${new Date().toLocaleDateString()}</div>
    </div>
  </body>
</html>
`;
};
