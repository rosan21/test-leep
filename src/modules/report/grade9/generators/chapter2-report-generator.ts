// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter2 } from "../types";

/**
 * Generates the HTML document for Chapter 2 of the report.
 * @param params Object containing all the necessary data for the report.
 * @returns HTML string representing the complete report.
 */
export const chapterTwoDocumentGenerator = ({
  year,
  schoolName,
  weekFiveQ1OptionOne,
  weekFiveQ1OptionTwo,
  weekFiveQ1OptionThree,
  weekFiveQ1OptionFour,
  weekFiveQ1OptionFive,
  weekFiveQ2OptionOne,
  weekFiveQ2OptionTwo,
  weekFiveQ2OptionThree,
  weekFiveQ2OptionFour,
  weekFiveQ2OptionFive,
  weekSixQ1MostResponse,
  weekSixQ1MostResponsePercentage,
  weekSixQ2MostResponse,
  weekSixQ2MostResponsePercentage,
  uncommitted,
  notSure,
  committed,
  weekEightQ1TotalPercentage,
  weekEightQ2TotalPercentage,
  weekEightQ6TotalPercentage,
  weekNineQ2OptionOne,
  weekNineQ2OptionTwo,
  weekNineQ2OptionThree,
  weekNineQ2OptionFour,
  weekNineQ2OptionFive,
  weekNineQ7OptionOne,
  weekNineQ7OptionTwo,
  weekNineQ7OptionThree,
  weekNineQ7OptionFour,
  weekNineQ7OptionFive,
  recommendationOne,
  recommendationTwo,
  recommendationThree,
}: IFinalResponseChapter2): string => {
  const globalImageChapter2Path = `${process.env.AWS_BUCKET_ASSET_BASE_URL}/data_report/chapter-2`;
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
</style>

<body>
    <!--Page 1-->
    <div class="pageWrapper">
        <div class="page"> <!--Page-->
            <div class="page_div">
                <img src="${globalImageChapter2Path}/1.png" width="50%">

                <div class="data_div">

                    <div class="data_div_top">
                        <h1>CHAPTER 2 REPORT</h1>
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
        <div style="margin-top: 1.7rem;" class="page">
            <div class="secondPageFlex">
                <img src="${globalImageChapter2Path}/2.png"
                    style="width: 50%;height: 80%;">

                <div class="secondPageData">
                    <h2> STUDENT LEEP EXPERIENCE BY GRADE </h2>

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

                    <div class="dataItems">
                        <div class="footer">
                            <div>
                                <img id="footerImage"
                                    src="${globalImageChapter2Path}/footerImg.png"
                                    alt="Leep" width="40%">
                            </div>
                            <div class="footerText">
                                <span>POWERED BY</span>
                                <span>OPEN MY NETWORK</span>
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
                    <img src="${globalImageChapter2Path}/3.png"
                        width="33.33%">

                    <div class="workshops">

                        <div class="unitWorkshop">
                            <div class="workshopTitle">
                                <img src="${globalImageChapter2Path}/diamond.png">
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
                                <img src="${globalImageChapter2Path}/diamond.png">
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
                                <img src="${globalImageChapter2Path}/diamond.png">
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
                                <img src="${globalImageChapter2Path}/diamond.png">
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
                                <img src="${globalImageChapter2Path}/diamond.png">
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
                                <img src="${globalImageChapter2Path}/diamond.png">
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
                        <img src="${globalImageChapter2Path}/footerImg.png" width="30%">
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
                        Mindset Check: Where Do
                        <br />
                        Your Students Fall on the
                        <br />
                        Scale?
                    </p>
                </div>
                <div>
                    <img src="${globalImageChapter2Path}/4.png"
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
                    <p>
                        Students explored the key differences<br /> between a growth mindset and a fixed
                        <br />
                        mindset.
                    </p>
                    <p>
                        A growth mindset is the belief that
                        <br />
                        abilities and intelligence can develop <br />
                        through hard work,
                        learning, and
                        <br />
                        persistence.
                    </p>
                    <p>

                        In contrast, a fixed mindset is the belief
                        <br />
                        that talents and intelligence are static,
                        <br />
                        meaning
                        they cannot change much.
                    </p>


                </div>
                <div>
                    <img src="${globalImageChapter2Path}/4.png"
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
                    <div style="text-align: center; font-size: large;">
                        ON A SCALE OF 1 TO 5, HOW MUCH DO YOUR STUDENTS BELIEVE THEY CAN IMPROVE THEIR ABILITIES AND
                        INTELLIGENCE THROUGH EFFORT?

                    </div>
                </div>

                <div class="centralFlex">

                    <div class="centralItem">
                        <img src="${globalImageChapter2Path}/5.png"
                            width="90%">

                        <div style="font-weight: bold;">NOT AT ALL (1)</div>
                        <div style="font-weight: bold;">${weekFiveQ1OptionOne}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter2Path}/6.png"
                            width="90%">

                        <div style="font-weight: bold;">SLIGHTLY (2)
                        </div>
                        <div style="font-weight: bold;">${weekFiveQ1OptionTwo}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter2Path}/7.png"
                            width="90%">

                        <div style="font-weight: bold;">INDIFFERENT (3)
                        </div>
                        <div style="font-weight: bold;">${weekFiveQ1OptionThree}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter2Path}/8.png"
                            width="90%">

                        <div style="font-weight: bold;">QUITE A BIT (4)
                        </div>
                        <div style="font-weight: bold;">${weekFiveQ1OptionFour}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter2Path}/9.png"
                            width="90%">

                        <div style="font-weight: bold;">COMPLETELY (5)
                        </div>
                        <div style="font-weight: bold;">${weekFiveQ1OptionFive}%</div>

                    </div>

                </div>

                <div class="mainFooter">

                    <div class="name">
                        ${schoolName}
                    </div>

                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter2Path}/footerImg.png"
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


    <!--Page 7-->
    <div class="pageWrapper">
        <div class="page">

            <div class="seventhPageFlex">
                <div style="font-size: large; font-weight: bold;">
                    HOW DO YOUR STUDENTS FEEL ABOUT FACING SETBACKS AND FAILURES IN THEIR ACADEMIC OR PERSONAL LIFE?

                </div>

                <div class="centralFlex">

                    <div class="centralItem">
                        <img src="${globalImageChapter2Path}/10.png"
                            width="90%">

                        <div style="font-weight: bold;">GIVE UP</div>
                        <p style="text-align: center;">
                            I tend to give up when I face setbacks
                        </p>
                        <div style="font-weight: bold;">${weekFiveQ2OptionOne}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter2Path}/11.png"
                            width="90%">
                        <div style="font-weight: bold;">DEMOTIVATING
                        </div>
                        <p style="text-align: center;">
                            I find setbacks frustrating and demotivating.
                        </p>
                        <div style="font-weight: bold;">${weekFiveQ2OptionTwo}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter2Path}/12.png"
                            width="90%">

                        <div style="font-weight: bold;">INDIFFERENT</div>
                        <p style="text-align: center;">
                            I am neutral in my feelings around setbacks

                        </p>
                        <div style="font-weight: bold;">${weekFiveQ2OptionThree}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter2Path}/13.png"
                            width="90%">

                        <div style="font-weight: bold;">TRY TO BE POSITIVE</div>
                        <p style="text-align: center;">
                            I try to stay positive, but setbacks can be discouraging ​

                        </p>
                        <div style="font-weight: bold;">${weekFiveQ2OptionFour}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter2Path}/14.png"
                            width="90%">

                        <div style="font-weight: bold;">LEARN AND GROW</div>
                        <p style="text-align: center;">
                            I see setbacks as opportunities to learn and grow ​

                        </p>
                        <div style="font-weight: bold;">${weekFiveQ2OptionFive}%</div>

                    </div>

                </div>


                <div class="mainFooter">

                    <div class="name">
                        ${schoolName} | TEACHER NAME
                    </div>

                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter2Path}/footerImg.png"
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

            <div class="fourthPageFlex">
                <div>
                    <p style="font-size: 3rem;">
                        How are your
                        <br />
                        students
                        <br />
                        planning to get
                        <br />
                        involved?
                    </p>
                </div>
                <div>
                    <img src="${globalImageChapter2Path}/15.png"
                        width="100%" />
                </div>
            </div>


        </div>

    </div>
    <!--Page 8 Ends Here-->

    <!--Page 9-->
    <div class="pageWrapper">
        <div class="page">
            <div class="thirteenthPageFlex">
                <h2>HERE’S WHAT YOUR STUDENTS ARE SAYING ABOUT HOW THEY PLAN TO GET INVOLVED IN THEIR NEW HIGH
                    SCHOOL
                </h2>
                <div class="thirteenthPageFlex_Div">
                    <img src="${globalImageChapter2Path}/16.png"
                        width="50%" />
                    <div>
                        <p style="font-size: 1.5rem;">
                            Which activities are you most worried about
                            <br />
                            plugging into high school?
                        </p>
                        <p>
                            ${weekSixQ1MostResponse} WITH ${weekSixQ1MostResponsePercentage}%
                        </p>
                        <p style="font-size: 1.5rem;">
                            Which activities are you most excited to get involved in?
                        </p>
                        <p>
                            ${weekSixQ2MostResponse} WITH ${weekSixQ2MostResponsePercentage}%
                        </p>
                        <p style="font-size: 1.5rem;">
                            How determined are you to finish high school and earn your diploma?
                        </p>
                        <p>
                            Uncommitted : ${uncommitted}% <br>
                            Not Sure How Committed : ${notSure}% <br>
                            Committed : ${committed}% <br>
                        </p>
                    </div>
                </div>
                <div class="mainFooter">
                    <div class="name">
                        ${schoolName} | TEACHER NAME
                    </div>
                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter2Path}/footerImg.png"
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

            <div class="fourthPageFlex">
                <div style="display: flex;flex-direction: column;">
                    <h1>The Goal
                    </h1>
                    <p style="font-size: 1.5rem;">
                        Build a dynamic High School Portfolio starting in 9th grade, showcasing achievements, skills,
                        and experiences that set your students up for success in college, career, and beyond
                    </p>
                    <p style="font-size: 1.5rem;">

                        First Milestone 9th Grade
                    </p>

                    <p style="font-size: 1.5rem;">
                        Set the foundation by exploring interests, setting academic and personal goals, and starting to
                        document achievements, projects, and extracurricular activities.


                    </p>
                </div>
                <div>
                    <img src="${globalImageChapter2Path}/17.png"
                        width="100%" />
                </div>

            </div>


        </div>

    </div>
    <!--Page 10 Ends Here-->



    <!--Page 11 -->
    <div class="pageWrapper">
        <div class="page">
            <div>
                <div style="display: flex;justify-content: center;">

                    <h1>HIGH SCHOOL PORTFOLIO
                    </h1>
                </div>
                <div class="fourthPageFlex">
                    <div>
                        <ol>
                            <li>
                                <p style="font-size: 1rem;">
                                    QUESTION 1
                                    <br />
                                    Percentage ${weekEightQ1TotalPercentage} of students who have better understanding
                                    of importance of high
                                    school
                                    portfolio (total from C – E)
                                </p>
                            </li>
                            <br />
                            <li>
                                <p style="font-size: 1rem;">
                                    QUESTION 2
                                    <br />
                                    Percentage ${weekEightQ2TotalPercentage} of students who feel better prepared in
                                    creating a high school
                                    portfolio (total from C – E)
                                </p>
                            </li>
                            <br />
                            <li>
                                <p style="font-size: 1rem;">
                                    QUESTION 3
                                    <br />
                                    Percentage ${weekEightQ6TotalPercentage} of students who would like more time and
                                    guidance building their
                                    Portfolio? (total from A – C)

                                </p>
                            </li>

                        </ol>
                    </div>
                    <div>
                        <img src="${globalImageChapter2Path}/18.png"
                            width="100%" />
                    </div>


                </div>
                <div class="mainFooter">
                    <div class="name">
                        ${schoolName} | TEACHER NAME
                    </div>
                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter2Path}/footerImg.png"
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
    <!--Page 11 Ends Here-->


    <!--Page 12 -->
    <div class="pageWrapper">
        <div class="page">

            <div class="fourthPageFlex">
                <div>
                    <p style="font-size: 3rem;">
                        HIGH SCHOOL
                        <br />
                        COMMUNITY
                        <br />
                    </p>
                </div>
                <div>
                    <img src="${globalImageChapter2Path}/19.png"
                        width="100%" />
                </div>
            </div>


        </div>

    </div>
    <!--Page 12 Ends Here-->

    <!--Page 13-->
    <div class="pageWrapper">
        <div class="page">

            <div class="seventhPageFlex">
                <div style="font-size: large; font-weight: bold;">
                    ARE YOUR STUDENTS AWARE OF THE RESOURCES AT YOUR SCHOOL TO SUPPORT THEIR STUDENT JOURNEY


                </div>

                <div class="centralFlex">

                    <div class="centralItem">
                        <img src="${globalImageChapter2Path}/10.png"
                            width="90%">

                        <div style="font-weight: bold;">NO, NOT REALLY ​
                        </div>
                        <div style="font-weight: bold;">${weekNineQ2OptionOne}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter2Path}/11.png"
                            width="90%">
                        <div style="font-weight: bold;">BELOW AVERAGE
                        </div>
                        <div style="font-weight: bold;">${weekNineQ2OptionTwo}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter2Path}/12.png"
                            width="90%">

                        <div style="font-weight: bold;">AVERAGE
                        </div>
                        <div style="font-weight: bold;">${weekNineQ2OptionThree}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter2Path}/13.png"
                            width="90%">

                        <div style="font-weight: bold;">YES, ABOVE AVERAGE
                        </div>
                        <div style="font-weight: bold;">${weekNineQ2OptionFour}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${globalImageChapter2Path}/14.png"
                            width="90%">

                        <div style="font-weight: bold;">DEFINITELY CLEAR
                        </div>
                        <div style="font-weight: bold;">${weekNineQ2OptionFive}%</div>

                    </div>

                </div>


                <div class="mainFooter">

                    <div class="name">
                        ${schoolName} | TEACHER NAME
                    </div>

                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter2Path}/footerImg.png"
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

            <div class="eighteenthPageFlex">



                <div style="font-size: x-large; font-weight: bold;"> Here’s how your students rate their overall
                    experience within their first <span style="color: green;">60</span> days in high school:</div>


                <img src="${globalImageChapter2Path}/p4.png" width="100%">

                <div class="studentReview">
                    <div class="eachReview">
                        <div>POOR</div>
                        <div>${weekNineQ7OptionOne}% FOR ANSWER A</div>
                    </div>

                    <div class="eachReview">
                        <div>BELOW AVERAGE</div>
                        <div>${weekNineQ7OptionTwo}% FOR ANSWER B</div>
                    </div>

                    <div class="eachReview">
                        <div> AVERAGE </div>
                        <div>${weekNineQ7OptionThree}% FOR ANSWER C</div>
                    </div>

                    <div class="eachReview">
                        <div> ABOVE AVERAGE </div>
                        <div>${weekNineQ7OptionFour}% FOR ANSWER D</div>
                    </div>

                    <div class="eachReview">
                        <div> EXCELLENT</div>
                        <div>${weekNineQ7OptionFive}% FOR ANSWER E</div>
                    </div>


                </div>

                <div class="mainFooter">
                    <div class="name">
                        ${schoolName} | TEACHER NAME
                    </div>
                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter2Path}/footerImg.png"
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

    <!--Page 15 -->
    <div class="pageWrapper">
        <div class="page">
            <div class="nineteenthPageFlex">

                <div class="nineteenthPageFlex_Div">

                    <div class="nineteenthPageFlex_Div_1">
                        <img src="${globalImageChapter2Path}/20.png"
                            width="100%" />

                    </div>
                    <div class="nineteenthPageFlex_Div_2">
                        <h1>
                            CHAPTER TITLE SUMMARY
                        </h1>

                        <p>
                            Green marketing is a practice whereby companies seek to go above and
                            beyond traditional
                            <br />
                            marketing by promoting environmental core values in the hope that
                            consumers will associate
                            these values with their company or brand. Engaging in these sustainable activities can lead
                            to
                            <br />
                            creating a new product line that caters to a new target market.

                        </p>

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
                </div>

                <div class="mainFooter">
                    <div class="name">
                        ${schoolName} | TEACHER NAME
                    </div>
                    <div class="photoText"
                        style="display: flex; flex-direction: row; justify-content: center; align-items: center;">
                        <img src="${globalImageChapter2Path}/footerImg.png"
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
    <!--Page 15 Ends Here-->



</body>

</html>
`;
};
