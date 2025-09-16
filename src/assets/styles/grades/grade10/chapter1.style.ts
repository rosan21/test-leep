export const chapterOneStyles = `
  @page {
    size: A4 landscape;
    margin: 10mm;
  }

  body {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: "Arial", sans-serif;
    background: white;
  }

  .page {
    width: 297mm;
    height: 180mm;
    display: flex;
    justify-content: center;
    align-items: center;
    page-break-after: always;
    padding: 2rem;
    box-sizing: border-box;
    position: relative;
    background: white;
  }

  /* 1st page css */
  .g6-c1-s1-page {
    width: 297mm;
    height: 180mm;
    display: flex;
    justify-content: center;
    align-items: center;
    page-break-after: always;
    padding: 2rem;
    box-sizing: border-box;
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

  .logo_container {
    position: absolute;
    bottom: 1rem;
    right: 1rem;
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

  .secondPageFlex {
    display: flex;
    flex-direction: row;
    width: 100%;
    height: 530px;
    gap: 0;
  }

  .image_section {
    width: 50%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .image_section img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .secondPageData {
    width: 50%;
    height: 100%;
    padding: 1rem 2rem;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    position: relative;
  }

  .page_title {
    text-align: center;
    margin-bottom: 1.5rem;
  }

  .page_title h2 {
    font-size: 1.8rem;
    color: #00bfff;
    font-weight: 300;
    margin: 0;
    letter-spacing: 1px;
  }

  .grade_section {
    margin-bottom: 0.8rem;
  }

  .grade_header {
    display: flex;
    align-items: center;
    margin-bottom: 0.3rem;
    gap: 1.5rem;
  }

  .grade_number {
    font-size: 1.5=3rem;
    font-weight: bold;
    min-width: 70px;
  }

  .grade_number.orange {
    color: #ff8c00;
  }

  .grade_number.green {
    color: #32cd32;
  }

  .grade_number.blue {
    color: #00bfff;
  }

  .phase_title {
    font-size: 1.1rem;
    font-weight: bold;
    margin: 0;
    text-transform: uppercase;
  }

  .phase_title.orange {
    color: #ff8c00;
  }

  .phase_title.green {
    color: #32cd32;
  }

  .phase_title.blue {
    color: #00bfff;
  }

  .grade_description {
    font-size: 0.9rem;
    color: #666;
    line-height: 1.3;
    margin-left: 85px;
    text-align: justify;
  }

  /* 2nd page css */
  .g6-c1-p2-page {
    width: 297mm;
    height: 180mm;
    display: flex;
    justify-content: center;
    align-items: center;
    page-break-after: always;
    padding: 2rem;
    box-sizing: border-box;
    position: relative;
    background: white;
  }

  .g6-c1-p2-page-flex {
    display: flex;
    flex-direction: row;
    width: 100%;
    height: 600px;
    gap: 0;
  }

  .g6-c1-p2-content-section {
    width: 50%;
    height: 100%;
    padding: 1rem 2rem;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    position: relative;
  }

  .g6-c1-p2-page-title {
    text-align: left;
    margin-bottom: 2rem;
  }

  .g6-c1-p2-page-title h2 {
    font-size: 1.6rem;
    color: #32cd32;
    font-weight: 300;
    margin: 0;
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  .g6-c1-p2-grade-section {
    margin-bottom: 2rem;
  }

  .g6-c1-p2-grade-header {
    display: flex;
    align-items: baseline;
    margin-bottom: 0.5rem;
    gap: 1rem;
  }

  .g6-c1-p2-grade-number {
    font-size: 1.7rem;
    font-weight: bold;
    min-width: 80px;
  }

  .g6-c1-p2-grade-number.g6-c1-p2-green {
    color: #7cb342;
  }

  .g6-c1-p2-grade-number.g6-c1-p2-blue {
    color: #2196f3;
  }

  .g6-c1-p2-phase-title {
    font-size: 1.2rem;
    font-weight: normal;
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .g6-c1-p2-phase-title.g6-c1-p2-green {
    color: #7cb342;
  }

  .g6-c1-p2-phase-title.g6-c1-p2-blue {
    color: #2196f3;
  }

  .g6-c1-p2-grade-description {
    font-size: 0.95rem;
    color: #333;
    line-height: 1.4;
    text-align: justify;
    margin-top: 0.5rem;
    margin-left: 5rem;
  }

  /* Logo in bottom right of content area */
  .g6-c1-p2-logo-container {
    position: relative;
    bottom: 1rem;
    right: 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .g6-c1-p2-logo-container img {
    height: 40px;
    width: auto;
  }

  .g6-c1-p2-logo-container .g6-c1-p2-powered-by {
    font-size: 0.75rem;
    color: #333;
    display: flex;
    flex-direction: column;
    text-align: left;
    font-weight: bold;
    line-height: 1.1;
  }

  /* Placeholder for student image */
  .g6-c1-p2-student-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    color: #1976d2;
    font-weight: bold;
    text-align: center;
    border-radius: 10px;
  }

  .g6-c1-p2-image-section img {
    width: 100%;
    height: 100%;
    position: relative;
  }

  /* Third Page CSS*/
  .page3 {
    width: 297mm;
    height: 180mm;
    display: flex;
    flex-direction: column;
    padding: 2rem;
    box-sizing: border-box;
    position: relative;
    background: white;
    page-break-after: always;
  }

  /* Header section for page 3 */
  .header-page3 {
    text-align: center;
    margin-bottom: 2rem;
  }

  .header-page3 h1 {
    font-size: 2rem;
    font-weight: bold;
    color: #333;
    margin: 0;
    letter-spacing: 2px;
  }

  .header-page3 p {
    font-size: 1rem;
    color: #888;
    margin: 0.5rem 0 0 0;
    font-weight: normal;
  }

  /* Main content area for page 3 */
  .content-page3 {
    display: flex;
    flex: 1;
    gap: 2rem;
    align-items: flex-start;
  }

  /* Left side illustration for page 3 */
  .illustration-page3 {
    width: 35%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1rem;
  }

  .illustration-page3 svg {
    width: 100%;
    max-width: 400px;
    height: auto;
  }

  .illustration-page3 img {
    width: 100%;
    height: auto;
    max-width: 400px;
  }

  /* Right side workshops for page 3 */
  .workshops-container-page3 {
    width: 65%;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .workshops-row-page3 {
    display: flex;
    gap: 3rem;
    justify-content: space-between;
  }

  .workshop-column-page3 {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .workshop-item-page3 {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .workshop-header-page3 {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    margin-bottom: 0.5rem;
  }

  .workshop-icon-page3 {
    width: 12px;
    height: 12px;
    transform: rotate(45deg);
  }

  .workshop-01-page3 .workshop-icon-page3 {
    background-color: #2e86ab;
  }

  .workshop-02-page3 .workshop-icon-page3 {
    background-color: #f24236;
  }

  .workshop-03-page3 .workshop-icon-page3 {
    background-color: #0f7b0f;
  }

  .workshop-04-page3 .workshop-icon-page3 {
    background-color: #2e86ab;
  }

  .workshop-number-page3 {
    font-size: 1.1rem;
    font-weight: bold;
    color: #333;
  }

  .workshop-title-page3 {
    background-color: #ffd700;
    color: black;
    padding: 0.4rem 0.8rem;
    font-size: 0.8rem;
    font-weight: bold;
    border-radius: 3px;
    margin-bottom: 0.3rem;
    display: inline-block;
  }

  .workshop-description-page3 {
    background-color: #ffd700;
    color: black;
    padding: 0.4rem 0.8rem;
    font-size: 0.6rem;
    font-weight: bold;
    border-radius: 3px;
    display: inline-block;
  }

  .eighth-page-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    max-width: 1200px;
    margin-top: 2rem;
  }

  .eighth-page-school-info {
    background: #ffd700;
    padding: 0.5rem 1rem;
    font-weight: bold;
    color: #000;
    font-size: 0.9rem;
  }

  .eighth-page-powered-by {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .eighth-page-powered-by img {
    height: 40px;
  }

  .eighth-page-powered-by-text {
    display: flex;
    flex-direction: column;
    font-size: 0.8rem;
    color: #666;
    line-height: 1.2;
  }

  .eighth-page-powered-by-text .eighth-page-main-text {
    font-weight: bold;
    color: #333;
  }

  /* 4th page css */

  .fourthPageFlex {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    height: 100%;
    width: 100%;
  }

  .fourthPageHeader {
    text-align: center;
    margin-bottom: 3rem;
    width: 100%;
  }

  .fourthPageHeader h1 {
    font-size: 2rem;
    font-weight: bold;
    color: #2c3e50;
    margin: 0 0 1rem 0;
    letter-spacing: 1px;
  }

  .fourthPageHeader .subtitle {
    font-size: 0.8rem;
    color: #333;
    max-width: 800px;
    margin: 0 auto;
    line-height: 1.4;
  }

  .subtitle .scale-text {
    color: #3498db;
    font-weight: 500;
  }

  .centralFlex {
    display: flex;
    flex-direction: row;
    width: 100%;
    justify-content: space-between;
    align-items: flex-start;
    gap: 2rem;
    flex: 1;
    margin-bottom: 2rem;
  }

  .centralItem {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    width: 32%;
    height: 100%;
  }

  .centralItem img {
    width: 200px;
    height: 200px;
    border-radius: 50%;
    object-fit: cover;
    margin-bottom: 1.5rem;
  }

  .centralItem .title {
    font-size: 1.2rem;
    font-weight: bold;
    color: #2c3e50;
    margin-bottom: 0.3rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .centralItem .year {
    font-size: 1rem;
    font-weight: bold;
    color: #2c3e50;
    margin-bottom: 1rem;
  }

  .centralItem .year.highlight {
    background: #f1c40f;
    padding: 0.2rem 0.5rem;
    border-radius: 3px;
    display: inline-block;
  }

  .centralItem .description {
    font-size: 0.95rem;
    color: #333;
    line-height: 1.4;
    margin-bottom: 1rem;
    max-width: 280px;
  }

  .centralItem .score {
    font-size: 1.5rem;
    font-weight: bold;
    color: #333;
    background: #f1c40f;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
  }

  .percentage-text {
    font-size: 0.95rem;
    color: #333;
    line-height: 1.4;
    max-width: 280px;
  }

  .percentage-highlight {
    font-weight: bold;
    font-size: 1.1rem;
    color: #2c3e50;
  }

  .mainFooter {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    margin-top: auto;
    padding-top: 1rem;
  }

  .name {
    background: #f1c40f;
    padding: 0.5rem 1rem;
    font-weight: bold;
    font-size: 1rem;
    color: #2c3e50;
    text-transform: uppercase;
  }

  .photoText {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .photoText img {
    width: 40px;
    height: auto;
  }

  .photoText .powered-by {
    display: flex;
    flex-direction: column;
    font-size: 0.8rem;
    color: #666;
    line-height: 1.2;
  }

  /* Placeholder background colors for images */
  .img-placeholder-1 {
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: bold;
  }

  .img-placeholder-2 {
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: bold;
  }

  .img-placeholder-3 {
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: bold;
  }

  /* 5th page css */
  .fifthPageFlex {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center !important;
    justify-content: center !important;
    row-gap: 2rem;
    height: 100%;
  }

  .page-title {
    font-size: 1.8rem;
    font-weight: bold;
    color: #333;
    text-align: center;
    margin-bottom: 0.5rem;
  }

  .page-subtitle {
    font-size: 1rem;
    color: #666;
    text-align: center;
    max-width: 600px;
    line-height: 1.4;
    margin-bottom: 2rem;
  }

  .gauge-container {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 200px;
    margin-bottom: 2rem;
  }

  .meter-image {
    max-width: 100%;
    object-fit: contain;
  }

  .studentReview {
    display: flex;
    flex-direction: row;
    column-gap: 4rem;
    justify-content: center;
    width: 100%;
  }

  .eachReview {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    min-width: 120px;
  }

  .eachReview > :first-child {
    font-size: 0.9rem;
    font-weight: bold;
    height: auto;
    margin-bottom: 0.5rem;
    line-height: 1.2;
  }

  .eachReview > :nth-child(2) {
    font-size: 1.2rem;
    font-weight: bold;
    color: #f1c40f;
    background: #f1c40f;
    color: #333;
    padding: 0.2rem 0.8rem;
    border-radius: 4px;
    min-width: 40px;
    text-align: center;
  }

  .school-info {
    position: absolute;
    bottom: 2rem;
    left: 2rem;
    background: #f1c40f;
    color: #333;
    padding: 0.3rem 0.8rem;
    font-size: 0.8rem;
    font-weight: bold;
  }

  .tenth-page {
    /* width: 100vw;
      height: 100vh; */
    width: 297mm;
    height: 180mm;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    position: relative;
    overflow: hidden;
    page-break-after: always;
  }

  .tenth-page-background-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: 0;
  }

  .tenth-page::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 1;
  }

  .tenth-page-content {
    /* position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 2rem;
      max-width: 900px; */
    position: absolute;
    top: 20px;
    right: 50px;
    /* You might want to set a max-width to prevent it from stretching too wide */
  }

  .tenth-page-main-title {
    font-size: 2rem;
    font-weight: bold;
    color: white;
    text-transform: uppercase;
    line-height: 1.1;
    margin-bottom: 2rem;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
    letter-spacing: 2px;
  }

  .tenth-page-subtitle {
    font-size: 1.8rem;
    color: white;
    font-weight: 400;
    line-height: 1.4;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
    max-width: 800px;
  }

  .tenth-page-highlight {
    font-size: 1rem;
    color: white;
    position: relative;
    top: 0.2rem;
    font-weight: normal;
  }

  .g6-c1-s14-page {
    width: 297mm;
    height: 180mm;
    display: flex;
    justify-content: center;
    align-items: center;
    page-break-after: always;
    padding: 2rem;
    box-sizing: border-box;
    position: relative;
    background: white;
  }

  .g6-c1-s14-container {
    display: flex;
    background: white;
    overflow: hidden;
    max-width: 1200px;
    width: 100%;
    min-height: 600px;
    page-break-after: always;
  }

  .g6-c1-s14-content-section {
    flex: 1;
    padding: 50px 40px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .g6-c1-s14-image-section {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
  }

  .g6-c1-s14-image-placeholder {
    width: 80%;
    height: 80%;
    background: rgba(255, 255, 255, 0.1);
    border: 2px dashed rgba(255, 255, 255, 0.3);
    border-radius: 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: rgba(255, 255, 255, 0.7);
    font-size: 18px;
    text-align: center;
    backdrop-filter: blur(10px);
  }

  .g6-c1-s14-header {
    color: #333;
    font-size: 24px;
    font-weight: 600;
    margin-bottom: 30px;
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  .g6-c1-s14-question {
    color: #00bcd4;
    font-size: 20px;
    font-weight: 500;
    margin-bottom: 30px;
    line-height: 1.4;
  }

  .g6-c1-s14-responses {
    margin-bottom: 40px;
  }

  .g6-c1-s14-response-item {
    display: flex;
    margin-bottom: 2px;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }

  .g6-c1-s14-percentage {
    background: linear-gradient(135deg, #4caf50, #45a049);
    color: white;
    padding: 15px 20px;
    font-weight: 600;
    min-width: 140px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
  }

  .g6-c1-s14-response-text {
    background: #f8f9fa;
    padding: 15px 20px;
    flex: 1;
    display: flex;
    align-items: center;
    color: #333;
    font-size: 16px;
    border-left: 3px solid #4caf50;
  }

  .ninth-page-footer-sub {
    display: flex;
    width: 100%;
    max-width: 1200px;
    margin-top: 2rem;
    flex-direction: column;
  }

  .ninth-page-footer {
    display: flex;
    width: 100%;
    max-width: 1200px;
    margin-top: 2rem;
    flex-direction: column;
  }

  .ninth-page-school-info {
    background: #ffd700;
    padding: 0.5rem 1rem;
    font-weight: bold;
    color: #000;
    font-size: 0.9rem;
    width: fit-content;
  }

  .ninth-page-powered-by {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .ninth-page-powered-by img {
    height: 40px;
  }

  .ninth-page-powered-by-text {
    display: flex;
    flex-direction: column;
    font-size: 0.8rem;
    color: #666;
    line-height: 1.2;
  }

  .ninth-page-powered-by-text .ninth-page-main-text {
    font-weight: bold;
    color: #333;
  }

  .c5-slide5-container {
    display: flex;
    width: 100%;
    height: 100%;
    align-items: center;
    gap: 2rem;
  }

  .c5-slide5-content-section {
    flex: 1;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-right: 2rem;
  }

  .c5-slide5-image-section {
    flex: 1;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .c5-slide5-image-section img {
    width: 100%;
    height: 100%;
    position: relative;
  }

  .c5-slide5-purpose-statement {
    margin-bottom: 2.5rem;
  }

  .c5-slide5-purpose-title {
    color: #4a90e2;
    font-size: 1.8rem;
    font-weight: bold;
    margin-bottom: 1rem;
  }

  .c5-slide5-purpose-text {
    color: #333;
    font-size: 1.1rem;
    line-height: 1.6;
    margin: 0;
  }

  .c5-slide5-goal-statement {
    margin-top: 1rem;
  }

  .c5-slide5-goal-title {
    color: #8bc34a;
    font-size: 1.8rem;
    font-weight: bold;
    margin-bottom: 1rem;
  }

  .c5-slide5-goal-text {
    color: #333;
    font-size: 1.1rem;
    line-height: 1.6;
    margin: 0;
  }

  .slide14-container {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    position: relative;
  }

  .slide14-header {
    text-align: center;
    margin-bottom: 3rem;
  }

  .slide14-main-title {
    font-size: 2.8rem;
    font-weight: bold;
    color: #2c3e50;
    letter-spacing: 3px;
    margin-bottom: 1rem;
  }

  .slide14-subtitle {
    background: #f1c40f;
    color: #000;
    padding: 0.4rem 2rem;
    border-radius: 20px;
    font-size: 1rem;
    font-weight: bold;
    display: inline-block;
  }

  .slide14-content {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex: 1;
    gap: 4rem;
    margin-bottom: 2rem;
  }

  .slide14-recommendations {
    display: flex;
    flex-direction: column;
    gap: 6rem;
    width: 50%;
  }

  .slide14-left-column {
    display: flex;
    flex-direction: column;
    gap: 6rem;
    width: 48%;
  }

  .slide14-right-column {
    display: flex;
    flex-direction: column;
    gap: 6rem;
    width: 48%;
  }

  .slide14-recommendation {
    text-align: left;
  }

  .slide14-rec-title {
    font-size: 1.1rem;
    font-weight: bold;
    color: #000;
    margin-bottom: 0.8rem;
  }

  .slide14-rec-content {
    background: #f1c40f;
    padding: 1rem;
    border-radius: 0;
    font-size: 0.9rem;
    line-height: 1.4;
    color: #000;
    font-weight: normal;
  }

  .slide14-image-container {
    width: 40%;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .slide14-circle-image {
    width: 380px;
    height: 380px;
    border-radius: 50%;
    object-fit: cover;
  }

  .slide14-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 1rem;
    margin-top: auto;
  }

  .slide14-school-name {
    background: #f1c40f;
    color: #000;
    padding: 0.4rem 1.5rem;
    border-radius: 0;
    font-weight: bold;
    font-size: 0.9rem;
  }

  .slide14-powered-by {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .slide14-powered-by img {
    width: 60px;
    height: auto;
  }

  .slide14-powered-text {
    display: flex;
    flex-direction: column;
    font-size: 0.8rem;
    color: #000;
    font-weight: bold;
  }

  .slide14-powered-text div:first-child {
    font-size: 0.7rem;
    color: #666;
  }

  .slide14-powered-text div:last-child {
    font-weight: bold;
    color: #000;
  }

  .slide14-recommendations-grid {
    display: flex;
    justify-content: space-between;
    width: 55%;
  }

  .ninth-page-footer-to {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    max-width: 1200px;
    margin-top: 2rem;
  }

  .ninth-page-school-info-to {
    background: #ffd700;
    padding: 0.5rem 1rem;
    font-weight: bold;
    color: #000;
    font-size: 0.9rem;
  }

  .ninth-page-powered-by-to {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .ninth-page-powered-by-to img {
    height: 40px;
  }

  .ninth-page-powered-by-text-to {
    display: flex;
    flex-direction: column;
    font-size: 0.8rem;
    color: #666;
    line-height: 1.2;
  }

  .ninth-page-powered-by-text-to .ninth-page-main-text-to {
    font-weight: bold;
    color: #333;
  }
`;
