import { IFinalResponseNinebox } from "@/modules/ninebox/types";

import { nineboxStyles } from "@/assets/styles/ninebox/ninebox.style";

import { NINEBOX_IMAGES_PATH } from "@/modules/report/utils/constants";

import renderSchoolInfo from "@/shared/utils/render-school-info.util";
import { getOrdinal, formatChapters } from "@/modules/ninebox/utils/formatters";
import {
  renderStudentList,
  ExtractCoordinatesCount,
  ExtractCoordinatesStudents,
} from "@/modules/ninebox/utils/coordinates.util";

/**
 * Configuration for each coordinate page
 */
const COORDINATE_CONFIGS: {
  key: string;
  selTag: string;
  engagementTag: string;
}[] = [
  { key: "a0", selTag: "Low SEL", engagementTag: "High Engagement" },
  { key: "a1", selTag: "Moderate SEL", engagementTag: "High Engagement" },
  { key: "a2", selTag: "High SEL", engagementTag: "High Engagement" },
  { key: "b2", selTag: "High SEL", engagementTag: "Moderate Engagement" },
  { key: "b1", selTag: "Moderate SEL", engagementTag: "Moderate Engagement" },
  { key: "b0", selTag: "Low SEL", engagementTag: "Moderate Engagement" },
  { key: "c2", selTag: "High SEL", engagementTag: "Low Engagement" },
  { key: "c1", selTag: "Moderate SEL", engagementTag: "Low Engagement" },
  { key: "c0", selTag: "Low SEL", engagementTag: "Low Engagement" },
];

