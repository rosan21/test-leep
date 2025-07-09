// ============================================================================
// CSS STYLES FOR CHAPTER 1 REPORT
// ============================================================================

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

    /* First Page CSS*/
    .page_div {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 100%;
      width: 100%;
      gap: 3rem;
    }

    /* Image container - left side */
    .image_container {
      width: 55%;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .image_container img {
      width: 100%;
      height: auto;
      max-height: 90%;
      object-fit: contain;
      border: 6px solid #90ee90;
      border-radius: 12px;
    }

    /* Data container - right side */
    .data_div {
      width: 45%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 1rem 0;
      position: relative;
    }

    /* School year at top right */
    .school_year_top {
      position: absolute;
      top: 0;
      right: 0;
      background-color: #ffd700;
      color: black;
      padding: 0.8rem 2rem;
      font-size: 1.1rem;
      font-weight: bold;
      border-radius: 6px;
    }

    /* Main title section */
    .data_div_center {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: flex-start;
      text-align: left;
      margin-top: 4rem;
    }

    .data_div_center h1 {
      font-size: 5rem;
      font-weight: 300;
      margin: 0.2rem 0;
      color: #00bfff;
      letter-spacing: 3px;
      line-height: 1;
    }

    .grade_highlight {
      background-color: #ffd700;
      color: #00bfff;
      padding: 0.3rem 1rem;
      border-radius: 6px;
      display: inline-block;
      margin: 0 0.5rem;
      font-weight: bold;
    }

    .chapter_highlight {
      background-color: #ffd700;
      color: #00bfff;
      padding: 0.3rem 1rem;
      border-radius: 6px;
      display: inline-block;
      margin: 0 0.5rem;
      font-weight: bold;
    }

    /* School name at bottom */
    .data_div_bottom {
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      align-items: flex-start;
      text-align: left;
      margin-bottom: 2rem;
    }

    .data_div_bottom .school_name {
      background-color: #ffd700;
      color: black;
      padding: 0.8rem 2rem;
      border-radius: 6px;
      font-size: 1.1rem;
      font-weight: bold;
      display: inline-block;
    }

    /* Logo in bottom right of content area */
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

    /* Second Page CSS*/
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

    /* Footer for page 3 */
    .footer-page3 {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 2rem;
      padding-top: 1rem;
    }

    .school-name-page3 {
      background-color: #ffd700;
      color: black;
      padding: 0.4rem 1.5rem;
      /* Reduced vertical padding for better alignment */
      font-size: 1rem;
      font-weight: bold;
      border-radius: 4px;
      margin-top: 2rem;
    }

    /* Fourth Page CSS*/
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

    /* Fifth Page CSS */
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

    .eachReview> :first-child {
      font-size: 0.9rem;
      font-weight: bold;
      height: auto;
      margin-bottom: 0.5rem;
      line-height: 1.2;
    }

    .eachReview> :nth-child(2) {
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



    /* Sixth Page CSS */
    .image-container {
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
    }

    .title-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      display: flex;
      justify-content: center;
      align-items: flex-start;
      padding-top: 3rem;
      z-index: 5;
    }

    .title-overlay h1 {
      font-size: 4rem;
      font-weight: bold;
      color: white;
      text-align: center;
      margin: 0;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
      letter-spacing: 0.1em;
      font-family: 'Arial', sans-serif;
    }

    .cheers-fears-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
    }

    /* Seventh Page CSS */
    .seventh-page {
      width: 297mm;
      height: 180mm;
      display: flex;
      flex-direction: row;
      padding: 0;
      box-sizing: border-box;
      position: relative;
      background: white;
    }

    /* Left side with the existing image */
    .seventh-page-left {
      width: 50%;
      height: 100%;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .seventh-page-left img {
      width: 100%;
      object-fit: cover;
    }

    /* Right section with content */
    .seventh-page-right {
      width: 50%;
      height: 100%;
      background: white;
      display: flex;
      flex-direction: column;
      padding: 2rem;
      box-sizing: border-box;
    }

    .seventh-page-intro {
      font-size: 1.4rem;
      line-height: 1.6;
      margin-bottom: 3rem;
      color: #2c3e50;
      font-weight: 500;
    }

    .seventh-page-grid {
      flex: 1;
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-template-rows: 1fr 1fr;
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .seventh-page-card {
      background: white;
      border-radius: 10px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .seventh-page-header {
      padding: 1rem;
      color: white;
      font-weight: bold;
      font-size: 1.1rem;
      text-align: center;
      letter-spacing: 1px;
    }

    .seventh-cheer-header {
      background: linear-gradient(45deg, #00bcd4, #0097a7);
    }

    .seventh-fear-header {
      background: linear-gradient(45deg, #8bc34a, #689f38);
    }

    .seventh-page-content {
      flex: 1;
      padding: 1.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f8f9fa;
      font-size: 1rem;
      color: #555;
      text-align: center;
      min-height: 80px;
    }

    /* eight Page CSS */
    .eighth-page {
      page-break-after: always;
    }

    .eighth-page-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex-grow: 1;
      justify-content: center;
      width: 100%;
      max-width: 1200px;
    }

    .eighth-page-title {
      font-size: 1.5rem;
      font-weight: 500;
      text-align: center;
      margin-bottom: 3rem;
      color: #333;
      line-height: 1.4;
      max-width: 900px;
    }

    .eighth-page-influences-grid {
      display: flex;
      flex-direction: row;
      gap: 8rem;
      justify-content: center;
      align-items: center;
      width: 100%;
    }

    .eighth-page-influence-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 1.5rem;
    }

    .eighth-page-circular-image {
      width: 300px;
      height: 300px;
      border-radius: 50%;
      overflow: hidden;
      background: #f0f0f0;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .eighth-page-circular-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .eighth-page-influence-label {
      font-size: 1.1rem;
      font-weight: 600;
      color: #333;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      max-width: 250px;
      line-height: 1.3;
    }

    .eighth-page-percentage {
      font-size: 1.5rem;
      font-weight: bold;
      color: #000;
      background: #ffd700;
      padding: 0.3rem 1rem;
      border-radius: 4px;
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

    /* ninth Page CSS */
    .ninth-page {
      page-break-after: always;
    }

    .ninth-page-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex-grow: 1;
      justify-content: center;
      width: 100%;
      max-width: 1200px;
    }

    .ninth-page-title {
      font-size: 1.5rem;
      font-weight: 500;
      text-align: center;
      margin-bottom: 3rem;
      color: #333;
      line-height: 1.4;
      max-width: 900px;
    }

    .ninth-page-influences-grid {
      display: flex;
      flex-direction: row;
      gap: 4rem;
      justify-content: center;
      align-items: center;
      width: 100%;
    }

    .ninth-page-influence-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 1.5rem;
      flex: 1;
      max-width: 320px;
    }

    .ninth-page-circular-image {
      width: 280px;
      height: 280px;
      border-radius: 50%;
      overflow: hidden;
      background: #f0f0f0;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .ninth-page-circular-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .ninth-page-influence-label {
      font-size: 1rem;
      font-weight: 600;
      color: #333;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      max-width: 280px;
      line-height: 1.3;
    }

    .ninth-page-percentage {
      font-size: 1.5rem;
      font-weight: bold;
      color: #000;
      background: #ffd700;
      padding: 0.3rem 1rem;
      border-radius: 4px;
      display: inline-block;
    }

    .ninth-page-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      max-width: 1200px;
      margin-top: 2rem;
    }

    .ninth-page-school-info {
      background: #ffd700;
      padding: 0.5rem 1rem;
      font-weight: bold;
      color: #000;
      font-size: 0.9rem;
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

    .tenth-page {
      width: 100vw;
      height: 100vh;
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
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.4);
      z-index: 1;
    }

    .tenth-page-content {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 2rem;
      max-width: 900px;
    }

    .tenth-page-main-title {
      font-size: 4rem;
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

    .page11 {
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

    .page11Flex {
      display: flex;
      flex-direction: column;
      row-gap: 4rem;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
    }

    .page11TopText {
      font-size: 2.2rem;
      font-weight: normal;
      text-align: center;
      color: #333;
      line-height: 1.2;
    }

    .page11MiddleItems {
      display: flex;
      flex-direction: row;
      column-gap: 2rem;
      justify-content: center;
      align-items: center;
      width: 100%;
    }

    .page11Texts {
      display: flex;
      flex-direction: column;
      row-gap: 3rem;
      width: 33.33%;
    }

    .page11Text {
      display: flex;
      flex-direction: column;
      row-gap: 0.5rem;
      width: 100%;
      text-align: left;
    }

    .page11BoldText {
      font-weight: bold;
      font-size: 1rem;
      color: #333;
      position: relative;
      padding-left: 20px;
    }

    .page11Text div:last-child {
      font-size: .8rem;
      line-height: 1.4;
      color: #666;
      text-align: justify;
    }

    #page11Image {
      width: 400px;
      height: 400px;
      border-radius: 50%;
      object-fit: cover;
    }

    .page11Footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      margin-top: -5rem;
    }

    .page11Name {
      background: #FFD700;
      color: #333;
      padding: 0.5rem 1rem;
      font-weight: bold;
      font-size: 1rem;
    }

    .page11PhotoText {
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      gap: 1rem;
    }

    .page11LogoImg {
      width: 30%;
      max-width: 100px;
    }

    .page11LogoText {
      display: flex;
      flex-direction: column;
      font-size: 0.9rem;
      color: #666;
      line-height: 1.2;
    }

    .page12Wrapper {
      display: flex;
      flex-direction: column;
      height: 100vh;
      justify-content: space-between;
    }

    .page12Content {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      flex: 1;
      padding: 2rem;
    }

    .page12Title {
      font-size: 1.8rem;
      font-weight: normal;
      text-align: center;
      color: #000;
      margin-bottom: 3rem;
      max-width: 80%;
    }

    .page12Categories {
      display: flex;
      flex-direction: row;
      gap: 2rem;
      justify-content: center;
      align-items: flex-start;
      width: 100%;
      max-width: 1200px;
    }

    .page12Category {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      flex: 1;
      max-width: 200px;
    }

    .page12Category img {
      width: 150px;
      height: 150px;
      object-fit: cover;
      margin-bottom: 1rem;
    }

    .page12CategoryName {
      font-size: 1.1rem;
      font-weight: bold;
      color: #00B4D8;
      margin-bottom: 1rem;
    }

    .page12CategoryDesc {
      font-size: 0.9rem;
      color: #000;
      line-height: 1.3;
      margin-bottom: 1.5rem;
      min-height: 4rem;
    }

    .page12Percentage {
      background: #FFD700;
      color: #000;
      padding: 0.3rem 0.8rem;
      border-radius: 15px;
      font-size: 0.8rem;
      font-weight: normal;
    }

    .page12Footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 2rem;
      background: white;
    }

    .page12SchoolInfo {
      background: #FFD700;
      color: #000;
      padding: 0.5rem 1rem;
      font-size: 0.9rem;
      font-weight: normal;
    }

    .page12Branding {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .page12Logo {
      width: 60px;
      height: 40px;
      background: #00B4D8;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: 0.8rem;
    }

    .page12PoweredText {
      display: flex;
      flex-direction: column;
      font-size: 0.7rem;
      color: #000;
    }

    .page12PoweredText div:last-child {
      font-weight: bold;
    }

    /* Slide 14 Exact Layout */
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
      display: flex;
      flex-direction: column;
      height: 160px; /* Increased height for each recommendation */
    }

    .slide14-rec-title {
      font-size: 1.1rem;
      font-weight: bold;
      color: #000;
      margin-bottom: 0.8rem;
      flex-shrink: 0; /* Prevent title from shrinking */
    }

    .slide14-rec-content {
      background: #f1c40f;
      padding: 1rem;
      border-radius: 0;
      font-size: 0.85rem;
      line-height: 1.3;
      color: #000;
      font-weight: normal;
      flex: 1; /* Take remaining space */
      display: block; /* Changed from flex to block */
      overflow: hidden; /* Prevent text overflow */
      word-wrap: break-word; /* Allow long words to break */
      box-sizing: border-box; /* Include padding in height calculation */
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
`;
