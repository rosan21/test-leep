// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter3 } from "../types";

/**
 * Generates the HTML document for Chapter 3 of the report.
 * @param params Object containing all the necessary data for the report.
 * @returns HTML string representing the complete report.
 */
export const chapterThreeDocumentGenerator = ({
  year,
  schoolName,
  weekTenAndElevenQ1OptionOne,
  weekTenAndElevenQ1OptionTwo,
  weekTenAndElevenQ1OptionThree,
  weekTenAndElevenQ1OptionFour,
  weekTenAndElevenQ1OptionFive,
  weekTenAndElevenQ2OptionOne,
  weekTenAndElevenQ2OptionTwo,
  weekTenAndElevenQ2OptionThree,
  weekTenAndElevenQ2OptionFour,
  weekTenAndElevenQ2OptionFive,
  weekTenAndElevenQ6OptionOne,
  weekTenAndElevenQ6OptionTwo,
  weekTenAndElevenQ6OptionThree,
  weekTenAndElevenQ6OptionFour,
  weekTenAndElevenQ6OptionFive,
  weekTwelveQ1OptionOne,
  weekTwelveQ1OptionTwo,
  weekTwelveQ1OptionThree,
  weekTwelveQ1OptionFour,
  weekTwelveQ1OptionFive,
  weekTwelveQ5OptionOne,
  weekTwelveQ5OptionTwo,
  weekTwelveQ5OptionThree,
  weekTwelveQ5OptionFour,
  weekTwelveQ5OptionFive,
  weekThirteenAndFourteenQ1OptionOne,
  weekThirteenAndFourteenQ1OptionTwo,
  weekThirteenAndFourteenQ1OptionThree,
  weekThirteenAndFourteenQ1OptionFour,
  weekThirteenAndFourteenQ1OptionFive,
  weekThirteenAndFourteenQ2OptionOne,
  weekThirteenAndFourteenQ2OptionTwo,
  weekThirteenAndFourteenQ2OptionThree,
  weekThirteenAndFourteenQ2OptionFour,
  weekThirteenAndFourteenQ2OptionFive,
  weekThirteenAndFourteenQ3OptionOne,
  weekThirteenAndFourteenQ3OptionTwo,
  weekThirteenAndFourteenQ3OptionThree,
  weekThirteenAndFourteenQ3OptionFour,
  weekThirteenAndFourteenQ3OptionFive,
  weekThirteenAndFourteenQ8OptionOne,
  weekThirteenAndFourteenQ8OptionTwo,
  weekThirteenAndFourteenQ8OptionThree,
  weekThirteenAndFourteenQ8OptionFour,
  weekThirteenAndFourteenQ8OptionFive,
  recommendationOne,
  recommendationTwo,
  recommendationThree,
}: IFinalResponseChapter3): string => {
  const globalImageChapter3Path = `${process.env.AWS_BUCKET_ASSET_BASE_URL}/data_report/chapter-3`;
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
        font-family: "Avenir"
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
        justify-content: center;
        align-items: center;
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
        flex-direction: column;
        align-items: center;
        justify-content: center;
        width: 100%;

    }



    .fifthPageFlex {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
    }





    .fifthPageFlex div {
        width: 50%;
        height: 100% !important;
        display: flex;
        flex-direction: column;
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
                <img src="${globalImageChapter3Path}/Copy of 1.png"
                    width="50%">

                <div class="data_div">

                    <div class="data_div_top">
                        <h1>CHAPTER 3 REPORT</h1>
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
                <img src="${globalImageChapter3Path}/Copy of 2.png"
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
                            <img src="${globalImageChapter3Path}/footerImg.png"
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
                <div> Chapter1 - INTRODUCTION TOWARDS GREATNESS</div>

                <div class="page3Items">
                    <img src="${globalImageChapter3Path}/Copy of 3.png"
                        width="33.33%">

                    <div class="workshops">

                        <div class="unitWorkshop">
                            <div class="workshopTitle">
                                <img src="${globalImageChapter3Path}/1 (2).png"
                                    width="20px">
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
                                <img src="${globalImageChapter3Path}/1 (2).png"
                                    width="20px">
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
                                <img src="${globalImageChapter3Path}/1 (2).png"
                                    width="20px">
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
                                <img src="${globalImageChapter3Path}/1 (2).png"
                                    width="20px">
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
                                <img src="${globalImageChapter3Path}/1 (2).png"
                                    width="20px">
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
                                <img src="${globalImageChapter3Path}/1 (2).png"
                                    width="20px">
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
                        <img src="${globalImageChapter3Path}/footerImg.png"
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

                <div style="display: flex;justify-content: center;margin-top:-4rem">
                    <img src=" ${globalImageChapter3Path}/1.png" width="80%"
                        height="50%" />
                </div>

                <div style="margin-top: -10rem;" class="mainFooter">
                    <div class="name">
                        ${schoolName}
                    </div>

                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter3Path}/footerImg.png"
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
    <!--Page 4 Ends Here-->

    <!--Page 5-->
    <div class="pageWrapper">
        <div class="page">

            <div style="display: flex;justify-content: center;align-items: center;" class="fifthPageFlex">
                <div>
                    <p>
                        <span>
                            1. Pre-Contemplation: "Not Ready Yet"
                        </span>
                        <br />
                        This is the stage where people aren't thinking about change. They might not see a problem or
                        feel like there's no need to change yet.
                    </p>
                    <p>
                        <span>
                            2. Contemplation: "Maybe I Should"
                        </span>

                        <br />
                        Here, people start thinking about making a change. They're weighing the pros and cons but
                        haven’t made a decision yet.
                    </p>
                    <p>
                        <span>
                            3. Preparation: "I’m Getting Ready"
                        </span>


                        <br />
                        This is the planning stage. People decide to change and start figuring out how to do it. They
                        set goals and create a plan of action.

                    </p>
                    <p>
                        <span>
                            4. Action: "I’m Doing It!"
                        </span>
                        <br />
                        This is when people take action toward their goal. They’re actively making changes and seeing
                        progress.
                    </p>

                    <p>
                        <span>
                            5. Maintenance: "I’ve Got This"
                        </span>


                        <br />
                        At this stage, people work to sustain their changes over time. They focus on avoiding setbacks
                        and staying consistent.
                    </p>





                </div>
                <div style="display: flex;justify-content: center;">
                    <img src="${globalImageChapter3Path}/2.png"
                        width="100%" />
                </div>
            </div>


        </div>

    </div>
    <!--Page 5 Ends Here-->

    <!--Page 6-->
    <div class="pageWrapper">
        <div class="page">

            <div class="fifthPageFlex">
                <div class="fifthPageFlex_Sixth_Div">
                    <p>
                        <span>
                            Why Teach the 5 Stages of Change?

                        </span>
                        <br />
                        Teaching the 5 stages of change helps students understand that change is a journey, not an
                        overnight event. By learning about these stages, students:
                    </p>

                    <p>
                        1. Realize it’s okay to start small and take time to decide.
                    </p>
                    <p>
                        2. Learn how to overcome obstacles and setbacks.
                    </p>
                    <p>
                        3. Gain tools to approach challenges like forming healthy habits or improving their mindset.
                    </p>
                    <p>
                        4. See that growth is possible for anyone, at any stage.
                    </p>
                    <p>
                        Understanding these stages empowers students to take control of their decisions and develop the
                        confidence to change for the better. It’s not just about self-improvement—it’s about building a
                        life they’re proud of!
                    </p>
                </div>
                <div style="display: flex;justify-content: center;">
                    <img src="${globalImageChapter3Path}/2.png"
                        width="100%" />
                </div>
            </div>


        </div>

    </div>
    <!--Page 6 Ends Here-->

    <!--Page 7-->
    <div class="pageWrapper">
        <div class="page">

            <div class="sixthPageFlex">
                <div class="sixthPageHeader">
                    <div style="text-align: center; font-size: 1.7rem;">
                        How are your students navigating the “CHANGE” from middle school to high school?
                        <br />
                        We asked students to reflect on where they feel they are in their journey of adjusting to this
                        <br />
                        major transition. Here's what they shared when asked which stage they identify with now:


                    </div>
                </div>

                <div class="centralFlex">

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 5.png"
                            width="90%">

                        <div style="font-weight: bold;">PRE-CONTEMPLATION
                        </div>
                        <div style="font-weight: bold;">${weekTenAndElevenQ1OptionOne}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 6.png"
                            width="90%">

                        <div style="font-weight: bold;">CONTEMPLATION
                        </div>
                        <div style="font-weight: bold;">${weekTenAndElevenQ1OptionTwo}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 7.png"
                            width="90%">

                        <div style="font-weight: bold;">PREPARATION
                        </div>
                        <div style="font-weight: bold;">${weekTenAndElevenQ1OptionThree}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 8.png"
                            width="90%">

                        <div style="font-weight: bold;">ACTION
                        </div>
                        <div style="font-weight: bold;">${weekTenAndElevenQ1OptionFour}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 9.png"
                            width="90%">

                        <div style="font-weight: bold;">MAINTENANCE
                        </div>
                        <div style="font-weight: bold;">${weekTenAndElevenQ1OptionFive}%</div>

                    </div>

                </div>

                <div class="mainFooter">

                    <div class="name">
                        ${schoolName}
                    </div>

                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter3Path}/footerImg.png"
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
    <!--Page 7 Ends Here-->

    <!--Page 8-->
    <div class="pageWrapper">
        <div class="page">

            <div class="sixthPageFlex">
                <div class="sixthPageHeader">
                    <div style="text-align: center; font-size: 1.7rem;">
                        How do you feel when faced with significant change in life or school?
                        <br />
                        We asked students to reflect on this question and Here's what they shared when asked their
                        <br />
                        feeling towards change:
                    </div>
                </div>

                <div class="centralFlex">

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 5.png"
                            width="90%">

                        <div style="font-weight: bold;">ANXIOUS</div>
                        <div style="font-weight: bold;">${weekTenAndElevenQ2OptionOne}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 6.png"
                            width="90%">

                        <div style="font-weight: bold;">NEED SUPPORT
                        </div>
                        <div style="font-weight: bold;">${weekTenAndElevenQ2OptionTwo}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 7.png"
                            width="90%">

                        <div style="font-weight: bold;">INDIFFERENT

                        </div>
                        <div style="font-weight: bold;">${weekTenAndElevenQ2OptionThree}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 8.png"
                            width="90%">

                        <div style="font-weight: bold;">CONFIDENT & PREPARED

                        </div>
                        <div style="font-weight: bold;">${weekTenAndElevenQ2OptionFour}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 9.png"
                            width="90%">

                        <div style="font-weight: bold;">EXCITED & READY

                        </div>
                        <div style="font-weight: bold;">${weekTenAndElevenQ2OptionFive}%</div>

                    </div>

                </div>

                <div class="mainFooter">

                    <div class="name">
                        ${schoolName}
                    </div>

                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter3Path}/footerImg.png"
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

            <div class="sixthPageFlex">
                <div class="sixthPageHeader">
                    <div style="text-align: center; font-size: 1.7rem;">
                        How are you dealing with the changes and challenges in high school so far?
                        <br />
                        We asked students to reflect on this questions and Here's what they shared when asked how
                        <br />
                        they are dealing with change:
                    </div>
                </div>

                <div class="centralFlex">

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 5.png"
                            width="90%">

                        <div style="font-weight: bold;">OVERWHELMED</div>
                        <div style="font-weight: bold;">${weekTenAndElevenQ6OptionOne}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 6.png"
                            width="90%">

                        <div style="font-weight: bold;">STRUGGLING
                        </div>
                        <div style="font-weight: bold;">${weekTenAndElevenQ6OptionTwo}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 7.png"
                            width="90%">

                        <div style="font-weight: bold;">NEUTRAL

                        </div>
                        <div style="font-weight: bold;">${weekTenAndElevenQ6OptionThree}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 8.png"
                            width="90%">

                        <div style="font-weight: bold;">MOSTLY POSITIVE


                        </div>
                        <div style="font-weight: bold;">${weekTenAndElevenQ6OptionFour}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 9.png"
                            width="90%">

                        <div style="font-weight: bold;">EXCITED

                        </div>
                        <div style="font-weight: bold;">${weekTenAndElevenQ6OptionFive}%</div>

                    </div>

                </div>

                <div class="mainFooter">

                    <div class="name">
                        ${schoolName}
                    </div>

                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter3Path}/footerImg.png"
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
    <!--Page 9 Ends Here-->


    <!--Page 10-->
    <div class="pageWrapper">
        <div class="page">
            <div>
                <img src="${globalImageChapter3Path}/3.png" width="100%" />
            </div>

        </div>
    </div>
    <!--Page 10 Ends Here-->

    <!--Page 11-->
    <div class="pageWrapper">
        <div class="page">

            <div class="eleventhPageFlex">
                <div>
                    <img src="${globalImageChapter3Path}/eleventh.png"
                        width="100%" />
                </div>
                <div class="fifthPageFlex_Sixth_Div">
                    <p style="font-size: 1.3rem !important;">
                        Why Grit Matters for
                        <br />
                        Students in School and Life
                    </p>

                    <p style="font-size: 0.8rem !important;">
                        Grit is the ability to persevere through
                        <br />
                        challenges, stay focused on long-term
                        <br />
                        goals, and bounce
                        back from setbacks—a <br />
                        critical skill for success in both school and
                        <br />
                        life. By teaching students
                        grit, we equip <br /> them to handle real-world challenges with <br />confidence and
                        determination,
                        fostering <br />
                        problem-solving skills and resilience. Grit <br />empowers students to see failure as a
                        <br />learning
                        opportunity, manage stress, and <br />develop a mindset of continuous growth. <br /> This not
                        only
                        improves
                        their academic <br /> performance but also builds the emotional <br />strength and persistence
                        needed
                        to
                        achieve <br /> their future aspirations. Supporting students <br /> in learning grit means
                        preparing
                        them to <br />
                        thrive, no matter what life throws their way.
                    </p>
                </div>

            </div>


        </div>

    </div>
    <!--Page 11 Ends Here-->

    <!--Page 12-->
    <div class="pageWrapper">
        <div class="page">

            <div class="sixthPageFlex">
                <div class="sixthPageHeader">
                    <div style="text-align: center; font-size: 1.7rem;">
                        How are your students feeling about their ability to face challenges with GRIT?
                        <br />
                        We asked students to reflect on where they feel they are on a scale from 1 – 5
                        <br />
                        Here's what they shared
                    </div>
                </div>

                <div class="centralFlex">

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/4.png"
                            width="90%">

                        <div style="font-weight: bold;">Tend to give up</div>
                        <div style="font-weight: bold;">Easily</div>
                        <div style="font-weight: bold;">${weekTwelveQ1OptionOne}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/5.png"
                            width="90%">

                        <div style="font-weight: bold;">Struggle when
                        </div>
                        <div style="font-weight: bold;">things get tough
                        </div>


                        <div style="font-weight: bold;">${weekTwelveQ1OptionTwo}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/6.png"
                            width="90%">

                        <div style="font-weight: bold;">Tries their best to
                        </div>
                        <div style="font-weight: bold;">persevere
                        </div>

                        <div style="font-weight: bold;">${weekTwelveQ1OptionThree}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/7.png"
                            width="90%">

                        <div style="font-weight: bold;">Quite Resilient
                        </div>
                        <div style="font-weight: bold;">and Persistent
                        </div>
                        <div style="font-weight: bold;">${weekTwelveQ1OptionFour}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/8.png"
                            width="90%">

                        <div style="font-weight: bold;">Extremely Gritty
                        </div>
                        <div style="font-weight: bold;">and keeps going
                        </div>

                        <div style="font-weight: bold;">${weekTwelveQ1OptionFive}% of Students</div>

                    </div>

                </div>

                <div class="mainFooter">

                    <div class="name">
                        ${schoolName}
                    </div>

                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter3Path}/footerImg.png"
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
    <!--Page 12 Ends Here-->

    <!--Page 13-->
    <div class="pageWrapper">
        <div class="page">

            <div class="sixthPageFlex">
                <div class="sixthPageHeader">
                    <div style="text-align: center; font-size: 1.7rem;">
                        How often do you feel yourself feeling overwhelmed by schoolwork and activities?
                        <br />
                        Here's what they shared

                    </div>
                </div>

                <div class="centralFlex">

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/4.png"
                            width="90%">

                        <div style="font-weight: bold;">Almost Always
                        </div>
                        <div style="font-weight: bold;">${weekThirteenAndFourteenQ2OptionOne}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/5.png"
                            width="90%">

                        <div style="font-weight: bold;">Often
                        </div>
                        <div style="font-weight: bold;">${weekThirteenAndFourteenQ2OptionTwo}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/6.png"
                            width="90%">

                        <div style="font-weight: bold;">Sometimes
                        </div>


                        <div style="font-weight: bold;">${weekThirteenAndFourteenQ2OptionThree}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/7.png"
                            width="90%">

                        <div style="font-weight: bold;">Rarely
                        </div>
                        <div style="font-weight: bold;">${weekThirteenAndFourteenQ2OptionFour}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/8.png"
                            width="90%">

                        <div style="font-weight: bold;">Never
                        </div>
                        <div style="font-weight: bold;">${weekThirteenAndFourteenQ2OptionFive}% of Students</div>

                    </div>

                </div>

                <div class="mainFooter">

                    <div class="name">
                        ${schoolName}
                    </div>

                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter3Path}/footerImg.png"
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
    <!--Page 13 Ends Here-->

    <!--Page 14-->
    <div class="pageWrapper">
        <div class="page">

            <div class="sixthPageFlex">
                <div class="sixthPageHeader">
                    <div style="text-align: center; font-size: 1.7rem;">
                        How do you handle setbacks or failures in your academic journey (specifically 9th grade so far?
                        <br />
                        Here's what they shared

                    </div>
                </div>

                <div class="centralFlex">

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/4.png"
                            width="90%">

                        <div style="font-weight: bold;">Feel defeated

                        </div>
                        <div style="font-weight: bold;">

                            & gives up
                        </div>


                        <div style="font-weight: bold;">${weekTwelveQ5OptionOne}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/5.png"
                            width="90%">

                        <div style="font-weight: bold;">Gets upset but
                        </div>
                        <div style="font-weight: bold;">
                            tries again
                        </div>

                        <div style="font-weight: bold;">${weekTwelveQ5OptionTwo}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/6.png"
                            width="90%">

                        <div style="font-weight: bold;">Reflect & learn
                        </div>
                        <div style="font-weight: bold;">
                            from mistakes
                        </div>

                        <div style="font-weight: bold;">${weekTwelveQ5OptionThree}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/7.png"
                            width="90%">


                        <div style="font-weight: bold;">Motivation to
                        </div>
                        <div style="font-weight: bold;">
                            work harder
                        </div>
                        <div style="font-weight: bold;">${weekTwelveQ5OptionFour}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/8.png"
                            width="90%">

                        <div style="font-weight: bold;">See Failure as
                        </div>
                        <div style="font-weight: bold;">
                            Opportunity
                        </div>
                        <div style="font-weight: bold;">${weekTwelveQ5OptionFive}% of Students</div>

                    </div>

                </div>

                <div class="mainFooter">

                    <div class="name">
                        ${schoolName}
                    </div>

                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter3Path}/footerImg.png"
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


    <!--Page 15-->
    <div class="pageWrapper">
        <div class="page">

            <div class="fifteenthPageFlex">
                <div>
                    <p>
                        TIME
                        <br />
                        MANAGEMENT
                        <br />
                    </p>
                </div>
                <div>
                    <img src="${globalImageChapter3Path}/9.png"
                        width="100%" />
                </div>
            </div>


        </div>

    </div>
    <!--Page 15 Ends Here-->

    <!--Page 16-->
    <div class="pageWrapper">
        <div class="page">

            <div class="fifteenthPageFlex">
                <div>
                    <p style="font-size: 1.5rem;">
                        Teaching 9th graders the importance of time management equips them with a skill that shapes
                        their success in school and life. By learning to prioritize, set goals, and avoid
                        procrastination, they gain control, reduce stress, and build habits that foster confidence and
                        discipline. These skills not only improve academic performance but also prepare them for future
                        challenges, helping them turn their time into an investment in their dreams and goals. Time
                        management isn’t just about staying on track—it’s about creating a foundation for a successful
                        and fulfilling journey.

                    </p>
                </div>
                <div>
                    <img src="${globalImageChapter3Path}/9.png"
                        width="100%" />
                </div>
            </div>


        </div>

    </div>
    <!--Page 16 Ends Here-->

    <!--Page 17-->
    <div class="pageWrapper">
        <div class="page">

            <div class="sixthPageFlex">
                <div class="sixthPageHeader">
                    <div style="text-align: center; font-size: 1.7rem;">
                        How certain are your students feeling about their ability to manage their time effectively?
                        <br />
                        We asked students to reflect on where they fall on a scale from 1 – 5
                        <br />
                        Here's what they shared

                    </div>
                </div>

                <div class="centralFlex">

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 5.png"
                            width="90%">

                        <div style="font-weight: bold;">Not at all
                        </div>

                        <div style="font-weight: bold;">${weekThirteenAndFourteenQ1OptionOne}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 6.png"
                            width="90%">

                        <div style="font-weight: bold;">Somewhat
                        </div>
                        <div style="font-weight: bold;">${weekThirteenAndFourteenQ1OptionTwo}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 7.png"
                            width="90%">

                        <div style="font-weight: bold;">Moderately

                        </div>
                        <div style="font-weight: bold;">${weekThirteenAndFourteenQ1OptionThree}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 8.png"
                            width="90%">


                        <div style="font-weight: bold;">Very Well

                        </div>

                        <div style="font-weight: bold;">${weekThirteenAndFourteenQ1OptionFour}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 9.png"
                            width="90%">

                        <div style="font-weight: bold;">Exceptionally
                        </div>

                        <div style="font-weight: bold;">${weekThirteenAndFourteenQ1OptionFive}% of Students</div>

                    </div>

                </div>

                <div class="mainFooter">

                    <div class="name">
                        ${schoolName}
                    </div>

                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter3Path}/footerImg.png"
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
    <!--Page 17 Ends Here-->

    <!--Page 18-->
    <div class="pageWrapper">
        <div class="page">

            <div class="sixthPageFlex">
                <div class="sixthPageHeader">
                    <div style="text-align: center; font-size: 1.7rem;">
                        When faced with multiple tasks, how do you typically prioritize them?
                        <br />
                        We asked students to reflect on the question above
                        <br />
                        Here's what they shared


                    </div>
                </div>

                <div class="centralFlex">

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 5.png"
                            width="90%">

                        <div style="font-weight: bold;">I struggle to
                        </div>
                        <div style="font-weight: bold;">prioritize
                        </div>


                        <div style="font-weight: bold;">${weekThirteenAndFourteenQ3OptionOne}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 6.png"
                            width="90%">


                        <div style="font-weight: bold;">Prioritize based
                        </div>
                        <div style="font-weight: bold;">on importance
                        </div>

                        <div style="font-weight: bold;">${weekThirteenAndFourteenQ3OptionTwo}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 7.png"
                            width="90%">
                        <div style="font-weight: bold;">Prioritize based
                        </div>
                        <div style="font-weight: bold;">on what I enjoy
                        </div>
                        <div style="font-weight: bold;">${weekThirteenAndFourteenQ3OptionThree}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 8.png"
                            width="90%">

                        <div style="font-weight: bold;">Prioritize based
                        </div>
                        <div style="font-weight: bold;">on my friends
                        </div>

                        <div style="font-weight: bold;">${weekThirteenAndFourteenQ3OptionFour}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter3Path}/Copy of 9.png"
                            width="90%">

                        <div style="font-weight: bold;">Prioritize based
                        </div>
                        <div style="font-weight: bold;">on due dates

                        </div>
                        <div style="font-weight: bold;">${weekThirteenAndFourteenQ3OptionFive}% of Students</div>

                    </div>

                </div>

                <div class="mainFooter">

                    <div class="name">
                        ${schoolName}
                    </div>

                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter3Path}/footerImg.png"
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
    <!--Page 18 Ends Here-->

    <!--Page 19 -->
    <div class="pageWrapper">
        <div class="page">

            <div class="eighteenthPageFlex">



                <div style="font-size: x-large; font-weight: bold;">
                    Here’s how your students rate their overall
                    experience within their first
                    <span style="color: green;">90</span> days in high school:
                </div>


                <img src="${globalImageChapter3Path}/8 (1).png" width="50%" />

                <div class="studentReview">
                    <div class="eachReview">
                        <div>POOR</div>
                        <div>${weekThirteenAndFourteenQ8OptionOne}% FOR ANSWER A</div>
                    </div>

                    <div class="eachReview">
                        <div>BELOW AVERAGE</div>
                        <div>${weekThirteenAndFourteenQ8OptionTwo}% FOR ANSWER B</div>
                    </div>

                    <div class="eachReview">
                        <div> AVERAGE </div>
                        <div>${weekThirteenAndFourteenQ8OptionThree}% FOR ANSWER C</div>
                    </div>

                    <div class="eachReview">
                        <div> ABOVE AVERAGE </div>
                        <div>${weekThirteenAndFourteenQ8OptionFour}% FOR ANSWER D</div>
                    </div>

                    <div class="eachReview">
                        <div> EXCELLENT</div>
                        <div>${weekThirteenAndFourteenQ8OptionFive}% FOR ANSWER E</div>
                    </div>


                </div>

                <div class="mainFooter">
                    <div class="name">
                        ${schoolName} | TEACHER NAME
                    </div>
                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter3Path}/footerImg.png"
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
    <!--Page 19 Ends Here-->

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

                            </div>
                        </div>
                    </div>
                    <div class="nineteenthPageFlex_Div_1">
                        <img src="${globalImageChapter3Path}/10.png"
                            width="100%" />

                    </div>
                </div>

                <div class="mainFooter">
                    <div class="name">
                        ${schoolName} | TEACHER NAME
                    </div>
                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter3Path}/footerImg.png"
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
