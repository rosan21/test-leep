// ============================================================================
// CSS STYLES FOR CHAPTER 2 REPORT
// ============================================================================

export const chapterTwoStyles = `
    /* 
    @page {
    size: A4 landscape;
    margin: 20mm;
    }
    */
    body {
        height: 80vh !important;
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        /* No width or height set on body */
    }

    .page {
        width: 297mm;
        height: 170mm;
        display: flex;
        justify-content: center;
        align-items: center;
        page-break-after: always;
        /* Ensure each "slide" starts on a new page in PDF */
        padding: 1rem;
    }

    .page:last-child {
        page-break-after: auto;
        /* No break after the last page */
    }

    /* First Page CSS*/

    .pageWrapper {
        display: flex;
        align-items: center;
        justify-content: center;
        page-break-after: always;
        /* Ensure each "slide" starts on a new page in PDF */
    }

    .footer {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
    }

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
    }

    .data_div_top {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }

    .data_div_bottom {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }


    /* First Page CSS ends here*/

    /* Second Page CSS*/
    .secondPageFlex {
        display: flex;
        flex-direction: row;
        width: 100%;
    }

    .secondPageData {
        padding-left: 1rem;
    }

    .dataItems {
        display: flex;
        align-items: center;
        flex-direction: row;
        justify-content: space-around;
    }

    #textSection {
        padding-left: 10rem;
    }

    .footer {
        padding-top: 1rem;
        display: flex;
        flex-direction: row;
        /* background-color: red; */
        align-items: center;
        width: 100%;
        justify-content: flex-end !important;
    }

    .footerText {
        display: flex;
        flex-direction: column;
        width: 100%;
        align-items: flex-end;
    }

    #footerImage {
        padding-left: 17rem !important;
    }

    /* Second Page CSS Ends Here*/


    /* Third Page CSS*/
    .thirdPageFlex {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        width: 100%;
        /* background-color: green; */
    }

    .page3Items {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-around;

    }

    .workshops {
        display: flex;
        flex-direction: column;
        align-items: center;
        /* background-color: red; */
        justify-content: space-between;
        width: 33.33%;
        height: 61vh;
        padding-top: 3rem;
    }

    .titleWorkshop {
        width: 100%;
    }

    .unitWorkshop {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 100%;
        /* background-color: green; */
    }

    .workDescription {
        width: 100%;
        text-align: left;
    }

    .workshopTitle {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;
        width: 100%;
        /* background-color: bisque; */
    }

    .mainFooter {
        width: 100%;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
    }

    /* Third Page CSS Ends Here*/


    /*Fourth Page CSS */

    .fourthPageFlex {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        height: 100%;
    }

    .fourthPageFlex div {
        width: 50%;
        display: flex;
        justify-content: center;
    }

    .fourthPageFlex div p {
        font-size: 2.5rem;
    }


    .fifthPageFlex {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        height: 100%;
    }



    .fifthPageFlex div {
        width: 50%;
        height: 100% !important;
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;
        align-items: center;
    }

    .fifthPageFlex div p {
        font-size: 1.5rem;
        padding: 1rem;
    }

    .sixthPageFlex {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        row-gap: 5rem;
        width: 100%;
    }



    .sixthPageHeader {
        display: flex;
        flex-direction: column;
        align-items: center !important;
        justify-content: center !important;
    }

    .centralFlex {
        display: flex;
        flex-direction: row;
        width: 100%;
        column-gap: 1rem;
    }

    .centralItem {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        /* background-color: red; */
        row-gap: 0.5rem;
        width: 33.33%;
    }


    /*Fourth Page CSS ends here*/

    /*Fifth Page CSS Starts Here */
    .studentReview {
        display: flex;
        flex-direction: row;
        column-gap: 4rem;
    }

    .eachReview {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .eachReview> :first-child {
        font-size: 0.8rem;
        font-weight: bold;
        height: 1rem;
    }

    /*Fifth Page CSS ends here*/


    /*Sixth Page CSS Stars Here*/


    .textFlex {
        display: flex;
        flex-direction: row;
        column-gap: 10rem;
        font-weight: bold;
    }

    .mainSixthText {
        display: flex;
        flex-direction: column;
        /* background-color: aliceblue; */
        justify-content: center;
        align-items: center;
    }

    /*Sixth Page CSS ends here*/


    /*Seventh Page CSS starts here*/
    .seventhPageFlex {
        display: flex;
        flex-direction: column;
        row-gap: 5rem;
        justify-content: center;
        align-items: center;
    }

    .seventhMiddleImage {
        display: flex;
        flex-direction: row;
        column-gap: 2rem;
        justify-content: center;
        align-items: center;
    }

    #seventhPercentage {
        padding-top: 3rem;
    }

    .seventhImageAndText {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
        row-gap: 1rem;
    }

    .seventhImageAndText> :nth-child(2) {
        height: 4rem;
    }



    /* Page 7 and 8 CSS ends here */

    .ninthPage {
        display: block;
        position: absolute;
    }

    .ninthPageText {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        z-index: 1;
        color: white;
    }


    /* Page 9 CSS ends here */


    /* Page 10 CSS begins here */
    .tenthPageFlex {
        /* background-color: red; */
        display: flex;
        flex-direction: column;
        align-items: start;
        row-gap: 1rem;
        justify-content: center;
    }

    .tenthPageFlex_title {
        margin-bottom: -2rem;
        font-size: larger;
    }

    .tenthPageGrid {
        height: 10%;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        grid-template-rows: repeat(2, 1fr);
        gap: 5px;
    }

    .tenthPageGrid_Card {
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .tenthPageGrid_Card p {
        margin: 0.1rem;
        text-align: center;
        font-size: 1.5rem;
    }

    /*CSS similar to 7th Page for 11th */

    /*CSS similar to 5th Page for 12th */

    /*CSS similar to 10th Page for 17th */
    #seventeenth {
        row-gap: 10rem;
    }


    .thirteenthPageFlex {
        display: flex;
        flex-direction: column;
        width: 100% !important;
        height: 100%;
    }

    .thirteenthPageFlex_Div {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        height: 100%;
    }

    .eighteenthPageFlex {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center !important;
        justify-content: center !important;
        /* background-color: red; */
        row-gap: 2rem;
    }

    .nineteenthPageFlex {
        display: flex;
        flex-direction: column;
        width: 100% !important;
        height: 100%;
    }

    .nineteenthPageFlex_Div {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        height: 100%;
    }

    .nineteenthPageFlex_Div_1 {
        flex: 1;
    }

    .nineteenthPageFlex_Div_2 {
        flex: 1;
        margin: 1rem;
    }

    .nineteenthPageFlex_Div_2_Grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        grid-template-rows: repeat(2, 1fr);
        gap: 10px;
        width: 100%;
        height: 300px;
    }

    .nineteenthPageFlex_Div_2_Grid_Item {}



    .grid-container {
        width: 100% !important;
        height: 80% !important;
        display: grid !important;
        grid-template-columns: repeat(3, 33.33%) !important;
        grid-template-rows: repeat(3, 33.33%) !important;
        gap: 1px;
    }

    .grid-item {
        color: white;
        height: 100% !important;
        display: flex !important;
        flex-direction: column;
        justify-content: center !important;
        align-items: center !important;
        font-size: 12px;

    }

    .grid-item span {
        font-size: 1.5rem;
    }

    .grid-item p {
        text-align: center;
    }
`;
