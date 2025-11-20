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
import { extractCoordinatesCount } from "@/modules/ninebox/utils/coordinates.util";

/**
 * Generates the HTML template for Chapter 1 report
 *
 * @param {IFinalResponseChapter1} params - The parameters containing chapter data
 * @returns {string} - The complete HTML template as a string
 */
export const getNineBoxHtmlTemplate = (params: IFinalResponseNinebox): string => {
  const { year, schoolName, teacherName, section, chapters, grade, coordinates } = params;

  const {
    a0_count,
    a1_count,
    a2_count,

    b0_count,
    b1_count,
    b2_count,

    c0_count,
    c1_count,
    c2_count,
  } = extractCoordinatesCount(coordinates);

  return `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>9-Box Talent Assessment Report</title>
    <style>
        ${nineboxStyles}
    </style>
  </head>
  <body>
    <!--Cover Page-->
    <div class="g6-c1-s1-page">
      <div class="g6-c1-s1-container">
        <div class="g6-c1-s1-left-section">
          <img src="${NINEBOX_IMAGES_PATH}/9box.webp" class="g6-c1-s1-image-placeholder" />
        </div>

        <div class="g6-c1-s1-right-section">
          <div class="g6-c1-s1-header">
            <div class="g6-c1-s1-school-name">${schoolName}</div>
            <br />
            <div class="g6-c1-s1-school-year">SCHOOL YEAR ${year} | ${year + 1}</div>
          </div>

          <div class="g6-c1-s1-main-content">
            <div class="g6-c1-s1-leep-title">
              LEEP 9 BOX <span class="g6-c1-s1-grade-highlight">${getOrdinal(grade)}</span> GRADE
            </div>
            <div class="g6-c1-s1-chapter-title">
              CHAPTER <span class="g6-c1-s1-chapter-highlight">${formatChapters(chapters)}</span> REPORT
            </div>
          </div>
        </div>

        <div class="logo_container">
          <div class="ninth-page-school-info">
            ${renderSchoolInfo(schoolName, teacherName, section)}
          </div>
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
      </div>
    </div>

    <!--Display Page-->
    <div class="display-page">
      <img
        src="${NINEBOX_IMAGES_PATH}/ninebox.webp"
        alt="LEEP Student Data - Nine Box"
        class="display-image"
      />
    </div>

    <!-- PAGE 1: 9-Box Grid -->
    <div class="page-1">
      <div class="container">
        <h1>9-Box Talent Assessment Report</h1>

        <div class="header">
          <div class="subtitle">School Engagement vs Social-Emotional Learning Matrix</div>
          <div class="generated-date">Generated on: ${new Date().toLocaleDateString()}</div>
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

        <!-- <div class="summary">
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
            </div> -->
      </div>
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
          <div class="student-grid">
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
          </div>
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
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- PAGE 3: B1 & B2 Student Names -->
    <div class="page-2">
      <div class="container">
        <h1>9-Box Talent Assessment Report: B1 & B2 Student Names</h1>

        <!-- B1 Section -->
        <div class="section">
          <div class="section-header" style="background: #5a9b9b">
            <div class="box-label">B1</div>
            <span class="badge">Moderate Engagement</span>
            <span class="badge">Moderate SEL Competence</span>
            <div class="student-count">${b1_count} Students</div>
          </div>
          <div class="student-grid" style="background: #a5d9d9">
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
          </div>
        </div>

        <!-- B2 Section -->
        <div class="section">
          <div class="section-header" style="background: #4a8b8b">
            <div class="box-label">B2</div>
            <span class="badge">Moderate Engagement</span>
            <span class="badge">High SEL Competence</span>
            <div class="student-count">${b2_count} Students</div>
          </div>
          <div class="student-grid" style="background: #7fa9a9">
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- PAGE 4: A0 & B0 Student Names -->
    <div class="page-2">
      <div class="container">
        <h1>9-Box Talent Assessment Report: A0 & B0 Student Names</h1>

        <!-- A0 Section -->
        <div class="section">
          <div class="section-header" style="background: #b37373">
            <div class="box-label">A0</div>
            <span class="badge">High Engagement</span>
            <span class="badge">Low SEL Competence</span>
            <div class="student-count">${a0_count} Students</div>
          </div>
          <div class="student-grid" style="background: #ae7777">
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
          </div>
        </div>

        <!-- B0 Section -->
        <div class="section">
          <div class="section-header" style="background: #8b5a5a">
            <div class="box-label">B0</div>
            <span class="badge">Moderate Engagement</span>
            <span class="badge">Moderate SEL Competence</span>
            <div class="student-count">${b0_count} Students</div>
          </div>
          <div class="student-grid" style="background: #9b6868">
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- PAGE 5: C1 & C2 Student Names -->
    <div class="page-2">
      <div class="container">
        <h1>9-Box Talent Assessment Report: C1 & C2 Student Names</h1>

        <!-- C1 Section -->
        <div class="section">
          <div class="section-header" style="background: #9b6ba8">
            <div class="box-label">C1</div>
            <span class="badge">Low Engagement</span>
            <span class="badge">Moderate SEL Competence</span>
            <div class="student-count">${c1_count} Students</div>
          </div>
          <div class="student-grid" style="background: #9f74ab">
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
          </div>
        </div>

        <!-- C2 Section -->
        <div class="section">
          <div class="section-header" style="background: #8b6b9e">
            <div class="box-label">C2</div>
            <span class="badge">Low Engagement</span>
            <span class="badge">Moderate SEL Competence</span>
            <div class="student-count">${c2_count} Students</div>
          </div>
          <div class="student-grid" style="background: #9173a2">
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- PAGE 6: C0 Student Names -->
    <div class="page-2">
      <div class="container">
        <h1>9-Box Talent Assessment Report: C0 Student Names</h1>

        <!-- C0 Section -->
        <div class="section">
          <div class="section-header" style="background: #b8b36d">
            <div class="box-label">C0</div>
            <span class="badge">Low Engagement</span>
            <span class="badge">Moderate SEL Competence</span>
            <div class="student-count">${c0_count} Students</div>
          </div>
          <div class="student-grid" style="background: #b2ae75">
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
            <div class="column">
              <div class="student-name">1. Dave Swift</div>
              <div class="student-name">2. Dave Swift</div>
              <div class="student-name">3. Dave Swift</div>
              <div class="student-name">4. Dave Swift</div>
              <div class="student-name">5. Dave Swift</div>
              <div class="student-name">6. Dave Swift</div>
              <div class="student-name">7. Dave Swift</div>
              <div class="student-name">8. Dave Swift</div>
              <div class="student-name">9. Dave Swift</div>
              <div class="student-name">10. Dave Swift</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </body>
</html>
  `;
};