/**
 * Generates the HTML template for the Nine Box report
 *
 * @param {IFinalResponseNinebox} params - The parameters containing chapter data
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

  const counts: Record<string, number> = {
    a0: a0_count,
    a1: a1_count,
    a2: a2_count,
    b0: b0_count,
    b1: b1_count,
    b2: b2_count,
    c0: c0_count,
    c1: c1_count,
    c2: c2_count,
  };

  const students: Record<string, typeof a0Students> = {
    a0: a0Students,
    a1: a1Students,
    a2: a2Students,
    b0: b0Students,
    b1: b1Students,
    b2: b2Students,
    c0: c0Students,
    c1: c1Students,
    c2: c2Students,
  };

  const generatedDate = new Date().toLocaleDateString();

  const coordinatePages = COORDINATE_CONFIGS.map(({ key, selTag, engagementTag }) => {
    const upperKey = key.toUpperCase();
    return `
    <!-- PAGE: ${upperKey} -->
    <div class="page-2 coord-${key}">
      <h1>9-Box Talent Assessment Report: ${upperKey} </h1>
      <div class="subtitle">School Engagement VS Social Emotional Learning Matrix</div>

      <div class="section-header">
        <div class="section-header-left">
          <span class="section-grade">${upperKey}</span>
          <span class="section-tag">${selTag}</span>
          <span class="section-tag">${engagementTag}</span>
        </div>
        <span class="section-count">${counts[key]} Students</span>
      </div>

      <div class="student-grid">
        ${renderStudentList(students[key], 10, upperKey)}
      </div>
      <div class="page-generated-date">Generated on: ${generatedDate}</div>
    </div>`;
  }).join("\n");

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

      <div class="cover-generated-date">Generated on: ${generatedDate}</div>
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
        <h1><span class="nine-box">9 BOX</span> <span class="talent-report">TALENT ASSESSMENT REPORT</span></h1>

        <div class="header">
          <div class="subtitle">School Engagement VS Social Emotional Learning Matrix</div>
        </div>

        <div class="grid-wrapper">
          <div class="y-axis">Social Emotional Learning</div>

          <div class="y-axis-labels">
            <div>High</div>
            <div>Medium</div>
            <div>Low</div>
          </div>

          <div class="y-axis-arrow"></div>

          <div class="grid">
            <!-- Row 3 (Top) -->
            <div class="box c2">
              <div class="box-header">C2</div>
              <div class="box-content">
                <div><span class="bullet"></span> High SEL</div>
                <div><span class="bullet"></span> Low Engagement</div>
              </div>
              <div class="student-count">
                <div class="count-circle">
                  <div>${c2_count}</div>
                  <div class="student-label">Students</div>
                </div>
              </div>
            </div>

            <div class="box b2">
              <div class="box-header">B2</div>
              <div class="box-content">
                <div><span class="bullet"></span> High SEL</div>
                <div><span class="bullet"></span> Moderate Engagement</div>
              </div>
              <div class="student-count">
                <div class="count-circle">
                  <div>${b2_count}</div>
                  <div class="student-label">Students</div>
                </div>
              </div>
            </div>

            <div class="box a2">
              <div class="box-header">A2</div>
              <div class="box-content">
                <div><span class="bullet"></span> High SEL</div>
                <div><span class="bullet"></span> High Engagement</div>
              </div>
              <div class="student-count">
                <div class="count-circle">
                  <div>${a2_count}</div>
                  <div class="student-label">Students</div>
                </div>
              </div>
            </div>

            <!-- Row 2 (Middle) -->
            <div class="box c1">
              <div class="box-header">C1</div>
              <div class="box-content">
                <div><span class="bullet"></span> Moderate SEL</div>
                <div><span class="bullet"></span> Low Engagement</div>
              </div>
              <div class="student-count">
                <div class="count-circle">
                  <div>${c1_count}</div>
                  <div class="student-label">Students</div>
                </div>
              </div>
            </div>

            <div class="box b1">
              <div class="box-header">B1</div>
              <div class="box-content">
                <div><span class="bullet"></span> Moderate SEL</div>
                <div><span class="bullet"></span> Moderate Engagement</div>
              </div>
              <div class="student-count">
                <div class="count-circle">
                  <div>${b1_count}</div>
                  <div class="student-label">Students</div>
                </div>
              </div>
            </div>

            <div class="box a1">
              <div class="box-header">A1</div>
              <div class="box-content">
                <div><span class="bullet"></span> Moderate SEL</div>
                <div><span class="bullet"></span> High Engagement</div>
              </div>
              <div class="student-count">
                <div class="count-circle">
                  <div>${a1_count}</div>
                  <div class="student-label">Students</div>
                </div>
              </div>
            </div>

            <!-- Row 1 (Bottom) -->
            <div class="box c0">
              <div class="box-header">C0</div>
              <div class="box-content">
                <div><span class="bullet"></span> Low SEL</div>
                <div><span class="bullet"></span> Low Engagement</div>
              </div>
              <div class="student-count">
                <div class="count-circle">
                  <div>${c0_count}</div>
                  <div class="student-label">Students</div>
                </div>
              </div>
            </div>

            <div class="box b0">
              <div class="box-header">B0</div>
              <div class="box-content">
                <div><span class="bullet"></span> Low SEL</div>
                <div><span class="bullet"></span> Moderate Engagement</div>
              </div>
              <div class="student-count">
                <div class="count-circle">
                  <div>${b0_count}</div>
                  <div class="student-label">Students</div>
                </div>
              </div>
            </div>

            <div class="box a0">
              <div class="box-header">A0</div>
              <div class="box-content">
                <div><span class="bullet"></span> Low SEL</div>
                <div><span class="bullet"></span> High Engagement</div>
              </div>
              <div class="student-count">
                <div class="count-circle">
                  <div>${a0_count}</div>
                  <div class="student-label">Students</div>
                </div>
              </div>
            </div>
          </div>

          <div class="x-axis-labels">
            <div>Low</div>
            <div>Medium</div>
            <div>High</div>
          </div>

          <div class="x-axis">School Engagement and Motivation</div>

          <div class="x-axis-arrow"></div>
        </div>
      </div>
      <div class="page-generated-date">Generated on: ${generatedDate}</div>
    </div>

    ${coordinatePages}

    <!-- BELOW RESPONSE THRESHOLD PAGE -->
    <div class="page-2 coord-threshold">
      <h1>Student's Below Response Threshold</h1>
      <div class="subtitle">School Engagement VS Social Emotional Learning Matrix</div>

      <div class="section-header">
        <div class="section-header-left">
          <span class="section-grade">Below Threshold</span>
          <span class="section-tag">Less than 70% survey responses</span>
        </div>
        <span class="section-count">${null_count} Students</span>
      </div>

      <div class="threshold-warning">
        <div class="warning-icon">!</div>
        <div class="warning-text">These students did not meet the minimum 70% response threshold for either School Engagement or Social Emotional Learning questions and cannot be accurately placed in the 9-Box grid.</div>
      </div>

      <div class="student-grid">
        ${renderStudentList(nullStudents, 10, "null")}
      </div>
      <div class="page-generated-date">Generated on: ${generatedDate}</div>
    </div>

    <div class="display-page">
      <img src="${NINEBOX_IMAGES_PATH}/recommendation1.webp" alt="LEEP Student Data - Nine Box" class="display-image" />
    </div>

    <div class="display-page">
      <img src="${NINEBOX_IMAGES_PATH}/recommendation2.webp" alt="LEEP Student Data - Nine Box" class="display-image" />
    </div>

    <div class="display-page">
      <img src="${NINEBOX_IMAGES_PATH}/recommendation3.webp" alt="LEEP Student Data - Nine Box" class="display-image" />
    </div>

    <div class="display-page">
      <img src="${NINEBOX_IMAGES_PATH}/recommendation4.webp" alt="LEEP Student Data - Nine Box" class="display-image" />
    </div>

    <div class="display-page">
      <img src="${NINEBOX_IMAGES_PATH}/recommendation5.webp" alt="LEEP Student Data - Nine Box" class="display-image" />
    </div>

    <div class="display-page">
      <img src="${NINEBOX_IMAGES_PATH}/recommedation6.webp" alt="LEEP Student Data - Nine Box" class="display-image" />
    </div>

    <div class="display-page">
      <img src="${NINEBOX_IMAGES_PATH}/recommedation7.webp" alt="LEEP Student Data - Nine Box" class="display-image" />
    </div>

    <div class="display-page">
      <img src="${NINEBOX_IMAGES_PATH}/recommedation8.webp" alt="LEEP Student Data - Nine Box" class="display-image" />
    </div>

    <div class="display-page">
      <img src="${NINEBOX_IMAGES_PATH}/recommedation9.webp" alt="LEEP Student Data - Nine Box" class="display-image" />
    </div>

    <div class="display-page">
      <img src="${NINEBOX_IMAGES_PATH}/recommedation10.webp" alt="LEEP Student Data - Nine Box" class="display-image" />
    </div>
  </body>
</html>
`;
};
