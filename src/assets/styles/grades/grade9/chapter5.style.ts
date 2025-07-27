// ============================================================================
// CSS STYLES FOR CHAPTER 5 REPORT
// ============================================================================

export const chapterFiveStyles = `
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

    /* Page 4 CSS */
    .ch5-slide4-container {
      width: 100%;
      height: 100%;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-radius: 15px;
      overflow: hidden;
    }

    .ch5-slide4-left {
      flex: 1;
      height: 100%;
      position: relative;
    }

    .ch5-slide4-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 15px 0 0 15px;
    }

    .ch5-slide4-right {
      flex: 0.6;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 40px;
    }

    .ch5-slide4-title {
      font-size: 72px;
      font-weight: 900;
      color: #2c2c2c;
      text-align: center;
      line-height: 1.1;
      letter-spacing: -2px;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
    }

    .ch5-slide4-academic {
      display: block;
      margin-bottom: 10px;
    }

    .ch5-slide4-resume {
      display: block;
    }

    /* Page 5 CSS */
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
      color: #4A90E2;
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
      color: #8BC34A;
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

    /* Page 6 CSS */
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
      row-gap: 3rem;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
    }

    .page11TopText {
      text-align: left;
      margin-bottom: 2rem;
      width: 100%;
      max-width: 1200px;
      margin-bottom: 0;
    }

    .page11TopText .leep-title {
      font-size: 2.2rem;
      font-weight: normal;
      color: #90C348;
      margin-bottom: 0.8rem;
      display: block;
    }

    .page11TopText .question-text {
      font-size: 1.1rem;
      color: #333;
      font-weight: normal;
      line-height: 1.4;
      display: block;
    }

    .page11MiddleItems {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      max-width: 1200px;
    }

    .page11Texts {
      display: flex;
      flex-direction: column;
      row-gap: 2.5rem;
      width: 300px;
    }

    .page11Text {
      display: flex;
      flex-direction: column;
      row-gap: 0.3rem;
    }

    .page11BoldText {
      font-size: 1.1rem;
      color: #333;
      margin-bottom: 0.2rem;
    }

    .page11BoldText .percentage {
      background-color: #FFD700;
      padding: 0 0.2rem;
      font-weight: bold;
    }

    .page11Text .description {
      font-size: 0.9rem;
      line-height: 1.3;
      /* color: #90C348; */
      font-weight: normal;
    }

    #page11Image {
      width: 350px;
      height: 350px;
      border-radius: 50%;
      object-fit: cover;
      flex-shrink: 0;
    }

    .ninth-page-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      max-width: 1200px;
      position: absolute;
      bottom: 2rem;
    }

    .ninth-page-school-info {
      background: #FFD700;
      padding: 0.5rem 1rem;
      font-weight: bold;
      color: #333;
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

    /* Custom CSS for c5-slide7 */
    .c5-slide7 {
      flex-direction: column;

    }

    .c5-slide7-header {
      width: 100%;
      text-align: left;
      margin-bottom: 3rem;
    }

    .c5-slide7-title {
      font-size: 2.5rem;
      font-weight: bold;
      color: #17a2b8;
      margin: 0 0 1rem 0;
      text-transform: uppercase;
      letter-spacing: 2px;
    }

    .c5-slide7-question {
      font-size: 1.8rem;
      color: #333;
      margin: 0;
      font-weight: 500;
      line-height: 1.3;
    }

    .c5-slide7-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      gap: 2rem;
      flex: 1;
    }

    .c5-slide7-option {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      flex: 1;
      position: relative;
    }

    .c5-slide7-character {
      width: 180px;
      height: 220px;
      border-radius: 10px;
      margin-bottom: 1.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.9rem;
      color: #666;
      text-align: center;
    }

    .c5-slide7-label {
      font-size: 1.2rem;
      color: #333;
      margin-bottom: 1rem;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .c5-slide7-label.neutral {
      color: #ffc107;
      font-size: 1.2rem;
    }

    .c5-slide7-percentage {
      background: #ffd700;
      color: #333;
      padding: 0.8rem 1.5rem;
      border-radius: 25px;
      font-size: 1.2rem;
      font-weight: bold;
      box-shadow: 0 4px 15px rgba(255, 235, 59, 0.3);
      border: 2px solid #fff;
    }

    .ch2p6-page-wrapper {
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

    .ch2p6-page-wrapper {
      display: flex;
      flex-direction: column;
      height: 100%;
      padding: 2rem;
    }

    .ch2p6-header {
      text-align: center;
      font-size: 24px;
      font-weight: bold;
      margin-bottom: 6rem;
      color: #333;
      line-height: 1.3;
    }

    .ch2p6-content-flex {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      flex: 1;
      gap: 1rem;
      margin-bottom: 5rem;
    }

    .ch2p6-option-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 18%;
      text-align: center;
    }

    .ch2p6-option-item img {
      width: 180px;
      height: 180px;
      border-radius: 50%;
      object-fit: cover;
      margin-bottom: 1rem;
    }

    .ch2p6-option-label {
      font-weight: bold;
      font-size: 14px;
      margin-bottom: 0.5rem;
      color: #333;
    }

    .ch2p6-option-one .ch2p6-option-label {
      color: #e74c3c;
    }

    .ch2p6-option-two .ch2p6-option-label {
      color: #f39c12;
    }

    .ch2p6-option-three .ch2p6-option-label {
      color: #f1c40f;
    }

    .ch2p6-option-four .ch2p6-option-label {
      color: #3498db;
    }

    .ch2p6-option-five .ch2p6-option-label {
      color: #27ae60;
    }

    .ch2p6-percentage {
      font-weight: bold;
      font-size: 16px;
      color: #333;
      background: #ffd700;
      padding: 0.2rem 0.5rem;
      border-radius: 3px;
    }

    /* Page 10 CSS */
    .c5-s10-container {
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

    .c5-s10-left-section {
      flex: 1;
      width: 50%;
      height: 170mm;
      background-color: #f5e6d3;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #999;
      font-size: 24px;
      font-weight: bold;
    }

    .c5-s10-right-section {
      flex: 1;
      width: 50%;
      height: 175mm;
      background: white;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 0 60px;
      position: relative;
      box-sizing: border-box;
    }

    .c5-s10-right-title {
      color: #2c3e50;
      font-size: 4rem;
      font-weight: normal;
      margin: 0 0 10px 0;
      text-align: center;
      line-height: 1;
    }

    .c5-s10-right-subtitle {
      color: #2c3e50;
      font-size: 4rem;
      font-weight: normal;
      margin: 0;
      text-align: center;
      line-height: 1;
    }

    .c5-s10-logo-container {
      position: absolute;
      bottom: 40px;
      right: 60px;
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .c5-s10-logo-placeholder {
      width: 80px;
      height: 40px;
      background-color: #f0f0f0;

      display: flex;
      align-items: center;
      justify-content: center;
      color: #999;
      font-size: 10px;

    }

    .c5-s10-powered-text {
      color: #666;
      font-size: 12px;
      font-weight: bold;
      display: flex;
      flex-direction: column;
      line-height: 1.2;

    }

    .content-section {
      margin-bottom: 40px;
    }

    .section-title {
      font-size: 2.2rem;
      font-weight: bold;
      margin-bottom: 20px;
      color: #2c3e50;
    }

    .purpose-title {
      color: #3498db;
    }

    .goal-title {
      color: #27ae60;
    }

    .section-text {
      font-size: 1.1rem;
      line-height: 1.6;
      color: #2c3e50;
      text-align: justify;
    }

    .ch5-slide4-right-new {
      flex: 1;
      height: 100%;
      position: relative;
    }

    .ch5-slide4-left-new {
      flex: 0.6;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 40px;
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
`;
