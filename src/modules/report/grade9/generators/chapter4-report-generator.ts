// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter4 } from "../types";

// ============================================================================
// CONFIG IMPORTS
// ============================================================================
import { awsConfig } from "../../../../config";

/**
 * Generates the HTML document for Chapter 4 of the report.
 * @param params Object containing all the necessary data for the report.
 * @returns HTML string representing the complete report.
 */
export const chapterFourDocumentGenerator = ({
  year,
  schoolName,
  weekFifteenQ1OptionOne,
  weekFifteenQ1OptionTwo,
  weekFifteenQ1OptionThree,
  weekFifteenQ1OptionFour,
  weekFifteenQ1OptionFive,
  weekFifteenQ5OptionOne,
  weekFifteenQ5OptionTwo,
  weekFifteenQ5OptionThree,
  weekFifteenQ5OptionFour,
  weekFifteenQ5OptionFive,
  weekSixteenQ1OptionOne,
  weekSixteenQ1OptionTwo,
  weekSixteenQ1OptionThree,
  weekSixteenQ1OptionFour,
  weekSixteenQ1OptionFive,
  weekSixteenQ2OptionOne,
  weekSixteenQ2OptionTwo,
  weekSixteenQ2OptionThree,
  weekSixteenQ2OptionFour,
  weekSixteenQ2OptionFive,
  weekSixteenQ6OptionOne,
  weekSixteenQ6OptionTwo,
  weekSixteenQ6OptionThree,
  weekSixteenQ6OptionFour,
  weekSixteenQ6OptionFive,
  weekSeventeenQ1OptionOne,
  weekSeventeenQ1OptionTwo,
  weekSeventeenQ1OptionThree,
  weekSeventeenQ1OptionFour,
  weekSeventeenQ1OptionFive,
  weekSeventeenQ3OptionOne,
  weekSeventeenQ3OptionTwo,
  weekSeventeenQ3OptionThree,
  weekSeventeenQ3OptionFour,
  weekSeventeenQ3OptionFive,
  weekSeventeenQ6OptionOne,
  weekSeventeenQ6OptionTwo,
  weekSeventeenQ6OptionThree,
  weekSeventeenQ6OptionFour,
  weekSeventeenQ6OptionFive,
  recommendationOne,
  recommendationTwo,
  recommendationThree,
  recommendationFour,
}: IFinalResponseChapter4) => {
  const globalImageChapter4Path = `${awsConfig.s3.assetBaseUrl}/data_report/chapter-4`;
  return `
  <!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PPT to PDF</title>
</head>
<style>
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
        justify-content: center;
        align-items: flex-start;
    }

    .fifthPageFlex div p {
        font-size: 1rem;
        padding: 1rem;
    }

    .fifthPageFlex_Sixth_Div p {
        font-size: 1rem !important;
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


    .eleventhPageFlex {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        height: 100%;
    }

    .eleventhPageFlex :first-child {
        width: 80%;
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


    .fifteenthPageFlex {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        height: 100%;
    }

    .fifteenthPageFlex div {
        width: 50%;
        display: flex;
        justify-content: center;
    }

    .fifteenthPageFlex div p {
        font-size: 2.5rem;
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
</style>

<body>
    <!--Page 1-->
    <div class="pageWrapper">
        <div class="page"> <!--Page-->
            <div class="page_div">
                <img src="${globalImageChapter4Path}/Copy of 1.png"
                    width="50%">

                <div class="data_div">

                    <div class="data_div_top">
                        <h1>CHAPTER 4 REPORT</h1>
                        <h3>LEEP 9TH GRADE</h3>
                    </div>

                    <div class="data_div_bottom">
                        <h1>${schoolName}</h1>
                        <h1>SCHOOL YEAR ${year}|${year + 1}</h1>
                    </div>


                </div>


            </div>
            <!-- <div class="footer">
        <h3>${schoolName}</h3>
        <h3>Graphics</h3>
    </div>
     -->
        </div>
    </div> <!--PageEnd-->
    <!--Page 1 Ends Here-->

    <!--Page 2-->
    <div class="pageWrapper">
        <div class="page">
            <div class="secondPageFlex">
                <img src="${globalImageChapter4Path}/Copy of 2.png"
                    width="50%" height="40%">

                <div class="secondPageData" style="font-size: 0.7rem;">
                    <div style="text-align: center;">
                        <h2> STUDENT LEEP EXPERIENCE BY GRADE </h2>
                    </div>

                    <div class="dataItems">
                        <h3>9<sup>TH</sup></h3>
                        <h3>ASSIMILATION PHASE & THEME</h3>
                    </div>

                    <span class="dataItems" id="textSection">
                        Designed to helps students create a plan to make their transition from middle school to high
                        school smooth and successful, giving them the support and skills they need to start their
                        journey confidence!
                    </span>

                    <div class="dataItems">
                        <h3>10<sup>TH</sup></h3>
                        <h3>EXPLORATION PHASE & THEME</h3>
                    </div>

                    <span class="dataItems" id="textSection">
                        Designed to introduce, teach, and explore different types of post-secondary options for
                        students, helping them discover the best paths for their future after high school.
                    </span>

                    <div class="dataItems">
                        <h3>11<sup>TH</sup></h3>
                        <h3>INTERACTION PHASE & THEME</h3>
                    </div>

                    <span class="dataItems" id="textSection">
                        Designed to boost students' preparation, engagement, and confidence when interacting with
                        colleges and employers, ensuring they feel ready and self-assured as they explore future
                        opportunities.
                    </span>

                    <div class="dataItems">
                        <h3>12<sup>TH</sup></h3>
                        <h3>PREPARATION PHASE & THEME</h3>
                    </div>

                    <span class="dataItems" id="textSection">
                        Designed to help students create a clear plan of action for a smooth transition from high school
                        to their chosen post-secondary options, ensuring they are well-prepared for the next chapter of
                        their journey.
                    </span>

                    <div class="mainFooter">

                        <div class="name">
                        </div>

                        <div class="photoText"
                            style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                            <img src="${globalImageChapter4Path}/footerImg.png"
                                width="30%">
                            <div style="display: flex; flex-direction: column;">
                                <div>POWERED BY</div>
                                <div>OPEN MY NETWORK</div>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    </div>
    <!--Page 2 Ends Here-->

    <!--Page 3-->
    <div class="pageWrapper">
        <div class="page">
            <div class="thirdPageFlex">
                <div>9<sup>TH</sup> GRADE DATA REPORT</div>
                <div> Chapter 4 - BEYOND THE CLASSROOM: GUIDE TO PROJECT MANAGEMENT 101 </div>

                <div class="page3Items">
                    <img src="${globalImageChapter4Path}/Copy of 3.png"
                        width="33.33%">

                    <div class="workshops">

                        <div class="unitWorkshop">
                            <div class="workshopTitle">
                                <img src="${globalImageChapter4Path}/1 (1).png"
                                    width="30px">
                                <span>Workshop 01</span>
                            </div>
                            <div class="titleWorkshop">
                                TITLE OF THE WORKSHOP
                            </div>
                            <div class="workDescription">
                                Description
                            </div>
                        </div>

                        <div class="unitWorkshop">
                            <div class="workshopTitle">
                                <img src="${globalImageChapter4Path}/1 (1).png"
                                    width="30px">
                                <span>Workshop 02</span>
                            </div>
                            <div class="titleWorkshop">
                                TITLE OF THE WORKSHOP
                            </div>
                            <div class="workDescription">
                                Description
                            </div>
                        </div>

                        <div class="unitWorkshop">
                            <div class="workshopTitle">
                                <img src="${globalImageChapter4Path}/1 (1).png"
                                    width="30px">
                                <span>Workshop 03</span>
                            </div>
                            <div class="titleWorkshop">
                                TITLE OF THE WORKSHOP
                            </div>
                            <div class="workDescription">
                                Description
                            </div>
                        </div>

                    </div>

                    <div class="workshops">

                        <div class="unitWorkshop">
                            <div class="workshopTitle">
                                <img src="${globalImageChapter4Path}/1 (1).png"
                                    width="30px">
                                <span>Workshop 01</span>
                            </div>
                            <div class="titleWorkshop">
                                TITLE OF THE WORKSHOP
                            </div>
                            <div class="workDescription">
                                Description
                            </div>
                        </div>

                        <div class="unitWorkshop">
                            <div class="workshopTitle">
                                <img src="${globalImageChapter4Path}/1 (1).png"
                                    width="30px">
                                <span>Workshop 02</span>
                            </div>
                            <div class="titleWorkshop">
                                TITLE OF THE WORKSHOP
                            </div>
                            <div class="workDescription">
                                Description
                            </div>
                        </div>

                        <div class="unitWorkshop">
                            <div class="workshopTitle">
                                <img src="${globalImageChapter4Path}/1 (1).png"
                                    width="30px">
                                <span>Workshop 03</span>
                            </div>
                            <div class="titleWorkshop">
                                TITLE OF THE WORKSHOP
                            </div>
                            <div class="workDescription">
                                Description
                            </div>
                        </div>

                    </div>

                </div>
                <div class="mainFooter">

                    <div class="name">
                        ${schoolName}
                    </div>

                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter4Path}/footerImg.png"
                            width="30%">
                        <div style="display: flex; flex-direction: column;">
                            <div>POWERED BY</div>
                            <div>OPEN MY NETWORK</div>
                        </div>
                    </div>
                </div>


            </div>

        </div>

    </div>
    <!--Page 3 Ends Here-->

    <!--Page 4-->
    <div class="pageWrapper">
        <div class="page">

            <div class="fourthPageFlex">
                <div>
                    <p>
                        PROJECT
                        <br />
                        MANAGEMENT
                        <br />
                        101
                        <br />
                        BEYOND THE
                        <br />
                        CLASSROOM
                        <br />
                    </p>
                </div>
                <div>
                    <img src="${globalImageChapter4Path}/3.png"
                        width="100%" />
                </div>
            </div>


        </div>

    </div>
    <!--Page 4 Ends Here-->

    <!--Page 5-->
    <div class="pageWrapper">
        <div class="page">

            <div class="fifthPageFlex">
                <div>
                    <p style="font-size: 1.3rem !important;">
                        Project management skills help students succeed in school, prepare for the future, and navigate
                        life confidently. It teaches organization, time management, and problem-solving, empowering
                        students to break big tasks into smaller, manageable steps.

                    </p>
                    <p style="font-size: 1.3rem !important;">
                        These skills build confidence by showing students they can tackle challenges and achieve their
                        goals. Project management also relates to their world—whether it’s organizing a school event,
                        leading a team, or working on personal goals.
                    </p>
                    <p style="font-size: 1.3rem !important;">

                        By learning project management early, students gain tools they’ll use in college, careers, and
                        beyond, positioning them for lifelong success. It’s not just about managing tasks—it’s about
                        learning how to manage their future
                    </p>
                </div>
                <div>
                    <img src="${globalImageChapter4Path}/Untitled design.png"
                        width="100%" />
                </div>
            </div>


        </div>

    </div>
    <!--Page 5 Ends Here-->

    <!--Page 6-->
    <div class="pageWrapper">
        <div class="page">

            <div class="sixthPageFlex">
                <div class="sixthPageHeader">
                    <div style="text-align: center; font-size: 1.7rem;">
                        How confident do you feel in your project management skills?
                        <br />
                        We asked students to rate their confidence on a scale of 1 to 5 in managing a project—setting
                        goals, organizing tasks, overcoming challenges, and finishing successfully. Their responses
                        provided valuable insights into their ability to set themselves up for success in school and
                        life… Here's what they shared

                    </div>
                </div>

                <div class="centralFlex">

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 5.png"
                            width="90%">

                        <div style="font-weight: bold;">Not at all
                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ1OptionOne}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 6.png"
                            width="90%">

                        <div style="font-weight: bold;">Somewhat
                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ1OptionTwo}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 7.png"
                            width="90%">

                        <div style="font-weight: bold;">Neutral
                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ1OptionThree}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 8.png"
                            width="90%">

                        <div style="font-weight: bold;">Fairly Confident
                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ1OptionFour}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 9.png"
                            width="90%">

                        <div style="font-weight: bold;">Extremely

                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ1OptionFive}% of Students</div>

                    </div>

                </div>

                <div class="mainFooter">

                    <div class="name">
                        ${schoolName}
                    </div>

                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter4Path}/footerImg.png"
                            width="30%">
                        <div style="display: flex; flex-direction: column;">
                            <div>POWERED BY</div>
                            <div>OPEN MY NETWORK</div>
                        </div>
                    </div>
                </div>


            </div>


        </div>

    </div>
    <!--Page 6 Ends Here-->

    <!--Page 6 additional-->
    <div class="pageWrapper">
        <div class="page">

            <div class="sixthPageFlex">
                <div class="sixthPageHeader">
                    <div style="text-align: center; font-size: 1.7rem;">
                        How do your students view projects overall?
                        <br />
                        We asked students to reflect on where they fall on a scale from 5 - 1
                        <br />
                        Here's what they shared

                    </div>
                </div>

                <div class="centralFlex">

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 9.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Love them!
                            <br />
                            Always excited

                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ5OptionOne}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 8.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Mostly but
                            <br />
                            sometimes stressful
                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ5OptionTwo}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 7.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Neutral
                            <br />
                            Depends on project
                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ5OptionThree}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 6.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Dislike, find them
                            <br />
                            tedious
                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ5OptionFour}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 5.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Hate them,
                            <br />
                            always stressful
                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ5OptionFive}% of Students</div>

                    </div>

                </div>

                <div class="mainFooter">

                    <div class="name">
                     ${schoolName}
                    </div>

                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter4Path}/footerImg.png"
                            width="30%">
                        <div style="display: flex; flex-direction: column;">
                            <div>POWERED BY</div>
                            <div>OPEN MY NETWORK</div>
                        </div>
                    </div>
                </div>


            </div>


        </div>

    </div>
    <!--Page 6  additional Ends Here-->

    <!--Page 7-->
    <div class="pageWrapper">
        <div class="page">

            <div class="fifthPageFlex">
                <div>
                    <h2 style="padding: 1rem;">
                        How do you feel about working in a group for projects?
                    </h2>
                    <table
                        style="width: 90%; border-collapse: collapse; margin: 20px 0; font-family: Arial, sans-serif;">
                        <tr>
                            <th
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: #f4f4f4;">
                                Response</th>
                            <th
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: #f4f4f4;">
                                % of Students responses</th>
                        </tr>
                        <tr>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: white;">
                                Love it, great team player</td>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: #ffff00;">
                                ${weekSixteenQ1OptionOne}% 
                            </td>
                        </tr>
                        <tr>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: white;">
                                Generally, enjoy, but prefer solo work</td>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: #ffff00;">
                                ${weekSixteenQ1OptionTwo}% 
                            </td>
                        </tr>
                        <tr>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: white;">
                                Neutral, it depends on the group</td>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: #ffff00;">
                                ${weekSixteenQ1OptionThree}% 
                            </td>
                        </tr>
                        <tr>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: white;">
                                Dislike, prefer solo work</td>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: #ffff00;">
                                ${weekSixteenQ1OptionFour}% 
                            </td>
                        </tr>
                        <tr>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: white;">
                                Hate it, prefer solo work always</td>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: #ffff00;">
                                ${weekSixteenQ1OptionFive}% 
                            </td>
                        </tr>
                    </table>
                </div>
                <div>
                    <img src="${globalImageChapter4Path}/2.png"
                        width="100%" />
                </div>
            </div>


        </div>

    </div>
    <!--Page 7 Ends Here-->


    <!--Page 7 additional-->
    <div class="pageWrapper">
        <div class="page">

            <div class="sixthPageFlex">
                <div class="sixthPageHeader">
                    <div style="text-align: center; font-size: 1.7rem;">
                        To what extent do project management workshops help with your personal growth and development?
                        <br />
                        We asked students to rate, on a scale of 1 to 5, how helpful they think Project Management
                        skills could be for their personal growth and development
                        Here's what they shared…

                    </div>
                </div>

                <div class="centralFlex">

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 9.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Not at all


                        </div>
                        <div style="font-weight: bold;">${weekSeventeenQ1OptionOne}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 8.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Somewhat

                        </div>
                        <div style="font-weight: bold;">${weekSeventeenQ1OptionTwo}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 7.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Moderately

                        </div>
                        <div style="font-weight: bold;">${weekSeventeenQ1OptionThree}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 6.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">A Great Extent

                        </div>
                        <div style="font-weight: bold;">${weekSeventeenQ1OptionFour}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 5.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Significantly
                        </div>
                        <div style="font-weight: bold;">${weekSeventeenQ1OptionFive}% of Students</div>

                    </div>

                </div>

                <div class="mainFooter">

                    <div class="name">
                        ${schoolName}
                    </div>

                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter4Path}/footerImg.png"
                            width="30%">
                        <div style="display: flex; flex-direction: column;">
                            <div>POWERED BY</div>
                            <div>OPEN MY NETWORK</div>
                        </div>
                    </div>
                </div>


            </div>


        </div>

    </div>
    <!--Page 7  additional Ends Here-->



    <!--Page 7 additional additional-->
    <div class="pageWrapper">
        <div class="page">

            <div class="sixthPageFlex">
                <div class="sixthPageHeader">
                    <div style="text-align: center; font-size: 1.7rem;">
                        How well do you handle stress and deadlines during project activities?
                        <br />
                        We asked students to reflect on where they fall on a scale from 1 – 5 Here's what they shared
                        <br />


                    </div>
                </div>

                <div class="centralFlex">

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 9.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Poorly

                        </div>
                        <div style="font-weight: bold;">${weekSixteenQ2OptionOne}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 8.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Not Very Well
                        </div>
                        <div style="font-weight: bold;">${weekSixteenQ2OptionTwo}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 7.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Moderately
                        </div>
                        <div style="font-weight: bold;">${weekSixteenQ2OptionThree}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 6.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Well
                        </div>
                        <div style="font-weight: bold;">${weekSixteenQ2OptionFour}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 5.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Extremely
                        </div>
                        <div style="font-weight: bold;">${weekSixteenQ2OptionFive}% of Students</div>

                    </div>

                </div>

                <div class="mainFooter">

                    <div class="name">
                        ${schoolName}
                    </div>

                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter4Path}/footerImg.png"
                            width="30%">
                        <div style="display: flex; flex-direction: column;">
                            <div>POWERED BY</div>
                            <div>OPEN MY NETWORK</div>
                        </div>
                    </div>
                </div>


            </div>


        </div>

    </div>
    <!--Page 7  additional additional Ends Here-->



    <!--Page 8-->
    <div class="pageWrapper">
        <div class="page">

            <div class="sixthPageFlex">
                <div class="sixthPageHeader">
                    <div style="text-align: center; font-size: 1.7rem;">
                        How motivated are your students to apply the project management skills learned to real life
                        scenarios ?
                        <br />
                        We asked students to reflect on where they fall on a scale from 1 – 5 (Here's what they shared)

                    </div>
                </div>

                <div class="centralFlex">

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 5.png"
                            width="90%">

                        <div style="font-weight: bold;">Not Motivated

                        </div>
                        <div>1</div>
                        <div style="font-weight: bold;">${weekSeventeenQ3OptionOne}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 6.png"
                            width="90%">

                        <div style="font-weight: bold;">Somewhat
                        </div>
                        <div>2</div>
                        <div style="font-weight: bold;">${weekSeventeenQ3OptionTwo}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 7.png"
                            width="90%">

                        <div style="font-weight: bold;">Neutral
                        </div>
                        <div>3</div>
                        <div style="font-weight: bold;">${weekSeventeenQ3OptionThree}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 8.png"
                            width="90%">

                        <div style="font-weight: bold;">Fairly Confident
                        </div>
                        <div>4</div>
                        <div style="font-weight: bold;">${weekSeventeenQ3OptionFour}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter4Path}/Copy of 9.png"
                            width="90%">

                        <div style="font-weight: bold;">Extremely
                        </div>
                        <div>5</div>
                        <div style="font-weight: bold;">${weekSeventeenQ3OptionFive}% of Students</div>

                    </div>

                </div>

                <div class="mainFooter">

                    <div class="name">
                        ${schoolName}
                    </div>

                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter4Path}/footerImg.png"
                            width="30%">
                        <div style="display: flex; flex-direction: column;">
                            <div>POWERED BY</div>
                            <div>OPEN MY NETWORK</div>
                        </div>
                    </div>
                </div>


            </div>


        </div>

    </div>
    <!--Page 8 Ends Here-->

    <!--Page 9-->
    <div class="pageWrapper">
        <div class="page">

            <div class="fifthPageFlex">
                <div>
                    <h2 style="padding: 1rem;">
                        Which stage of Project Management are you most worried about?

                    </h2>
                    <p>
                        This question helps give me a glimpse into what they’re feeling and where they might need more
                        support. It also encouraged them to reflect on their own abilities and realize that everyone has
                        parts of a process that feel harder than others—and that’s okay
                    </p>
                    <table
                        style="width: 90%; border-collapse: collapse; margin: 20px 0; font-family: Arial, sans-serif;">
                        <tr>
                            <th
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: #f4f4f4;">
                                Response</th>
                            <th
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: #f4f4f4;">
                                % of Students responses</th>
                        </tr>
                        <tr>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: white;">
                                Initiation: Defining the project's purpose, goals , and scope</td>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: #ffff00;">
                                ${weekSeventeenQ6OptionOne}%
                            </td>
                        </tr>
                        <tr>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: white;">
                                Planning: Creating a detailed roadmap, assigning tasks, and setting timelines 
                            </td>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: #ffff00;">
                                ${weekSeventeenQ6OptionTwo}%
                            </td>
                        </tr>
                        <tr>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: white;">
                                Execution: Implementing the project plan and collaborating with the team 
                            </td>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: #ffff00;">
                                ${weekSeventeenQ6OptionThree}%
                            </td>
                        </tr>
                        <tr>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: white;">
                                Monitoring and Control: Tracking progress, identifying issues, and making adjustments 
                            </td>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: #ffff00;">
                                ${weekSeventeenQ6OptionFour}%
                            </td>
                        </tr>
                        <tr>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: white;">
                                Closing: Wrapping up the project, evaluating outcomes, and reflecting on the experience 
                            </td>
                            <td
                                style="border: 1px solid black; padding: 12px; text-align: left; background-color: #ffff00;">
                                ${weekSeventeenQ6OptionFive}%
                            </td>
                        </tr>
                    </table>
                </div>
                <div>
                    <img src="${globalImageChapter4Path}/3.png"
                        width="100%" />
                </div>
            </div>


        </div>

    </div>
    <!--Page 9 Ends Here-->


    <!--Page 10-->
    <!--Page 14-->
    <div class="pageWrapper">
        <div class="page">

            <div class="eighteenthPageFlex">



                <div style="font-size: x-large; font-weight: bold;"> Here’s how your students rate their overall
                    experience within their first <span style="color: green;">120</span> days in high school:</div>


                <img src="${globalImageChapter4Path}/8.png" width="50%">

                <div class="studentReview">
                    <div class="eachReview">
                        <div>POOR</div>
                        <div>${weekSixteenQ6OptionOne}% FOR ANSWER A</div>
                    </div>

                    <div class="eachReview">
                        <div>BELOW AVERAGE</div>
                        <div>${weekSixteenQ6OptionTwo}% FOR ANSWER B</div>
                    </div>

                    <div class="eachReview">
                        <div> AVERAGE </div>
                        <div>${weekSixteenQ6OptionThree}% FOR ANSWER C</div>
                    </div>

                    <div class="eachReview">
                        <div> ABOVE AVERAGE </div>
                        <div>${weekSixteenQ6OptionFour}% FOR ANSWER D</div>
                    </div>

                    <div class="eachReview">
                        <div> EXCELLENT</div>
                        <div>${weekSixteenQ6OptionFive}% FOR ANSWER E</div>
                    </div>


                </div>

                <div class="mainFooter">
                    <div class="name">
                        ${schoolName}
                    </div>
                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter4Path}/footerImg.png"
                            width="30%">
                        <div style="display: flex; flex-direction: column;">
                            <div>POWERED BY</div>
                            <div>OPEN MY NETWORK</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!--Page 14 Ends Here-->
    <!--Page 10 Ends Here-->




    <!--Page 20 -->
    <div class="pageWrapper">
        <div class="page">
            <div class="nineteenthPageFlex">

                <div class="nineteenthPageFlex_Div">


                    <div class="nineteenthPageFlex_Div_2">
                        <h1>
                            CHAPTER TITLE SUMMARY
                        </h1>


                        <div>
                            <div class="nineteenthPageFlex_Div_2_Grid">
                                <div class="nineteenthPageFlex_Div_2_Grid_Item">
                                    <h5>RECOMMENDATION 1
                                    </h5>
                                    <div>
                                    ${recommendationOne}
                                    </div>

                                </div>
                                <div class="nineteenthPageFlex_Div_2_Grid_Item">
                                    <h5>RECOMMENDATION 2
                                    </h5>
                                    <div>
                                    ${recommendationTwo}
                                    </div>
                                </div>
                                <div class="nineteenthPageFlex_Div_2_Grid_Item">
                                    <h5>RECOMMENDATION 3
                                    </h5>
                                    <div>
                                    ${recommendationThree}
                                    </div>
                                </div>
                                <div class="nineteenthPageFlex_Div_2_Grid_Item">
                                    <h5>RECOMMENDATION 4
                                    </h5>
                                    <div>
                                    ${recommendationFour}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="nineteenthPageFlex_Div_1">
                        <img src="${globalImageChapter4Path}/Copy of 10.png"
                            width="80%" />

                    </div>
                </div>

                <div class="mainFooter">
                    <div class="name">
                        ${schoolName}
                    </div>
                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter4Path}/footerImg.png"
                            width="30%">
                        <div style="display: flex; flex-direction: column;">
                            <div>POWERED BY</div>
                            <div>OPEN MY NETWORK</div>
                        </div>
                    </div>
                </div>
            </div>


        </div>

    </div>
    <!--Page 20 Ends Here-->



</body>

</html>
  
  `;
};
