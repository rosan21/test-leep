// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter2 } from "../../../../../modules/report/grade9/types";

// ============================================================================
// STYLE IMPORTS
// ============================================================================
import { chapterTwoStyles } from "../../../../styles/grades/grade9/chapter2.style";

// ============================================================================
// CONSTANTS IMPORTS
// ============================================================================
import { GLOBAL_IMAGE_CHAPTER_TWO_PATH } from "../../../../../modules/report/grade9/utils/constants";

/**
 * Generates the HTML template for Chapter 2 report
 *
 * @param {IFinalResponseChapter2} params - The parameters containing chapter data
 * @param {function} generateFooter - Function to generate the footer content
 * @return {string} - The complete HTML template as a string
 */
export const getChapterTwoHtmlTemplate = (
  params: IFinalResponseChapter2,
  generateFooter: (schoolName?: string, teacherName?: string) => string,
): string => {
  const {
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
    ${chapterTwoStyles}
</style>

<body>
    <!--Page 1-->
    <div class="pageWrapper">
        <div class="page"> <!--Page-->
            <div class="page_div">
                <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/1.png" width="50%">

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
                <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/2.png"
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
                <div> Chapter1 - INTRODUCTION TOWARDS GREATNESS</div>

                <div class="page3Items">
                    <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/3.png"
                        width="33.33%">

                    <div class="workshops">

                        <div class="unitWorkshop">
                            <div class="workshopTitle">
                                <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/diamond.png">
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
                                <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/diamond.png">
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
                                <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/diamond.png">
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
                                <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/diamond.png">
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
                                <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/diamond.png">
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
                                <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/diamond.png">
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
                        Mindset Check: Where Do
                        <br />
                        Your Students Fall on the
                        <br />
                        Scale?
                    </p>
                </div>
                <div>
                    <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/4.png"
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
                    <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/4.png"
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
                        <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/5.png"
                            width="90%">

                        <div style="font-weight: bold;">NOT AT ALL (1)</div>
                        <div style="font-weight: bold;">${weekFiveQ1OptionOne}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/6.png"
                            width="90%">

                        <div style="font-weight: bold;">SLIGHTLY (2)
                        </div>
                        <div style="font-weight: bold;">${weekFiveQ1OptionTwo}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/7.png"
                            width="90%">

                        <div style="font-weight: bold;">INDIFFERENT (3)
                        </div>
                        <div style="font-weight: bold;">${weekFiveQ1OptionThree}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/8.png"
                            width="90%">

                        <div style="font-weight: bold;">QUITE A BIT (4)
                        </div>
                        <div style="font-weight: bold;">${weekFiveQ1OptionFour}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/9.png"
                            width="90%">

                        <div style="font-weight: bold;">COMPLETELY (5)
                        </div>
                        <div style="font-weight: bold;">${weekFiveQ1OptionFive}%</div>

                    </div>
                </div>
               ${generateFooter(schoolName)}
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
                        <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/10.png"
                            width="90%">

                        <div style="font-weight: bold;">GIVE UP</div>
                        <p style="text-align: center;">
                            I tend to give up when I face setbacks
                        </p>
                        <div style="font-weight: bold;">${weekFiveQ2OptionOne}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/11.png"
                            width="90%">
                        <div style="font-weight: bold;">DEMOTIVATING
                        </div>
                        <p style="text-align: center;">
                            I find setbacks frustrating and demotivating.
                        </p>
                        <div style="font-weight: bold;">${weekFiveQ2OptionTwo}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/12.png"
                            width="90%">

                        <div style="font-weight: bold;">INDIFFERENT</div>
                        <p style="text-align: center;">
                            I am neutral in my feelings around setbacks

                        </p>
                        <div style="font-weight: bold;">${weekFiveQ2OptionThree}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/13.png"
                            width="90%">

                        <div style="font-weight: bold;">TRY TO BE POSITIVE</div>
                        <p style="text-align: center;">
                            I try to stay positive, but setbacks can be discouraging ​

                        </p>
                        <div style="font-weight: bold;">${weekFiveQ2OptionFour}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/14.png"
                            width="90%">

                        <div style="font-weight: bold;">LEARN AND GROW</div>
                        <p style="text-align: center;">
                            I see setbacks as opportunities to learn and grow ​

                        </p>
                        <div style="font-weight: bold;">${weekFiveQ2OptionFive}%</div>

                    </div>

                </div>
                ${generateFooter(schoolName)}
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
                    <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/15.png"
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
                <h2>HERE'S WHAT YOUR STUDENTS ARE SAYING ABOUT HOW THEY PLAN TO GET INVOLVED IN THEIR NEW HIGH
                    SCHOOL
                </h2>
                <div class="thirteenthPageFlex_Div">
                    <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/16.png"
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
                ${generateFooter(schoolName)}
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
                    <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/17.png"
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
                        <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/18.png"
                            width="100%" />
                    </div>
                </div>
                ${generateFooter(schoolName)}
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
                    <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/19.png"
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
                        <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/10.png"
                            width="90%">

                        <div style="font-weight: bold;">NO, NOT REALLY ​
                        </div>
                        <div style="font-weight: bold;">${weekNineQ2OptionOne}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/11.png"
                            width="90%">
                        <div style="font-weight: bold;">BELOW AVERAGE
                        </div>
                        <div style="font-weight: bold;">${weekNineQ2OptionTwo}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/12.png"
                            width="90%">

                        <div style="font-weight: bold;">AVERAGE
                        </div>
                        <div style="font-weight: bold;">${weekNineQ2OptionThree}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/13.png"
                            width="90%">

                        <div style="font-weight: bold;">YES, ABOVE AVERAGE
                        </div>
                        <div style="font-weight: bold;">${weekNineQ2OptionFour}%</div>

                    </div>

                    <div class="centralItem">
                        <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/14.png"
                            width="90%">

                        <div style="font-weight: bold;">DEFINITELY CLEAR
                        </div>
                        <div style="font-weight: bold;">${weekNineQ2OptionFive}%</div>
                    </div>
                </div>
                ${generateFooter(schoolName)}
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

                <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/p4.png" width="100%">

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

                ${generateFooter(schoolName)}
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
                        <img src="${GLOBAL_IMAGE_CHAPTER_TWO_PATH}/20.png"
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
                ${generateFooter(schoolName)}
            </div>
        </div>
    </div>
    <!--Page 15 Ends Here-->
</body>
</html>
`;
};
