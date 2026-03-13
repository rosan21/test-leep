// CSS STYLES FOR NINEBOX

export const nineboxStyles = `
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

@page {
  size: 1123px 749px;
  margin: 0;
}

body {
  font-family: 'League Spartan', sans-serif;
  background: white;
}

/* First Page CSS*/
.cover-container {
  width: 1123px;
  height: 749px;
  position: relative;
  background: white;
  margin: 0 auto;
  box-sizing: border-box;
  overflow: hidden;
  page-break-after: always;
  padding: 2rem;
}

.cover-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 0;
}

.cover-school-name {
  background: #ffd700;
  padding: 12px 10px;
  font-size: 24px;
  font-weight: 600;
  color: #333333;
  letter-spacing: 1px;
}

.cover-school-year {
  padding: 10px 5px;
  font-size: 24px;
  font-weight: 700;
  color: #333333;
  letter-spacing: 1px;
  border-bottom: 8px solid #ffd700;
}

.cover-content {
  display: flex;
  padding: 60px 40px;
  gap: 60px;
  align-items: center;
}

.cover-left-section {
  flex: 1;
}

.cover-image-placeholder {
  width: 100%;
  max-width: 540px;
  height: 540px;
  background: linear-gradient(135deg, #d4a574 0%, #c89860 100%);
  border-radius: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 30px rgba(0,0,0,0.15);
  overflow: hidden;
}

.cover-image-placeholder img {
  width: 100%;
  height: 102%;
  object-fit: cover;
}

.cover-right-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 9px;
}

.cover-leep-text {
  font-size: 44px;
  font-weight: 700;
  color: #333333;
  letter-spacing: 2px;
  text-align: center;
  width: 80%;
}

.cover-grade-box {
  background: #ffd700;
  padding: 15px 35px 12px 35px;
  font-size: 64px;
  font-weight: 800;
  color: #22B6D3;
  letter-spacing: 2px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  line-height: 1;
}

.cover-chapter-text {
  font-size: 44px;
  font-weight: 700;
  color: #333333;
  letter-spacing: 2px;
  margin-top: 10px;
  text-align: center;
  width: 87%;
}

.logo_container {
  position: absolute;
  bottom: 1rem;
  right: 3rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.logo_container img {
  height: 40px;
  width: auto;
}

.logo_container .powered_by {
  font-size: 0.75rem;
  color: #333;
  display: flex;
  flex-direction: column;
  text-align: left;
  font-weight: bold;
  line-height: 1.1;
}

.cover-generated-date,
.page-1 .page-generated-date,
.page-2 .page-generated-date {
  position: absolute;
  bottom: 1rem;
  left: 2rem;
  font-size: 0.9rem;
  color: #666;
  font-weight: 400;
}

/* ===== PAGE 1 STYLES ===== */
.page-1 {
  padding: 2rem;
  width: 1123px;
  height: 749px;
  page-break-after: always;
  margin: 0 auto;
  position: relative;
  background: white;
  box-sizing: border-box;
  overflow: hidden;
}

.page-1 .container {
  max-width: 100%;
  height: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
}

.page-1 h1 {
  font-size: 36px;
  font-weight: 900;
  margin-bottom: 4px;
  letter-spacing: 0.5px;
  background: linear-gradient(to right, #0B98DB, #6FBB75, #B3D331);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.page-1 .header {
  margin-bottom: 20px;
}

.page-1 .subtitle {
  font-size: 24px;
  font-weight: 700;
  color: #888;
}

.page-1 .generated-date {
  color: #666;
  font-size: 11px;
}

.page-1 .grid-wrapper {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.page-1 .grid {
  display: grid;
  grid-template-columns: repeat(3, 301.33px);
  grid-template-rows: repeat(3, 156px);
  gap: 16px;
  margin: 35px 50px 30px 80px;
  width: 928px;
  height: 492px;
}

.page-1 .box {
  width: 301.33px;
  height: 156px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.page-1 .box-header {
  color: white;
  padding: 10px 12px;
  font-weight: 700;
  font-size: 16px;
  text-align: center;
  border-bottom: 4px solid white;
}

.page-1 .box-content {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  padding: 12px;
  flex-wrap: wrap;
  gap: 4px;
  flex: 1;
}

.page-1 .box-content div {
  display: flex;
  align-items: center;
}

.page-1 .bullet {
  width: 4px;
  height: 4px;
  background: #333;
  border-radius: 50%;
  display: inline-block;
  margin-right: 5px;
}

.page-1 .student-count {
  text-align: center;
  margin-top: auto;
  padding-bottom: 12px;
}

.page-1 .count-circle {
  width: 62px;
  height: 61px;
  background: white;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  margin: 0 auto;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  color: #333;
}

.page-1 .count-circle > div:first-child {
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
}

.page-1 .student-label {
  font-size: 10px;
  color: #666;
  margin-top: 2px;
}

/* Box colors */
.page-1 .c2 { background: rgba(224, 102, 63, 0.2); }
.page-1 .c2 .box-header { background: #E0663F; }

.page-1 .b2 { background: rgba(31, 160, 229, 0.2); }
.page-1 .b2 .box-header { background: #1FA0E5; }

.page-1 .a2 { background: rgba(179, 211, 49, 0.2); }
.page-1 .a2 .box-header { background: #B3D331; }

.page-1 .c1 { background: rgba(242, 140, 107, 0.2); }
.page-1 .c1 .box-header { background: #F28C6B; }

.page-1 .b1 { background: rgba(95, 192, 234, 0.2); }
.page-1 .b1 .box-header { background: #5FC0EA; }

.page-1 .a1 { background: rgba(214, 235, 140, 0.2); }
.page-1 .a1 .box-header { background: #D6EB8C; }

.page-1 .c0 { background: rgba(184, 50, 50, 0.2); }
.page-1 .c0 .box-header { background: #B83232; }

.page-1 .b0 { background: rgba(217, 154, 0, 0.2); }
.page-1 .b0 .box-header { background: #D99A00; }

.page-1 .a0 { background: rgba(244, 196, 48, 0.2); }
.page-1 .a0 .box-header { background: #F4C430; }

/* Axis labels */
.page-1 .y-axis {
  position: absolute;
  left: -5px;
  top: 59%;
  transform: translateY(-50%) rotate(-90deg);
  transform-origin: left center;
  font-weight: 600;
  font-size: 12px;
  white-space: nowrap;
  color: #333;
}

.page-1 .y-axis-labels {
  position: absolute;
  left: 32px;
  top: 120px;
  width: 41px;
  height: 322px;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  font-size: 11px;
  color: #666;
  font-weight: 600;
}

.page-1 .y-axis-arrow {
  position: absolute;
  left: 22px;
  top: 91px;
  height: 379px;
  width: 3px;
  background: linear-gradient(to bottom, #4AA5D0, #8ABE4D);
}

.page-1 .y-axis-arrow::before {
  content: "";
  position: absolute;
  top: -8px;
  left: -4px;
  width: 0;
  height: 0;
  border-left: 5.5px solid transparent;
  border-right: 5.5px solid transparent;
  border-bottom: 10px solid #4AA5D0;
}

.page-1 .y-axis-arrow::after {
  content: "";
  position: absolute;
  bottom: -8px;
  left: -4px;
  width: 0;
  height: 0;
  border-left: 5.5px solid transparent;
  border-right: 5.5px solid transparent;
  border-top: 10px solid #3BADC9;
}

.page-1 .x-axis {
  text-align: center;
  font-weight: 600;
  font-size: 12px;
  margin-top: 7px;
  margin-left: 80px;
  margin-right: 50px;
  color: #333;
}

.page-1 .x-axis-labels {
  display: flex;
  justify-content: space-around;
  margin-top: -6px;
  margin-left: 80px;
  margin-right: 50px;
  font-size: 11px;
  color: #666;
  font-weight: 600;
}

.page-1 .x-axis-arrow {
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 738px;
  height: 3px;
  background: linear-gradient(to right, #4AA5D0, #8ABE4D);
}

.page-1 .x-axis-arrow::before {
  content: "";
  position: absolute;
  left: -8px;
  top: -4px;
  width: 0;
  height: 0;
  border-top: 5.5px solid transparent;
  border-bottom: 5.5px solid transparent;
  border-right: 10px solid #4AA5D0;
}

.page-1 .x-axis-arrow::after {
  content: "";
  position: absolute;
  right: -8px;
  top: -4px;
  width: 0;
  height: 0;
  border-top: 5.5px solid transparent;
  border-bottom: 5.5px solid transparent;
  border-left: 10px solid #8ABE4D;
}

.page-1 .summary {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: 80px;
  flex-wrap: wrap;
  margin-top: 12px;
}

.page-1 .summary-box {
  background: #8b8bc7;
  color: white;
  padding: 8px 16px;
  border-radius: 5px;
  font-weight: bold;
  font-size: 12px;
}

.page-1 .summary-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
}

.page-1 .equals,
.page-1 .plus {
  font-size: 16px;
  font-weight: bold;
}

.page-1 .top-performers {
  background: #d4f0d4;
  padding: 6px 12px;
  border-radius: 4px;
}

.page-1 .average-performers {
  background: #e8e8f5;
  padding: 6px 12px;
  border-radius: 4px;
}

.page-1 .needs-development {
  background: #f5d4e8;
  padding: 6px 12px;
  border-radius: 4px;
}

.page-1 .summary-item span {
  font-weight: bold;
}

/* ===== PAGE 2 STYLES ===== */
.page-2 {
  padding: 2rem;
  width: 1123px;
  height: 749px;
  page-break-after: always;
  margin: 0 auto;
  position: relative;
  background: white;
  box-sizing: border-box;
  overflow: hidden;
}

.page-2 h1 {
  font-size: 36px;
  font-weight: 900;
  margin-bottom: 4px;
  letter-spacing: 0.5px;
  background: linear-gradient(to right, #0B98DB, #6FBB75, #B3D331);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.page-2 .subtitle {
  font-size: 24px;
  font-weight: 700;
  color: #888;
  margin-bottom: 24px;
}

.page-2 .section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #D6EB8C;
  border-radius: 8px 8px 0 0;
  padding: 10px 16px;
  margin-bottom: 4px;
}

.page-2 .section-header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.page-2 .section-grade {
  font-size: 16px;
  font-weight: 700;
  color: #333;
}

.page-2 .section-tag {
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 4px 12px;
  font-size: 12px;
  color: #555;
}

.page-2 .section-count {
  font-size: 16px;
  font-weight: 700;
  color: #333;
}

.page-2 .student-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
  background: rgba(214, 235, 140, 0.2);
  padding: 16px;
  border-radius: 0 0 8px 8px;
}

.page-2 .student-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #bbd2dd;
  border-radius: 6px;
  padding: 8px 12px;
  border-bottom: none;
}

.page-2 .student-name {
  font-size: 12px;
  font-weight: 600;
  color: #333;
}

.page-2 .student-grade-info {
  text-align: right;
}

.page-2 .student-grade-label {
  font-size: 8px;
  color: #888;
}

.page-2 .student-grade-value {
  font-size: 12px;
  font-weight: 700;
  color: #333;
}

/* Coordinate color variants */
.page-2.coord-a2 .section-header { background: #B3D331; }
.page-2.coord-a2 .student-grid { background: rgba(179, 211, 49, 0.2); }

.page-2.coord-a1 .section-header { background: #D6EB8C; }
.page-2.coord-a1 .student-grid { background: rgba(214, 235, 140, 0.2); }

.page-2.coord-a0 .section-header { background: #F4C430; }
.page-2.coord-a0 .student-grid { background: rgba(244, 196, 48, 0.2); }

.page-2.coord-b2 .section-header { background: #1FA0E5; }
.page-2.coord-b2 .student-grid { background: rgba(31, 160, 229, 0.2); }

.page-2.coord-b1 .section-header { background: #5FC0EA; }
.page-2.coord-b1 .student-grid { background: rgba(95, 192, 234, 0.2); }

.page-2.coord-b0 .section-header { background: #D99A00; }
.page-2.coord-b0 .student-grid { background: rgba(217, 154, 0, 0.2); }

.page-2.coord-c2 .section-header { background: #E0663F; }
.page-2.coord-c2 .student-grid { background: rgba(224, 102, 63, 0.2); }

.page-2.coord-c1 .section-header { background: #F28C6B; }
.page-2.coord-c1 .student-grid { background: rgba(242, 140, 107, 0.2); }

.page-2.coord-c0 .section-header { background: #B83232; }
.page-2.coord-c0 .student-grid { background: rgba(184, 50, 50, 0.2); }

/* ===== BELOW THRESHOLD PAGE STYLES ===== */
.page-2.coord-threshold .section-header { background: #CDCDCD; }
.page-2.coord-threshold .section-grade { color: white; }
.page-2.coord-threshold .section-count { color: white; }
.page-2.coord-threshold .student-grid { background: #F0F1F4; }

.page-2.coord-threshold h1 {
  font-size: 36px;
  font-weight: 900;
  margin-bottom: 4px;
  letter-spacing: 0.5px;
  background: linear-gradient(to right, #0B98DB, #6FBB75, #B3D331);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.threshold-warning {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: #FDEDEC;
  border: 1px solid #F5C6CB;
  border-radius: 8px;
  padding: 14px 16px;
  margin-bottom: 4px;
}

.threshold-warning .warning-icon {
  width: 24px;
  height: 24px;
  min-width: 24px;
  background: #E74C3C;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  margin-top: 2px;
}

.threshold-warning .warning-text {
  font-size: 13px;
  color: #555;
  line-height: 1.5;
}

.g6-c1-s1-page {
  width: 1123px;
  height: 749px;
  display: flex;
  justify-content: center;
  align-items: center;
  page-break-after: always;
  padding: 2rem;
  margin: 0 auto;
  position: relative;
  background: white;
  box-sizing: border-box;
  overflow: hidden;
}

.g6-c1-s1-container {
  width: 100%;
  height: 100%;
  display: flex;
  position: relative;
}

.g6-c1-s1-left-section {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.g6-c1-s1-image-placeholder {
  width: 120%;
  height: 100%;
  background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  color: #888;
  font-size: 1.2rem;
  text-align: center;
}

.g6-c1-s1-right-section {
  flex: 1;
  padding: 3rem 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.g6-c1-s1-header {
  text-align: right;
  margin-bottom: 2rem;
}

.g6-c1-s1-school-name {
  background: #ffd700;
  padding: 0.5rem 1rem;
  font-size: 1.5rem;
  color: #333;
  margin-bottom: 0.5rem;
  display: inline-block;
}

.g6-c1-s1-school-year {
  background: #ffd700;
  padding: 0.3rem 1rem;
  font-size: 1.5rem;
  color: #333;
  display: inline-block;
}

.g6-c1-s1-main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
}

.g6-c1-s1-leep-title {
  font-size: 2.5rem;
  font-weight: bold;
  color: #22b6d3;
  margin-bottom: 1rem;
  letter-spacing: 2px;
}

.g6-c1-s1-grade-highlight {
  background: #ffd700;
  color: #22b6d3;
  padding: 0.2rem 0.5rem;
  font-weight: bold;
}

.g6-c1-s1-chapter-title {
  font-size: 2.5rem;
  font-weight: bold;
  color: #22b6d3;
  margin-top: 1rem;
}

.g6-c1-s1-chapter-highlight {
  background: #ffd700;
  color: #22b6d3;
  padding: 0.2rem 0.5rem;
  font-weight: bold;
}

.g6-c1-s1-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-top: 2rem;
}

.logo_wrapper {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.ninth-page-school-info {
  background: #ffd700;
  padding: 0.5rem 1rem;
  font-weight: bold;
  color: #000;
  font-size: 0.9rem;
  width: fit-content;
}

.display-page {
  padding: 0;
  width: 1123px;
  height: 749px;
  page-break-after: always;
  background: white;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  box-sizing: border-box;
  overflow: hidden;
}

.display-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 1123px;
  height: 749px;
}
`;
