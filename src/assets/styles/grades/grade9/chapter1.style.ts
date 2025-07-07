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
        font-family: Avenir, sans-serif;
        color: #333;
        line-height: 1.5;
    }

    .page {
        width: 297mm;
        height: 180mm;
        display: flex;
        justify-content: center;
        align-items: center;
        page-break-after: always;
        padding: 1rem;
        box-sizing: border-box;
        position: relative;
        background-color: #fff;
    }

    h1, h2, h3 {
        margin: 0.5rem 0;
        color: #2c3e50;
    }

    h1 {
        font-size: 1.8rem;
    }

    h2 {
        font-size: 1.4rem;
    }

    h3 {
        font-size: 1.2rem;
    }

    /* Common components */
    .pageWrapper {
        width: 100%;
        height: 100%;
    }

    .mainFooter {
        padding-top: 1rem;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        font-size: 0.8rem;
    }

    .photoText {
        display: flex;
        align-items: center;
    }

    .photoText > div {
        display: flex;
        flex-direction: column;
        font-size: 0.7rem;
        margin-left: 0.5rem;
    }

    /* First Page */
    .page_div {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 530px;
    }

    .data_div {
        width: 50%;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        text-align: center;
    }

    /* Second Page */
    .secondPageFlex {
        display: flex;
        flex-direction: row;
        width: 100%;
    }

    .secondPageData {
        padding-left: 1rem;
        font-size: 0.7rem;
    }

    .dataItems {
        display: flex;
        align-items: center;
        justify-content: space-evenly;
        margin: 1rem 0;
    }

    #textSection {
        padding-left: 10rem;
        margin: 0.5rem 0;
    }

    /* Third Page */
    .thirdPageFlex {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        width: 100%;
    }

    .page3Items {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-around;
        width: 100%;
    }

    .workshops {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        width: 33.33%;
        height: 61vh;
        padding-top: 3rem;
    }

    .workshopTitle {
        display: flex;
        align-items: center;
        width: 100%;
        margin-bottom: 0.5rem;
    }

    .workshopTitle img {
        margin-right: 0.5rem;
    }

    /* Fourth Page */
    .fourthPageFlex {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        row-gap: 2rem;
        width: 100%;
    }

    .fourthPageHeader {
        text-align: center;
    }

    .centralFlex {
        display: flex;
        justify-content: space-around;
        width: 100%;
    }

    .centralItem {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        width: 30%;
    }

    /* Fifth Page */
    .fifthPageFlex {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        row-gap: 1rem;
    }

    .studentReview {
        display: flex;
        justify-content: space-around;
        width: 100%;
        margin-top: 1rem;
    }

    .eachReview {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        font-size: 0.8rem;
    }

    /* Sixth Page */
    .sixthPageFlex {
        display: flex;
        width: 100%;
    }

    .sixthText {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        row-gap: 2rem;
        padding: 1rem;
    }

    .textFlex {
        display: flex;
        justify-content: space-around;
        width: 100%;
    }

    .mainSixthText {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        width: 40%;
    }

    /* Seventh Page */
    .seventhPageFlex {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        row-gap: 2rem;
        width: 100%;
    }

    .seventhMiddleImage {
        display: flex;
        justify-content: space-around;
        width: 100%;
        flex-wrap: wrap;
    }

    .seventhImageAndText {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        width: 18%;
        margin: 0.5rem;
    }

    #seventhPercentage {
        font-weight: bold;
        margin-top: 0.5rem;
    }

    /* Tenth Page */
    .tenthPageFlex {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        row-gap: 2rem;
        width: 100%;
    }

    .tenthMiddleItems {
        display: flex;
        justify-content: space-around;
        align-items: center;
        width: 100%;
    }

    .tenthTexts {
        display: flex;
        flex-direction: column;
        row-gap: 1rem;
        width: 30%;
    }

    .tenthText {
        display: flex;
        flex-direction: column;
        row-gap: 0.5rem;
    }

    #tenthBoldText {
        font-weight: bold;
    }

    #tenthImage {
        width: 300px;
        height: 300px;
        border-radius: 50%;
        object-fit: cover;
    }

    .topText {
        font-size: 1.5rem;
        text-align: center;
        font-weight: bold;
    }

    /* Student List Page */
    .thirteenthPageDiv {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
    }

    .thirteenthPageDiv ol {
        margin: 0;
        padding-left: 1.5rem;
        column-count: 1;
    }

    .thirteenthPageDiv li {
        margin-bottom: 0.3rem;
        break-inside: avoid;
    }

    /* Responsive adjustments */
    @media print {
        body {
            zoom: 0.9;
        }
    }
`;
