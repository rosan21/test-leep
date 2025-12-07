// ============================================================================
// CSS STYLES FOR CHAPTER 1 REPORT
// ============================================================================

export const chapterOneStyles = `
 * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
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

        /* Second Page CSS*/
        .experience-container {
            width: 1123px;
            height: 749px;
            position: relative;
            background: white;
            margin: 0 auto;
            box-sizing: border-box;
            overflow: hidden;
            page-break-after: always;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 32px;
            align-items: center;
            padding: 0 48px;
        }

        .experience-curved-element {
            position: absolute;
            right: 0;
            height: 55%;
            width: 20px;
            background: #079ADD;
            border-radius: 100px 0 0 100px;
            z-index: 1;
        }

        .experience-image-holder {
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            z-index: 2;
        }

        .experience-image-placeholder {
            width: 100%;
            max-width: 540px;
            height: 540px;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
        }

        .experience-image-placeholder img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .experience-content {
            padding-right: 96px;
            display: flex;
            flex-direction: column;
            gap: 24px;
            position: relative;
            z-index: 2;
        }

        .experience-title {
            font-size: 44px;
            font-weight: 700;
            line-height: 1.1;
        }

        .experience-title-yellow {
            color: #FFD700;
        }

        .experience-title-yellow-grade {
            color: #FFD700;
            letter-spacing: 2px;
            text-align: center;
            width: 171%;
        }

        .experience-title-green {
            color: #6AB740;
        }

        .experience-grades-list {
            display: flex;
            flex-direction: column;
            gap: 20px;
        }

        .experience-grade-item {
            display: flex;
            gap: 16px;
        }

        .experience-grade-badge {
            flex-shrink: 0;
            width: 56px;
            height: 56px;
            border-radius: 50%;
            background: #FFD700;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .experience-grade-number {
            font-size: 24px;
            font-weight: 900;
            color: #333;
        }

        .experience-grade-number sup {
            font-size: 12px;
        }

        .experience-grade-content {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 4px;
        }

        .experience-grade-title {
            font-size: 18px;
            font-weight: 700;
            color: #079ADD;
        }

        .experience-grade-description {
            font-size: 14px;
            color: #737373;
            line-height: 1.6;
        }

        /* Third Page CSS*/
         .data-report-container {
            width: 1123px;
            height: 749px;
            position: relative;
            background: white;
            margin: 0 auto;
            box-sizing: border-box;
            overflow: hidden;
            page-break-after: always;
            display: grid;
            grid-template-columns: 1fr;
            grid-template-rows: 1fr auto;
        }

        .data-report-left-sidebar {
            position: absolute;
            left: 0;
            top: 13%;
            transform: translateY(-50%);
            height: 14%;
            width: 18px;
            background: #079ADD;
            border-radius: 0 100px 100px 0;
            z-index: 10;
        }

        .data-report-right-sidebar {
            position: absolute;
            right: -1px;
            top: 44%;
            transform: translateY(-50%);
            height: 42%;
            width: 18px;
            background: #079ADD;
            border-radius: 100px 0 0 100px;
            z-index: 10;
        }

        .data-report-main-content {
            grid-column: 1;
            grid-row: 1;
            padding: 40px 60px 30px 60px;
            display: grid;
            grid-template-rows: auto 1fr;
            gap: 40px;
        }

        .data-report-header {
            text-align: center;
        }

        .data-report-header h1 {
            color: #6AB740;
            font-size: 44px;
            font-weight: 800;
            margin-bottom: 8px;
            letter-spacing: 2px;
        }

        .data-report-header p {
            color: #616161;
            font-size: 24px;
            font-weight: 400;
            text-transform: uppercase;
        }

        .data-report-content-area {
            display: grid;
            grid-template-columns: 320px 1fr;
            gap: 50px;
        }

        .data-report-left-section {
            display: grid;
            place-items: center;
        }

        .data-report-image-placeholder {
            width: 320px;
            height: 500px;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            object-fit: contain;
        }

        .data-report-right-section {
            display: grid;
            grid-template-columns: 1fr 1fr;
            grid-template-rows: 1fr 1fr;
            gap: 25px 20px;
        }

        .data-report-workshop-card {
            display: grid;
            grid-template-rows: auto 1fr;
            gap: 15px;
        }

        .data-report-workshop-header {
            display: grid;
            grid-template-columns: auto 1fr;
            align-items: center;
            gap: 12px;
        }

        .data-report-workshop-icon {
            width: 50px;
            height: 45px;
            clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
            position: relative;
        }

        .data-report-workshop-icon.blue {
            background: #3BA4CD;
        }

        .data-report-workshop-icon.red {
            background: #F24236;
        }

        .data-report-workshop-icon.yellow {
            background: #FFD700;
        }

        .data-report-workshop-icon.green {
            background: #6AB740;
        }

        .data-report-workshop-title {
            color: #616161;
            font-size: 20px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        .data-report-workshop-content {
            display: grid;
            grid-template-rows: auto auto;
            gap: 10px;
        }

        .data-report-workshop-box {
            background: #D4EFF5;
            padding: 12px 15px;
            border-radius: 5px;
            color: #555;
            font-size: 14px;
            line-height: 1.5;
        }

        .eighth-page-footer {
            grid-column: 1;
            grid-row: 2;
            display: flex;
            justify-content: space-between;
            align-items: center;
            width: 100%;
            padding: 0;
            height: 50px;
        }

        .eighth-page-school-info {
            font-weight: 700;
            color: #000;
            font-size: 15px;
            background-color: #FFD700;
            padding: 15px 30px;
            height: 100%;
            display: flex;
            align-items: center;
        }

        .eighth-page-powered-by {
            display: flex;
            align-items: center;
            gap: 12px;
            padding-right: 30px;
        }

        .eighth-page-powered-by img {
            height: 35px;
        }

        .eighth-page-powered-by-text {
            display: flex;
            flex-direction: column;
            font-size: 11px;
            color: #666;
            line-height: 1.3;
        }

        .eighth-page-powered-by-text .eighth-page-main-text {
            font-weight: 700;
            color: #333;
        }

        /* Fourth Page CSS*/
        .page {
      width: 1123px;
      height: 749px;
      position: relative;
      background: white;
      margin: 0 auto;
      box-sizing: border-box;
      overflow: hidden;
      page-break-after: always;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 0;
    }
    .fourthPageFlex {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      height: 100%;
      width: 100%;
      position: relative;
      padding: 2.5rem 2rem;
    }

    .fourthPageHeader {
      text-align: center;
      margin-bottom: 2.5rem;
      width: 100%;
      position: relative;
      z-index: 1;
    }

    .fourthPageHeader h1 {
      font-size: 44px;
      font-weight: 800;
      color: #6AB740;
      margin: 0 0 1rem 0;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }

    .fourthPageHeader .subtitle {
      font-size: 24px;
      color: #666;
      max-width: 900px;
      margin: 0 auto;
      line-height: 1.6;
      font-weight: 400;
    }

    .subtitle .scale-text {
      color: #079ADD;
      font-weight: 600;
    }

    .centralFlex {
      display: flex;
      flex-direction: row;
      width: 100%;
      justify-content: space-around;
      align-items: flex-start;
      gap: 2rem;
      flex: 1;
      margin-bottom: 1rem;
      position: relative;
      z-index: 1;
      max-width: 1200px;
      margin-left: auto;
      margin-right: auto;
    }

    .centralItem {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      width: 30%;
      height: 100%;
      position: relative;
    }

    .image-container {
      width: 220px;
      height: 220px;
      border-radius: 50%;
      overflow: hidden;
      margin-bottom: 1rem;
      position: relative;
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    }

    .centralItem img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .centralItem .label-box {
      background: #6AB740;
      color: white;
      padding: 0.6rem 1.5rem;
      font-size: 0.95rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 0.8rem;
      border-radius: 0;
      position: relative;
      clip-path: polygon(0 0, 100% 0, 95% 100%, 5% 100%);
    }

    .centralItem .label-box::after {
      content: '';
      position: absolute;
      bottom: -8px;
      left: 50%;
      transform: translateX(-50%);
      width: 0;
      height: 0;
      border-left: 8px solid transparent;
      border-right: 8px solid transparent;
      border-top: 8px solid #6ab541;
    }

    .centralItem .description {
      font-size: 1rem;
      color: #333;
      line-height: 1.5;
      margin-bottom: 1.2rem;
      max-width: 280px;
      font-weight: 400;
    }

    .centralItem .score {
      font-size: 2.2rem;
      font-weight: 800;
      color: white;
      background: #079ADD;
      width: 80px;
      height: 80px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto;
      box-shadow: 0 4px 12px rgba(0,169,224,0.3);
    }

    .percentage-text {
      font-size: 1rem;
      color: #333;
      line-height: 1.5;
      max-width: 280px;
      font-weight: 400;
    }

    .percentage-highlight {
      font-weight: 800;
      font-size: 1.1rem;
      color: #333;
    }

    .mainFooter {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      margin-top: auto;
      padding-top: 1rem;
      position: relative;
      z-index: 1;
    }

    .name {
      background: #fdb913;
      padding: 0.7rem 1.5rem;
      font-weight: 700;
      font-size: 1rem;
      color: #000;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .photoText {
      display: flex;
      align-items: center;
      gap: 0.8rem;
    }

    .photoText img {
      width: 45px;
      height: auto;
    }

    .photoText .powered-by {
      display: flex;
      flex-direction: column;
      font-size: 0.75rem;
      color: #666;
      line-height: 1.3;
      font-weight: 600;
      text-transform: uppercase;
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
      justify-content: flex-start !important;
      height: 100%;
      padding: 60px 80px 80px 80px;
    }

    .page-title {
      font-size: 31px;
      font-weight: 700;
      color: #7CB342;
      text-align: left;
      margin-bottom: 2rem;
      width: 100%;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      white-space: nowrap;
    }

    .page-subtitle {
      font-size: 24px;
      color: #333;
      text-align: left;
      width: 100%;
      line-height: 1;
      margin-bottom: 3rem;
    }

    .gauge-container {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      height: 300px;
      margin-bottom: 3rem;
    }

    .meter-image {
      height: auto;
      object-fit: contain;
    }

    .studentReview {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 1rem;
      width: 100%;
      max-width: 900px;
      margin-bottom: 2rem;
    }

    .eachReview {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }

    .eachReview> :first-child {
      font-size: 1.2rem;
      font-weight: 700;
      color: white;
      padding: 0.6rem;
      border-radius: 6px;
      margin-bottom: 0.8rem;
      width: 70px;
      height: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
    }

    .eachReview> :nth-child(2) {
      font-size: 16px;
      font-weight: 700;
      color: #333;
      text-align: center;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      line-height: 1.4;
    }

    .eachReview:nth-child(1) > :first-child {
      background: #E53935;
    }

    .eachReview:nth-child(2) > :first-child {
      background: #FF9800;
    }

    .eachReview:nth-child(3) > :first-child {
      background: #FDD835;
      color: #333;
    }

    .eachReview:nth-child(4) > :first-child {
      background: #9CCC65;
    }

    .eachReview:nth-child(5) > :first-child {
      background: #43A047;
    }

    .school-info {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background: #FDD835;
      color: #333;
      padding: 1rem 2rem;
      font-size: 0.95rem;
      font-weight: 700;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .school-info .left-info {
      text-transform: uppercase;
    }

    .school-info .right-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .logo {
      height: 30px;
    }

    /* Sixth Page CSS */
    .image-container-six {
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
    width: 902px;
            height: 602px;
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
      width: 90%;
      height: 100%;
      
      object-position: top;
    }

     /* Seventh Page CSS */
    .seventh-page {
      width: 1123px;
      height: 749px;
      display: flex;
      flex-direction: column;
      padding: 0;
      box-sizing: border-box;
      position: relative;
      background: white;
      overflow: hidden;
    }

    .seventh-page-container {
      display: flex;
      flex-direction: row;
      flex: 1;
      height: calc(100% - 50px);
    }

    /* Left side with the existing image */
    .seventh-page-left {
      width: 48%;
      height: 100%;
      position: relative;
      display: flex;
      align-items: stretch;
      justify-content: center;
      overflow: hidden;
    }

    .seventh-page-left img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      object-position: center;
    }

    /* Right section with content */
    .seventh-page-right {
      width: 52%;
      height: 100%;
      background: white;
      display: flex;
      flex-direction: column;
      padding: 100px 40px 30px 40px;
      box-sizing: border-box;
      justify-content: center;
    }

    .seventh-page-intro {
      font-size: 24px;
      line-height: 1.5;
      margin-bottom: 30px;
      color: #666;
      font-weight: 400;
    }

    .seventh-page-grid {
      flex: 1;
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-template-rows: 1fr 1fr;
      gap: 15px;

      margin-bottom: 20px;
    }

    .seventh-page-card {
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      height: 75%;
    }

    .seventh-page-header {
      padding: 12px;
      color: white;
      font-weight: 700;
      font-size: 14px;
      text-align: center;
      letter-spacing: 0.5px;
    }

    .seventh-cheer-header {
      background: #4ab5d1;
      font-size: 18px;
    }

    .seventh-fear-header {
      background: #8dc63f;
      font-size: 18px;
    }

    .seventh-page-content {
      flex: 1;
      padding: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f8f9fa;
      font-size: 16px;
      color: #666;
      text-align: center;
      line-height: 1.4;
    }

     /* eight Page CSS */
    .eighth-page {
      page-break-after: always;
      width: 1123px;
      height: 749px;
      background: white;
      position: relative;
      display: flex;
      flex-direction: column;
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
      font-size: 24px;
      font-weight: 400;
      text-align: center;
      margin-bottom: 3rem;
      color: #333;
      line-height: 1.6;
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
      font-size: 16px;
      font-weight: 600;
      color: white;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      max-width: 280px;
      line-height: 1.4;
      background: #6cb82f;
      padding: 0.8rem 1.5rem;
    }

    .eighth-page-percentage {
      font-size: 24px;
      font-weight: bold;
      color: white;
      background: #0090d9;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    /* ninth Page CSS */
    .ninth-page {
      page-break-after: always;
      width: 1123px;
      height: 749px;
      background: white;
      position: relative;
      display: flex;
      flex-direction: column;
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
      font-size: 24px;
      font-weight: 400;
      text-align: center;
      margin-bottom: 3rem;
      color: #333;
      line-height: 1.6;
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
    }

    .ninth-page-circular-image {
      width: 300px;
      height: 300px;
      border-radius: 50%;
      overflow: hidden;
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
      font-size: 16px;
      font-weight: 600;
      color: white;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      max-width: 280px;
      line-height: 1.4;
      background: #6AB740;
      padding: 0.8rem 1.5rem;
    }

    .ninth-page-percentage {
      font-size: 24px;
      font-weight: bold;
      color: white;
      background: #0090d9;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    
      .tenth-page {
      width: 1123px;
      height: 749px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      position: relative;
      overflow: hidden;
      page-break-after: always;
      background: white;
      margin: 0 auto;
      box-sizing: border-box;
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
      background: rgba(0, 0, 0, 0.5);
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
      font-size: 52px;
      font-weight: 800;
      color: #FFBD25;
      text-transform: uppercase;
      line-height: 1.2;
      margin-bottom: 1rem;
      text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.7);
      letter-spacing: 3px;
    }

    .tenth-page-subtitle {
      font-size: 32px;
      color: white;
      font-weight: 400;
      line-height: 1.6;
      text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.7);
      max-width: 800px;
    }

    .tenth-page-highlight {
      font-size: 28px;
      color: #FFBD25;
      position: relative;
      top: 0;
      font-weight: 800;
    }

    .page11 {
      page-break-after: always;
      width: 1123px;
      height: 749px;
      background: white;
      position: relative;
      display: flex;
      flex-direction: column;
    }

    .page11Flex {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex-grow: 1;
      justify-content: center;
      width: 100%;
      padding: 3rem 2rem;
    }

    .page11TopText {
      font-size: 40px;
      font-weight: 700;
      text-align: center;
      color: #6AB740;
      line-height: 1.3;
      text-transform: uppercase;
      margin-bottom: 3rem;
      letter-spacing: 0.5px;
    }

    .page11MiddleItems {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      gap: 3rem;
      align-items: center;
      width: 100%;
      max-width: 1100px;
    }

    .page11Texts {
      display: flex;
      flex-direction: column;
      gap: 2.5rem;
      width: 100%;
    }

    .page11Text {
      display: flex;
      flex-direction: row;
      gap: 1rem;
      align-items: flex-start;
      width: 100%;
    }

    .page11Text .numberBox {
      min-width: 34px;
      height: 34px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 700;
      font-size: 24px;
      border-radius: 4px;
      flex-shrink: 0;
    }

    .page11Text .textContent {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .page11BoldText {
      font-weight: 700;
      font-size: 20px;
      color: #333;
      text-transform: uppercase;
      line-height: 1.4;
    }

    .page11Text .description {
      font-size: 16px;
      line-height: 1.5;
      color: #666;
      text-align: left;
    }

    #page11Image {
      width: 350px;
      height: 350px;
      border-radius: 50%;
      object-fit: cover;
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }

    .page12Wrapper {
      page-break-after: always;
      width: 1123px;
      height: 749px;
      background: white;
      position: relative;
      display: flex;
      flex-direction: column;
      margin: 0 auto;
      box-sizing: border-box;
      overflow: hidden;
    }

    .page12Content {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex-grow: 1;
      justify-content: center;
      width: 100%;
      padding: 3rem 3rem 1rem 3rem;
    }

    .page12Title {
      font-size: 32px;
      font-weight: 700;
      text-align: center;
      color: #6AB740;
      margin-bottom: 2.5rem;
      max-width: 90%;
      text-transform: uppercase;
      line-height: 1.3;
    }

    .page12Categories {
      display: flex;
      flex-direction: row;
      gap: 1.2rem;
      justify-content: center;
      align-items: flex-start;
      width: 100%;
      max-width: 1050px;
    }

    .page12Category {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      flex: 1;
      max-width: 185px;
    }

    .page12Category img {
      width: 160px;
      height: 160px;
      object-fit: cover;
      margin-bottom: 0.8rem;
      border-radius: 4px;
    }

    .page12CategoryName {
      font-size: 18px;
      font-weight: 700;
      color: #00B4D8;
      margin-bottom: 0.7rem;
      background: #00B4D8;
      color: white;
      padding: 0.4rem 1.2rem;
      border-radius: 4px;
      width: 100%;
    }

    .page12CategoryDesc {
      font-size: 14px;
      color: #333;
      line-height: 1.4;
      margin-bottom: 1rem;
      min-height: 3.5rem;
      padding: 0 0.3rem;
    }

    .page12Percentage {
      background: #FFD700;
      color: #000;
      padding: 0.4rem 1rem;
      border-radius: 20px;
      font-size: 13px;
      font-weight: 700;
    }

     /* Slide 14 Exact Layout */
    .slide14-container {
      width: 1123px;
      height: 749px;
      display: flex;
      flex-direction: column;
      position: relative;
      padding: 40px 50px 30px 50px;
      box-sizing: border-box;
    }

    

    .slide14-header {
      text-align: center;
      margin-bottom: 20px;
      margin-top: 50px;
    }

    .slide14-main-title {
      font-size: 40px;
      font-weight: 800;
      color: #5CB85C;
      letter-spacing: 1px;
      margin-bottom: 0;
    }

    .slide14-content {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      flex: 1;
      gap: 30px;
    }

    .slide14-recommendations-grid {
      display: flex;
      flex-direction: column;
      gap: 15px;
      width: 100%;
      max-width: 580px;
    }

    .slide14-row {
      display: flex;
      gap: 15px;
      justify-content: space-between;
    }

    .slide14-recommendation {
      flex: 1;
      text-align: left;
      display: flex;
      flex-direction: column;
    }

    .slide14-rec-title {
      background: #1E9DD6;
      color: white;
      font-size: 15px;
      font-weight: 700;
      padding: 10px 18px;
      margin-bottom: 0;
      position: relative;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    

    .slide14-rec-content {
      background: #E8E8E8;
      padding: 20px 18px;
      font-size: 15px;
      line-height: 1.6;
      color: #333;
      font-weight: 400;
      min-height: 140px;
      flex: 1;
    }

    .slide14-image-container {
      width: 400px;
      height: 400px;
      display: flex;
      justify-content: center;
      align-items: center;
      flex-shrink: 0;
    }

    .slide14-circle-image {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      object-fit: cover;
    }

    .slide14-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 20px;
      margin-top: auto;
    }

    .slide14-school-name {
      background: #FFD700;
      color: #000;
      padding: 8px 18px;
      font-weight: 700;
      font-size: 14px;
    }

    .slide14-powered-by {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .slide14-powered-by img {
      height: 40px;
      width: auto;
    }

    .slide14-powered-text {
      display: flex;
      flex-direction: column;
      font-size: 14px;
      line-height: 1.2;
    }

    .slide14-powered-text div:first-child {
      font-size: 12px;
      color: #666;
      font-weight: 400;
    }

    .slide14-powered-text div:last-child {
      font-weight: 700;
      color: #000;
      font-size: 16px;
    }
`;
