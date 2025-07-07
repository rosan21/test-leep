// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter4 } from "../../../../../modules/report/grade9/types";

// ============================================================================
// STYLE IMPORTS
// ============================================================================
import { chapterFourStyles } from "../../../../styles/grades/grade9/chapter4.style";

// ============================================================================
// CONSTANTS IMPORTS
// ============================================================================
import { GLOBAL_IMAGE_CHAPTER_FOUR_PATH } from "../../../../../modules/report/grade9/utils/constants";

/**
 * Generates the HTML template for Chapter 4 of the report.
 *
 * @param {IFinalResponseChapter4} params - Object containing all the necessary data for the report.
 * @param {Function} generateFooter - Function to generate the footer HTML.
 * @returns {string} - HTML string representing the complete report.
 */
export const getChapterFourHtmlTemplate = (
  params: IFinalResponseChapter4,
  generateFooter: (schoolName?: string, teacherName?: string) => string,
): string => {
  const {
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
  } = params;

  return `
  <!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PPT to PDF</title>
</head>
<style>
    ${chapterFourStyles}
</style>

<body>
    <!--Page 1-->
    <div class="pageWrapper">
        <div class="page"> <!--Page-->
            <div class="page_div">
                <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 1.png"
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
                <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 2.png"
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
                    ${generateFooter(schoolName)}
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
                    <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 3.png"
                        width="33.33%">

                    <div class="workshops">

                        <div class="unitWorkshop">
                            <div class="workshopTitle">
                                <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/1 (1).png"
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
                                <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/1 (1).png"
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
                                <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/1 (1).png"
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
                                <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/1 (1).png"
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
                                <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/1 (1).png"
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
                                <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/1 (1).png"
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
                ${generateFooter(schoolName)}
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
                    <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/3.png"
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
                    <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Untitled design.png"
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
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 5.png"
                            width="90%">

                        <div style="font-weight: bold;">Not at all
                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ1OptionOne}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 6.png"
                            width="90%">

                        <div style="font-weight: bold;">Somewhat
                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ1OptionTwo}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 7.png"
                            width="90%">

                        <div style="font-weight: bold;">Neutral
                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ1OptionThree}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 8.png"
                            width="90%">

                        <div style="font-weight: bold;">Fairly Confident
                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ1OptionFour}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 9.png"
                            width="90%">

                        <div style="font-weight: bold;">Extremely

                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ1OptionFive}% of Students</div>

                    </div>

                </div>

                ${generateFooter(schoolName)}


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
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 9.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Love them!
                            <br />
                            Always excited

                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ5OptionOne}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 8.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Mostly but
                            <br />
                            sometimes stressful
                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ5OptionTwo}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 7.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Neutral
                            <br />
                            Depends on project
                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ5OptionThree}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 6.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Dislike, find them
                            <br />
                            tedious
                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ5OptionFour}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 5.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Hate them,
                            <br />
                            always stressful
                        </div>
                        <div style="font-weight: bold;">${weekFifteenQ5OptionFive}% of Students</div>
                    </div>
                </div>
                ${generateFooter(schoolName)}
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
                    <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/2.png"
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
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 9.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Not at all


                        </div>
                        <div style="font-weight: bold;">${weekSeventeenQ1OptionOne}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 8.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Somewhat

                        </div>
                        <div style="font-weight: bold;">${weekSeventeenQ1OptionTwo}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 7.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Moderately

                        </div>
                        <div style="font-weight: bold;">${weekSeventeenQ1OptionThree}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 6.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">A Great Extent

                        </div>
                        <div style="font-weight: bold;">${weekSeventeenQ1OptionFour}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 5.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Significantly
                        </div>
                        <div style="font-weight: bold;">${weekSeventeenQ1OptionFive}% of Students</div>

                    </div>

                </div>

                ${generateFooter(schoolName)}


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
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 9.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Poorly

                        </div>
                        <div style="font-weight: bold;">${weekSixteenQ2OptionOne}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 8.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Not Very Well
                        </div>
                        <div style="font-weight: bold;">${weekSixteenQ2OptionTwo}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 7.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Moderately
                        </div>
                        <div style="font-weight: bold;">${weekSixteenQ2OptionThree}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 6.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Well
                        </div>
                        <div style="font-weight: bold;">${weekSixteenQ2OptionFour}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 5.png"
                            width="90%">

                        <div style="font-weight: bold;text-align: center;">Extremely
                        </div>
                        <div style="font-weight: bold;">${weekSixteenQ2OptionFive}% of Students</div>

                    </div>

                </div>

                ${generateFooter(schoolName)}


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
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 5.png"
                            width="90%">

                        <div style="font-weight: bold;">Not Motivated

                        </div>
                        <div>1</div>
                        <div style="font-weight: bold;">${weekSeventeenQ3OptionOne}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 6.png"
                            width="90%">

                        <div style="font-weight: bold;">Somewhat
                        </div>
                        <div>2</div>
                        <div style="font-weight: bold;">${weekSeventeenQ3OptionTwo}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 7.png"
                            width="90%">

                        <div style="font-weight: bold;">Neutral
                        </div>
                        <div>3</div>
                        <div style="font-weight: bold;">${weekSeventeenQ3OptionThree}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 8.png"
                            width="90%">

                        <div style="font-weight: bold;">Fairly Confident
                        </div>
                        <div>4</div>
                        <div style="font-weight: bold;">${weekSeventeenQ3OptionFour}% of Students</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 9.png"
                            width="90%">

                        <div style="font-weight: bold;">Extremely
                        </div>
                        <div>5</div>
                        <div style="font-weight: bold;">${weekSeventeenQ3OptionFive}% of Students</div>

                    </div>

                </div>

                ${generateFooter(schoolName)}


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
                    <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/3.png"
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


                <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/8.png" width="50%">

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
                ${generateFooter(schoolName)}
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
                        <img src="${GLOBAL_IMAGE_CHAPTER_FOUR_PATH}/Copy of 10.png"
                            width="80%" />

                    </div>
                </div>

                ${generateFooter(schoolName)}
            </div>


        </div>

    </div>
    <!--Page 20 Ends Here-->



</body>

</html>
  
  `;
};
