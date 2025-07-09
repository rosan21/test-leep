// ============================================================================
// CSS STYLES FOR CHAPTER 4 REPORT
// ============================================================================

export const chapterFourStyles = `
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

            /* Fourth Page CSS*/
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

            .pageContent {
                display: flex;
                flex-direction: row;
                align-items: center;
                justify-content: space-between;
                width: 100%;
                height: 100%;
                gap: 2rem;
            }

            .textContent {
                flex: 1;
                display: flex;
                flex-direction: column;
                justify-content: flex-start;
                padding: 1rem;
                height: 100%;
            }

            .imageContent {
                flex: 1;
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100%;
            }

            .imageContent img {
                max-width: 100%;
                max-height: 100%;
                object-fit: contain;
            }

            /* Page 5 Styles */
            .page5 .pageTitle {
                font-size: 1.8rem;
                font-weight: bold;
                color: #2196F3;
                margin-bottom: 1.5rem;
                text-align: left;
            }

            .page5 .stageItem {
                margin-bottom: 1.2rem;
            }

            .page5 .stageNumber {
                font-size: 1.1rem;
                font-weight: bold;
                color: #2196F3;
                margin-bottom: 0.5rem;
            }

            .page5 .stageDescription {
                font-size: 0.95rem;
                line-height: 1.4;
                color: #333;
                margin-left: 0;
            }

            /* Page 6 Styles */
            .page6 .pageTitle {
                font-size: 1.6rem;
                font-weight: bold;
                color: #2196F3;
                margin-bottom: 1rem;
            }

            .page6 .introText {
                font-size: 1rem;
                line-height: 1.5;
                color: #333;
                margin-bottom: 1.5rem;
            }

            .page6 .benefitsList {
                list-style: none;
                padding: 0;
                margin: 0;
            }

            .page6 .benefitsList li {
                font-size: 0.95rem;
                line-height: 1.4;
                color: #333;
                margin-bottom: 0.8rem;
                padding-left: 1.5rem;
                position: relative;
            }

            .page6 .benefitsList li:before {
                content: counter(benefit-counter) ".";
                counter-increment: benefit-counter;
                position: absolute;
                left: 0;
                font-weight: bold;
                color: #2196F3;
            }

            .page6 .benefitsList {
                counter-reset: benefit-counter;
            }

            .page6 .conclusionText {
                font-size: 1rem;
                line-height: 1.5;
                color: #333;
                margin-top: 1.5rem;
                font-weight: 500;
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

            .eleventhPageContainer {
                display: flex;
                flex-direction: row;
                align-items: stretch;
                justify-content: flex-start;
                width: 100%;
                height: 100%;
                position: relative;
                border-radius: 8px;
                overflow: hidden;
                background: white;
            }

            .eleventhPageImageSection {
                flex: 0 0 66.67%;
                height: 100%;
                position: relative;
                z-index: 1;
            }

            .eleventhPageImage {
                width: 100%;
                height: 100%;
                object-fit: cover;
                border-radius: 8px 0 0 8px;
            }

            .eleventhPageTextSection {
                flex: 0 0 33.33%;
                height: 100%;
                display: flex;
                flex-direction: column;
                justify-content: center;
                padding: 2rem;
                position: relative;
                z-index: 3;
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(2px);
            }

            .eleventhPageTitle {
                font-size: 1.8rem;
                font-weight: bold;
                color: #2E86AB;
                margin-bottom: 1.5rem;
                line-height: 1.2;
                text-align: left;
            }

            .eleventhPageContent {
                font-size: 0.9rem;
                line-height: 1.6;
                color: #333;
                text-align: justify;
                margin: 0;
            }

            .eleventhPageContent strong {
                color: #2E86AB;
                font-weight: bold;
            }


            .ch3p12-page {
                width: 297mm;
                height: 180mm;
                display: flex;
                flex-direction: column;
                page-break-after: always;
                padding: 2rem;
                box-sizing: border-box;
                position: relative;
                background: white;
            }

            .ch3p12-header {
                text-align: center;
                margin-bottom: 3rem;
            }

            .ch3p12-title {
                font-size: 2.5rem;
                font-weight: normal;
                color: #333;
                margin-bottom: 1.5rem;
                line-height: 1.2;
            }

            .ch3p12-subtitle {
                font-size: 1.5rem;
                color: #333;
                font-weight: normal;
            }

            .ch3p12-overall {
                color: #00BCD4;
                font-weight: bold;
            }

            .ch3p12-content {
                flex: 1;
                display: flex;
                justify-content: center;
                align-items: center;
            }

            .ch3p12-grit-scale {
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                width: 100%;
                gap: 1rem;
            }

            .ch3p12-grit-item {
                display: flex;
                flex-direction: column;
                align-items: center;
                text-align: center;
                width: 20%;
            }

            .ch3p12-grit-image {
                width: 100%;
                height: 200px;
                object-fit: cover;
                margin-bottom: 1rem;
            }

            .ch3p12-grit-label {
                font-size: 1.2rem;
                font-weight: bold;
                color: #333;
                margin-bottom: 1rem;
                line-height: 1.2;
                min-height: 3rem;
                display: flex;
                flex-direction: column;
                justify-content: center;
            }

            .ch3p12-scale-number {
                font-size: 3rem;
                font-weight: bold;
                margin-bottom: 0.5rem;
            }

            .ch3p12-scale-1 {
                color: #FF6B6B;
            }

            .ch3p12-scale-2 {
                color: #4ECDC4;
            }

            .ch3p12-scale-3 {
                color: #45B7D1;
            }

            .ch3p12-scale-4 {
                color: #96CEB4;
            }

            .ch3p12-scale-5 {
                color: #FFEAA7;
            }

            .ch3p12-percentage {
                font-size: 1.1rem;
                font-weight: bold;
                color: #333;
            }

            .ch3p12-footer {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-top: 2rem;
            }

            .ch3p12-school-info {
                display: flex;
                align-items: center;
                gap: 1rem;
            }

            .ch3p12-school-name {
                font-size: 1rem;
                color: #666;
            }

            .ch3p12-grade-badge {
                background: #FFEAA7;
                color: #333;
                padding: 0.3rem 0.8rem;
                border-radius: 15px;
                font-size: 0.9rem;
                font-weight: bold;
            }

            .ch3p12-powered-by {
                display: flex;
                align-items: center;
                gap: 1rem;
            }

            .ch3p12-logo {
                width: 60px;
                height: auto;
            }

            .ch3p12-brand-text {
                display: flex;
                flex-direction: column;
                font-size: 0.8rem;
                color: #333;
                line-height: 1.2;
            }

            .ch3p12-brand-text div:first-child {
                font-weight: normal;
            }

            .ch3p12-brand-text div:last-child {
                font-weight: bold;
            }

            .page16-content {
                width: 100%;
                height: 100%;
                display: flex;
            }

            .text-section {
                width: 50%;
                height: 100%;
                background: white;
                padding: 40px;
                display: flex;
                align-items: center;
                box-sizing: border-box;
            }

            .image-section {
                width: 50%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                background: white;
            }

            .main-text {
                font-size: 18px;
                line-height: 1.6;
                color: #333;
                text-align: left;
                margin: 0;
            }

            .main-image {
                max-width: 100%;
                max-height: 100%;
                object-fit: contain;
            }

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
                height: 160px;
                /* Increased height for each recommendation */
            }

            .slide14-rec-title {
                font-size: 1.1rem;
                font-weight: bold;
                color: #000;
                margin-bottom: 0.8rem;
                flex-shrink: 0;
                /* Prevent title from shrinking */
            }

            .slide14-rec-content {
                background: #f1c40f;
                padding: 1rem;
                border-radius: 0;
                font-size: 0.85rem;
                line-height: 1.3;
                color: #000;
                font-weight: normal;
                flex: 1;
                /* Take remaining space */
                display: block;
                /* Changed from flex to block */
                overflow: hidden;
                /* Prevent text overflow */
                word-wrap: break-word;
                /* Allow long words to break */
                box-sizing: border-box;
                /* Include padding in height calculation */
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

            /* Chapter 4 Page 8 Specific Styles */
            .ch4-p8-container {
                width: 100%;
                height: 100%;
                display: flex;
                gap: 2rem;
                align-items: stretch;
            }

            .ch4-p8-left-section {
                flex: 1;
                display: flex;
                flex-direction: column;
                padding: 1rem;
            }

            .ch4-p8-title {
                font-size: 2.2rem;
                font-weight: normal;
                color: #4A90E2;
                margin-bottom: 1rem;
                line-height: 1.2;
            }

            .ch4-p8-description {
                font-size: 1rem;
                color: #333;
                line-height: 1.5;
                margin-bottom: 1rem;
                text-align: justify;
            }

            .ch4-p8-survey-table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 1rem;
            }

            .ch4-p8-survey-table td {
                border: 2px solid #333;
                padding: 0.8rem;
                vertical-align: middle;
            }

            .ch4-p8-survey-table .ch4-p8-option-cell {
                background: white;
                font-size: 0.95rem;
                color: #333;
                width: 60%;
            }

            .ch4-p8-survey-table .ch4-p8-response-cell {
                background: #FFE135;
                text-align: center;
                font-weight: bold;
                font-size: 0.9rem;
                color: #333;
                width: 40%;
            }

            .ch4-p8-right-section {
                flex: 1;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 1rem;
            }

            .ch4-p8-classroom-image {
                width: 100%;
                height: 100%;
                object-fit: cover;
                border-radius: 8px;
            }
`;
