// ============================================================================
// CSS STYLES FOR NINEBOX
// ============================================================================

export const nineboxStyles = `
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

@page {
  size: A4 landscape;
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
  border-bottom: 8px solid #FFD700;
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

.cover-generated-date {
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
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 8px;
}

.page-1 .header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.page-1 .subtitle {
  font-size: 13px;
  font-weight: normal;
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
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 2px;
  background: #333;
  border: 2px solid #333;
  margin: 30px 50px 30px 80px;
  flex: 1;
}

.page-1 .box {
  background: #f0f0f0;
  padding: 10px;
  display: flex;
  flex-direction: column;
}

.page-1 .box-header {
  color: white;
  padding: 5px 8px;
  font-weight: bold;
  font-size: 13px;
  margin: -10px -10px 8px -10px;
}

.page-1 .box-content {
  display: flex;
  justify-content: space-between;
  font-size: 9px;
  margin-bottom: 10px;
  flex-wrap: wrap;
  gap: 4px;
}

.page-1 .box-content div {
  display: flex;
  align-items: center;
}

.page-1 .bullet {
  width: 3px;
  height: 3px;
  background: #333;
  border-radius: 50%;
  display: inline-block;
  margin-right: 4px;
}

.page-1 .student-count {
  text-align: center;
  margin-top: auto;
}

.page-1 .count-circle {
  width: 40px;
  height: 40px;
  border: 2px solid #333;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: bold;
  margin: 0 auto 5px auto;
}

.page-1 .student-label {
  font-size: 10px;
  color: #333;
}

/* Box colors */
.page-1 .c2 {
  background: #f0e6f6;
}
.page-1 .c2 .box-header {
  background: #8b6b9e;
}

.page-1 .b2 {
  background: #e6f3f3;
}
.page-1 .b2 .box-header {
  background: #4a8b8b;
}

.page-1 .a2 {
  background: #e8f3e8;
}
.page-1 .a2 .box-header {
  background: #4a7c4a;
}

.page-1 .c1 {
  background: #f0e6f6;
}
.page-1 .c1 .box-header {
  background: #9b6ba8;
}

.page-1 .b1 {
  background: #e6f3f3;
}
.page-1 .b1 .box-header {
  background: #5a9b9b;
}

.page-1 .a1 {
  background: #e8f3e8;
}
.page-1 .a1 .box-header {
  background: #6b9b6b;
}

.page-1 .c0 {
  background: #f5f2d9;
}
.page-1 .c0 .box-header {
  background: #b8b36d;
}

.page-1 .b0 {
  background: #e6d5d5;
}
.page-1 .b0 .box-header {
  background: #8b5a5a;
}

.page-1 .a0 {
  background: #f2d9d9;
}
.page-1 .a0 .box-header {
  background: #b37373;
}

/* Axis labels */
.page-1 .y-axis {
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%) rotate(-90deg);
  transform-origin: left center;
  font-weight: bold;
  font-size: 11px;
  white-space: nowrap;
  margin-left: -110px;
}

.page-1 .y-axis-labels {
  position: absolute;
  left: 12px;
  top: 30px;
  bottom: 30px;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  font-size: 10px;
}

.page-1 .y-axis-arrow {
  position: absolute;
  left: 30px;
  top: 28px;
  bottom: 28px;
  width: 2px;
  background: #333;
}

.page-1 .y-axis-arrow::before {
  content: "";
  position: absolute;
  top: -6px;
  left: -3px;
  width: 0;
  height: 0;
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-bottom: 8px solid #333;
}

.page-1 .y-axis-arrow::after {
  content: "";
  position: absolute;
  bottom: -6px;
  left: -3px;
  width: 0;
  height: 0;
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-top: 8px solid #333;
}

.page-1 .x-axis {
  text-align: center;
  font-weight: bold;
  font-size: 11px;
  margin-top: 10px;
  margin-left: 80px;
  margin-right: 50px;
}

.page-1 .x-axis-labels {
  display: flex;
  justify-content: space-around;
  margin-top: 6px;
  margin-left: 80px;
  margin-right: 50px;
  font-size: 10px;
}

.page-1 .x-axis-arrow {
  position: relative;
  height: 2px;
  background: #333;
  margin: 10px 80px 0 80px;
}

.page-1 .x-axis-arrow::before {
  content: "";
  position: absolute;
  left: -6px;
  top: -3px;
  width: 0;
  height: 0;
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
  border-right: 8px solid #333;
}

.page-1 .x-axis-arrow::after {
  content: "";
  position: absolute;
  right: -6px;
  top: -3px;
  width: 0;
  height: 0;
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
  border-left: 8px solid #333;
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

.page-2 .container {
  max-width: 100%;
  height: 100%;
}

.page-2 h1 {
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 25px;
}

.page-2 .section {
  margin-bottom: 25px;
}

.page-2 .section-header {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 12px 20px;
  margin-bottom: 3px;
}

.page-2 .a1-header {
  background: #8fbc8f;
}

.page-2 .a2-header {
  background: #6b9b6b;
}

.page-2 .box-label {
  font-size: 20px;
  font-weight: bold;
  color: white;
}

.page-2 .badge {
  background: white;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  color: #333;
}

.page-2 .student-count {
  margin-left: auto;
  font-size: 20px;
  font-weight: bold;
  color: white;
}

.page-2 .student-grid {
  background: #e8f3e8;
  border: 2px solid #6b9b6b;
  padding: 20px 25px;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 15px 20px;
  min-height: 200px;
}

.page-2 .a2-grid {
  background: #d4f0d4;
  border: 2px solid #4a7c4a;
}

.page-2 .student-name {
  font-size: 11px;
  color: #333;
  line-height: 1.4;
}

.page-2 .column {
  display: flex;
  flex-direction: column;
  gap: 6px;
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
  position: relative;
  background: white;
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

/* .logo_container {
      position: absolute;
      bottom: 1rem;
      right: 1rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    } */

.logo_container {
  position: absolute;
  bottom: 1rem;
  right: 1rem;
  display: flex;
  flex-direction: column; /* Changed from default row to column */
  align-items: flex-end; /* Align items to the right */
  gap: 0.5rem;
}

/* Update this to wrap the logo and powered by text together */
.logo_wrapper {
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

.ninth-page-school-info {
  background: #ffd700;
  padding: 0.5rem 1rem;
  font-weight: bold;
  color: #000;
  font-size: 0.9rem;
  width: fit-content;
}

.display-page {
  padding: 2rem;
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
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
`;
