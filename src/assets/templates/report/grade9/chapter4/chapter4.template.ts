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
import { FOOTER_IMAGE_PATH } from "../../../../../modules/report/utils/constants";
import { GRADE_9_CHAPTER_FOUR_IMAGE_PATH } from "../../../../../modules/report/grade9/utils/constants";

// ============================================================================
//  UTILITY IMPORTS
// ============================================================================
import meterImage from "../../../../../shared/utils/meter-image.util";
import renderSchoolInfo from "../../../../../shared/utils/render-school-info.util";

/**
 * Generates the HTML template for Chapter 4 of the report.
 *
 * @param {IFinalResponseChapter4} params - Object containing all the necessary data for the report.
 * @returns {string} - HTML string representing the complete report.
 */
export const getChapterFourHtmlTemplate = (params: IFinalResponseChapter4): string => {
  const {
    year,
    schoolName,
    teacherName,
    section,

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

  // Create an array for weekSixteenQ6 percentages
  const weekSixteenQ6 = [
    Number(weekSixteenQ6OptionOne),
    Number(weekSixteenQ6OptionTwo),
    Number(weekSixteenQ6OptionThree),
    Number(weekSixteenQ6OptionFour),
    Number(weekSixteenQ6OptionFive),
  ];

  const weekSixteenQ6meterImage = meterImage(weekSixteenQ6);

  return `
 <!DOCTYPE html>
<lang="en">

    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>LEEP Grade 9 Chapter 4 Report</title>

        <style>
           ${chapterFourStyles}
        </style>
    </head>

    <body>
        <!--Page 1-->
        <div class="page">
            <div class="page_div">
                <!-- Left side - Image -->
                <div class="image_container">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/school_community_image.webp"
                        alt="School community image" />
                </div>

                <!-- Right side - Content -->
                <div class="data_div">
                    <!-- School year at top right -->
                    <div class="school_year_top">SCHOOL YEAR ${year} | ${year + 1}</div>

                    <!-- Main title section -->
                    <div class="data_div_center">
                        <h1>
                            LEEP <span class="grade_highlight">9<sup>TH</sup></span> GRADE
                        </h1>
                        <h1>CHAPTER <span class="chapter_highlight">4</span> REPORT</h1>
                    </div>

                    <!-- School name at bottom -->
                    <div class="data_div_bottom">
                        <div class="school_name">
                            ${renderSchoolInfo(schoolName, teacherName, section)}
                        </div>
                    </div>
                </div>
            </div>

            <div class="logo_container">
                <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp"
                    alt="LEEP Logo" style="height: 40px; width: auto" />
                <div class="powered_by">
                    <div>POWERED BY</div>
                    <div style="font-weight: bold">OPEN MY NETWORK</div>
                </div>
            </div>
        </div>

        <!--Page 2-->
        <div class="page">
            <div class="secondPageFlex">
                <div class="image_section">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/students_with_leep_torch.webp"
                        alt="Students with LEEP torch" />
                </div>
                <div class="secondPageData">
                    <div class="page_title">
                        <h2>STUDENT LEEP EXPERIENCE BY GRADE</h2>
                    </div>

                    <div class="grade_section">
                        <div class="grade_header">
                            <div class="grade_number green">9TH</div>
                            <h3 class="phase_title green">ASSIMILATION PHASE & THEME</h3>
                        </div>
                        <div class="grade_description">
                            Designed to helps students create a plan to make their transition
                            from middle school to high school smooth and successful, giving
                            them the support and skills they need to start their journey
                            confidence!
                        </div>
                    </div>

                    <div class="grade_section">
                        <div class="grade_header">
                            <div class="grade_number orange">10TH</div>
                            <h3 class="phase_title orange">EXPLORATION PHASE & THEME</h3>
                        </div>
                        <div class="grade_description">
                            Designed to introduce, teach, and explore different types of
                            post-secondary options for students, helping them discover the
                            best paths for their future after high school.
                        </div>
                    </div>

                    <div class="grade_section">
                        <div class="grade_header">
                            <div class="grade_number green">11TH</div>
                            <h3 class="phase_title green">INTERACTION PHASE & THEME</h3>
                        </div>
                        <div class="grade_description">
                            Designed to boost students' preparation, engagement, and
                            confidence when interacting with colleges and employers, ensuring
                            they feel ready and self-assured as they explore future
                            opportunities.
                        </div>
                    </div>

                    <div class="grade_section">
                        <div class="grade_header">
                            <div class="grade_number blue">12TH</div>
                            <h3 class="phase_title blue">PREPARATION PHASE & THEME</h3>
                        </div>
                        <div class="grade_description">
                            Designed to help students create a clear plan of action for a
                            smooth transition from high school to their chosen post-secondary
                            options, ensuring they are well-prepared for the next chapter of
                            their journey.
                        </div>
                    </div>
                </div>
            </div>

            <div class="logo_container">
                <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp"
                    alt="LEEP Logo" style="height: 40px; width: auto" />
                <div class="powered_by">
                    <div>POWERED BY</div>
                    <div style="font-weight: bold">OPEN MY NETWORK</div>
                </div>
            </div>
        </div>

        <!--Page 3-->
        <div class="page3">
            <!-- Header -->
            <div class="header-page3">
                <h1>9<sup>TH</sup> GRADE DATA REPORT</h1>
                <p>Chapter 4 – BEYOND THE CLASSROOM: GUIDE TO PROJECT MANAGEMENT 101 </p>
            </div>

            <!-- Main Content -->
            <div class="content-page3">
                <!-- Left side illustration -->
                <div class="illustration-page3">
                    <img 
                        src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/educational_illustration_with_various_learning_icons.webp"
                        alt="Educational illustration with various learning icons" 
                    />
                </div>

                <!-- Right side workshops -->
                <div class="workshops-container-page3">
                    <div class="workshops-row-page3">
                        <!-- Left column -->
                        <div class="workshop-column-page3">
                            <div class="workshop-item-page3 workshop-01-page3">
                                <div class="workshop-header-page3">
                                    <div class="workshop-icon-page3"></div>
                                    <span class="workshop-number-page3">WORKSHOP 15</span>
                                </div>
                                <div class="workshop-title-page3">
                                    PROJECT MANAGEMENT 101: BEYOND THE CLASSROOM
                                </div>
                                <div class="workshop-description-page3">DESCRIPTION:<br>Introduces the essential
                                    concepts
                                    and skills you need to manage projects effectively making project management
                                    exciting
                                    and relatable
                                </div>
                            </div>

                            <div class="workshop-item-page3 workshop-02-page3">
                                <div class="workshop-header-page3">
                                    <div class="workshop-icon-page3"></div>
                                    <span class="workshop-number-page3">WORKSHOP 16</span>
                                </div>
                                <div class="workshop-title-page3">
                                    Understanding the What & How – Phases of Project Management
                                </div>
                                <div class="workshop-description-page3">DESCRIPTION: <br>Students will learn key tools
                                    and
                                    techniques to help them plan, organize, and carry out projects successfully.
                                </div>
                            </div>

                            <div class="workshop-item-page3 workshop-03-page3">
                                <div class="workshop-header-page3">
                                    <div class="workshop-icon-page3"></div>
                                    <span class="workshop-number-page3">WORKSHOP 17</span>
                                </div>
                                <div class="workshop-title-page3">
                                    Kickstart Success: Project Initiation
                                </div>
                                <div class="workshop-description-page3">DESCRIPTION: <br>Students will learn how to
                                    define
                                    project goals, objectives, and key people involved, emphasizing the value of setting
                                    SMART goals.
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <!-- Footer -->
            <div class="eighth-page-footer">
                <div class="eighth-page-school-info">
                    ${renderSchoolInfo(schoolName, teacherName, section)}
                </div>
                <div class="eighth-page-powered-by">
                    <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp"
                        alt="LEEP Logo" />
                    <div class="eighth-page-powered-by-text">
                        <div class="eighth-page-main-text">POWERED BY</div>
                        <div class="eighth-page-main-text">OPEN MY NETWORK</div>
                    </div>
                </div>
            </div>
        </div>

        <!--Page 4-->
        <div class="tenth-page">
            <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/students_studying.webp"
                alt="Students studying" class="tenth-page-background-image">
            <div class="tenth-page-content">
                <h1 class="tenth-page-main-title">
                    PROJECT MANAGEMENT 101 BEYOND THE CLASSROOM
                </h1>
            </div>
        </div>

        <!-- Page 5 -->
        <div class="page">
            <div class="page16-content">
                <div class="text-section">
                    <p class="main-text">
                        <span style="color: #3498db; font-size: 1.5rem;">Why Project Management Skills Matters for
                            Students
                            in School and Life</span><br>
                        Project management skills help students stay organized, meet deadlines, and work better in
                        teams—whether it's for a school project, a club event, or even planning your future. These
                        skills
                        aren’t just for the classroom; they’re life skills that prepare them for college, careers, and
                        personal success.
                        <br>Knowing how to set goals, manage time, solve problems, and communicate effectively makes it
                        easier to handle responsibilities, adapt to challenges, and stand out in any path you choose.
                    </p>
                </div>

                <div class="image-section">
                    <img 
                        src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/student_studying_with_time_management_focus.webp"
                        alt="Student studying with time management focus" 
                        class="main-image" 
                    />
                </div>
            </div>
        </div>

        <!-- Page 6 -->
        <div class="ch2p6-page-wrapper">
            <div class="ch2p6-header">
                How confident are your students in managing their projects?<br>
                We asked them to rate themselves on a scale of 1 to 5 — <br>
                <span style="color: #3498db;">OVERALL</span> here’s what they shared.
            </div>

            <div class="ch2p6-content-flex">
                <div class="ch2p6-option-item ch2p6-option-one">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/not_at_all.webp">
                    <div class="ch2p6-option-label">Not at all</div>
                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">1</div>
                    <div class="ch2p6-percentage">${weekFifteenQ1OptionOne}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-two">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/slightly.webp">
                    <div class="ch2p6-option-label">Not very </div>
                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">2</div>
                    <div class="ch2p6-percentage">${weekFifteenQ1OptionTwo}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-three">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/indifferent.webp">
                    <div class="ch2p6-option-label">Neutral</div>
                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">3</div>
                    <div class="ch2p6-percentage">${weekFifteenQ1OptionThree}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-four">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/quite_a_bit.webp">
                    <div class="ch2p6-option-label">Fairly </div>
                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">4</div>
                    <div class="ch2p6-percentage">${weekFifteenQ1OptionFour}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-five">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/completely.webp">
                    <div class="ch2p6-option-label">Extremely </div>
                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">5</div>
                    <div class="ch2p6-percentage">${weekFifteenQ1OptionFive}% of Students</div>
                </div>
            </div>

            <div class="eighth-page-footer">
                <div class="eighth-page-school-info">
                    ${renderSchoolInfo(schoolName, teacherName, section)}
                </div>
                <div class="eighth-page-powered-by">
                    <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp"
                        alt="LEEP Logo" />
                    <div class="eighth-page-powered-by-text">
                        <div class="eighth-page-main-text">POWERED BY</div>
                        <div class="eighth-page-main-text">OPEN MY NETWORK</div>
                    </div>
                </div>
            </div>


        </div>

        <!--Page 7-->
        <div class="ch2p6-page-wrapper">
            <div class="ch2p6-header">
                How do your students view projects?
                We asked them to rate their feelings on a scale of 1 to 5 —
                <span style="color: #3498db;">OVERALL</span>, here’s what they shared.

            </div>

            <div class="ch2p6-content-flex">
                <div class="ch2p6-option-item ch2p6-option-one">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/not_at_all.webp">
                    <div class="ch2p6-option-label">Hate them,</div>
                    <div class="ch2p6-option-label">always stressful</div>
                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">1</div>
                    <div class="ch2p6-percentage">${weekFifteenQ5OptionFive}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-two">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/slightly.webp">
                    <div class="ch2p6-option-label">Dislike, find them </div>
                    <div class="ch2p6-option-label">tedious</div>
                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">2</div>
                    <div class="ch2p6-percentage">${weekFifteenQ5OptionFour}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-three">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/indifferent.webp">
                    <div class="ch2p6-option-label">Neutral Depends </div>
                    <div class="ch2p6-option-label">on project</div>
                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">3</div>
                    <div class="ch2p6-percentage">${weekFifteenQ5OptionThree}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-four">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/quite_a_bit.webp">
                    <div class="ch2p6-option-label">Mostly but </div>
                    <div class="ch2p6-option-label">sometimes stressful </div>
                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">4</div>
                    <div class="ch2p6-percentage">${weekFifteenQ5OptionTwo}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-five">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/completely.webp">
                    <div class="ch2p6-option-label">Love them! </div>
                    <div class="ch2p6-option-label">Always excited</div>
                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">5</div>
                    <div class="ch2p6-percentage">${weekFifteenQ5OptionOne}% of Students</div>
                </div>
            </div>

            <div class="eighth-page-footer">
                <div class="eighth-page-school-info">
                    ${renderSchoolInfo(schoolName, teacherName, section)}
                </div>
                <div class="eighth-page-powered-by">
                    <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp"
                        alt="LEEP Logo" />
                    <div class="eighth-page-powered-by-text">
                        <div class="eighth-page-main-text">POWERED BY</div>
                        <div class="eighth-page-main-text">OPEN MY NETWORK</div>
                    </div>
                </div>
            </div>


        </div>

        <!--Page 8-->
        <div class="page">
            <div class="ch4-p8-container">
                <div class="ch4-p8-left-section">
                    <h1 class="ch4-p8-title" style="font-size: 2rem;">How do you feel about working in a group on
                        projects?
                    </h1>

                    <div class="ch4-p8-description">
                        This question helps gives insight into how they're feeling and where they might need more
                        support.
                        It also encourages them to reflect on their own strengths and challenges — and to understand
                        that
                        it's perfectly normal for some parts of the process to feel tougher than others.
                    </div>

                    <table class="ch4-p8-survey-table">
                        <tr>
                            <td class="ch4-p8-option-cell">Love it, great team player</td>
                            <td class="ch4-p8-response-cell">${weekSixteenQ1OptionOne}% of Students responses</td>
                        </tr>
                        <tr>
                            <td class="ch4-p8-option-cell">Generally, enjoy, but prefer solo work</td>
                            <td class="ch4-p8-response-cell">${weekSixteenQ1OptionTwo}% of Students responses</td>
                        </tr>
                        <tr>
                            <td class="ch4-p8-option-cell">Neutral, it depends on the group</td>
                            <td class="ch4-p8-response-cell">${weekSixteenQ1OptionThree}% of Students responses</td>
                        </tr>
                        <tr>
                            <td class="ch4-p8-option-cell">Dislike, prefer solo work</td>
                            <td class="ch4-p8-response-cell">${weekSixteenQ1OptionFour}% of Students responses</td>
                        </tr>
                        <tr>
                            <td class="ch4-p8-option-cell">Hate it, prefer solo work always</td>
                            <td class="ch4-p8-response-cell">${weekSixteenQ1OptionFive}% of Students responses</td>
                        </tr>
                    </table>
                </div>

                <div class="ch4-p8-right-section">
                    <img
                        src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/diverse_group_of_animated_students_in_a_classroom_setting.webp"
                        alt="Diverse group of animated students in a classroom setting" 
                        class="ch4-p8-classroom-image"
                    />
                </div>
            </div>
        </div>

        <!--Page 9-->
        <div class="ch2p6-page-wrapper">
            <div class="ch2p6-header">
                To what extent do Project Management workshops support students’ personal growth and development?
                We asked students to rate — on a scale of 1 to 5 — how helpful they believe Project Management skills
                can be
                for their personal growth and future success. Here’s what they told us…


            </div>

            <div class="ch2p6-content-flex">
                <div class="ch2p6-option-item ch2p6-option-one">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/not_at_all.webp">
                    <div class="ch2p6-option-label">Not at all</div>
                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">1</div>
                    <div class="ch2p6-percentage">${weekSeventeenQ1OptionOne}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-two">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/slightly.webp">
                    <div class="ch2p6-option-label">Somewhat </div>

                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">2</div>
                    <div class="ch2p6-percentage">${weekSeventeenQ1OptionTwo}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-three">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/indifferent.webp">
                    <div class="ch2p6-option-label">Moderately</div>

                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">3</div>
                    <div class="ch2p6-percentage">${weekSeventeenQ1OptionThree}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-four">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/quite_a_bit.webp">
                    <div class="ch2p6-option-label">A Great Extent </div>

                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">4</div>
                    <div class="ch2p6-percentage">${weekSeventeenQ1OptionFour}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-five">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/completely.webp">
                    <div class="ch2p6-option-label">Significantly </div>

                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">5</div>
                    <div class="ch2p6-percentage">${weekSeventeenQ1OptionFive}% of Students</div>
                </div>
            </div>

            <div class="eighth-page-footer">
                <div class="eighth-page-school-info">
                    ${renderSchoolInfo(schoolName, teacherName, section)}
                </div>
                <div class="eighth-page-powered-by">
                    <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp"
                        alt="LEEP Logo" />
                    <div class="eighth-page-powered-by-text">
                        <div class="eighth-page-main-text">POWERED BY</div>
                        <div class="eighth-page-main-text">OPEN MY NETWORK</div>
                    </div>
                </div>
            </div>


        </div>

        <!--Page 10-->
        <div class="ch2p6-page-wrapper">
            <div class="ch2p6-header">
                <span style="color: #3498db;">How well do you handle stress and deadlines during project
                    activities?</span><br>
                We asked students to reflect on where they fall on a scale from <span style="color: #3498db;">1 – 5
                </span><br>
                Here's what they shared

            </div>

            <div class="ch2p6-content-flex">
                <div class="ch2p6-option-item ch2p6-option-one">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/not_at_all.webp">
                    <div class="ch2p6-option-label">Poorly</div>
                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">1</div>
                    <div class="ch2p6-percentage">${weekSixteenQ2OptionOne}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-two">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/slightly.webp">
                    <div class="ch2p6-option-label">Not very well</div>

                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">2</div>
                    <div class="ch2p6-percentage">${weekSixteenQ2OptionTwo}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-three">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/indifferent.webp">
                    <div class="ch2p6-option-label">Moderately</div>

                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">3</div>
                    <div class="ch2p6-percentage">${weekSixteenQ2OptionThree}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-four">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/quite_a_bit.webp">
                    <div class="ch2p6-option-label">Well</div>

                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">4</div>
                    <div class="ch2p6-percentage">${weekSixteenQ2OptionFour}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-five">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/completely.webp">
                    <div class="ch2p6-option-label">Extremely</div>
                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">5</div>
                    <div class="ch2p6-percentage">${weekSixteenQ2OptionFive}% of Students</div>
                </div>
            </div>

            <div class="eighth-page-footer">
                <div class="eighth-page-school-info">
                    ${renderSchoolInfo(schoolName, teacherName, section)}
                </div>
                <div class="eighth-page-powered-by">
                    <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp"
                        alt="LEEP Logo" />
                    <div class="eighth-page-powered-by-text">
                        <div class="eighth-page-main-text">POWERED BY</div>
                        <div class="eighth-page-main-text">OPEN MY NETWORK</div>
                    </div>
                </div>
            </div>


        </div>

        <!--Page 11-->
        <div class="ch2p6-page-wrapper">
            <div class="ch2p6-header">
                <span style="color: #3498db;">How motivated are your students to apply the project management</span><br>
                <span style="color: #3498db;">skills learned to real life scenarios ? </span><br>
                We asked students to reflect on where they fall on a scale from<span style="color: #3498db;">1 – 5
                </span>(Here's what they shared)


            </div>

            <div class="ch2p6-content-flex">
                <div class="ch2p6-option-item ch2p6-option-one">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/not_at_all.webp">
                    <div class="ch2p6-option-label">Not Motivated</div>
                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">1</div>
                    <div class="ch2p6-percentage">${weekSeventeenQ3OptionOne}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-two">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/slightly.webp">
                    <div class="ch2p6-option-label">Somewhat </div>

                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">2</div>
                    <div class="ch2p6-percentage">${weekSeventeenQ3OptionTwo}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-three">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/indifferent.webp">
                    <div class="ch2p6-option-label">Neutral</div>

                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">3</div>
                    <div class="ch2p6-percentage">${weekSeventeenQ3OptionThree}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-four">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/quite_a_bit.webp">
                    <div class="ch2p6-option-label">Motivated </div>

                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">4</div>
                    <div class="ch2p6-percentage">${weekSeventeenQ3OptionFour}% of Students</div>
                </div>

                <div class="ch2p6-option-item ch2p6-option-five">
                    <img src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/completely.webp">
                    <div class="ch2p6-option-label">Extremely </div>
                    <div class="ch3p12-scale-number ch3p12-scale-3" style="font-size: large;">5</div>
                    <div class="ch2p6-percentage">${weekSeventeenQ3OptionFive}% of Students</div>
                </div>
            </div>

            <div class="eighth-page-footer">
                <div class="eighth-page-school-info">
                    ${renderSchoolInfo(schoolName, teacherName, section)}
                </div>
                <div class="eighth-page-powered-by">
                    <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp"
                        alt="LEEP Logo" />
                    <div class="eighth-page-powered-by-text">
                        <div class="eighth-page-main-text">POWERED BY</div>
                        <div class="eighth-page-main-text">OPEN MY NETWORK</div>
                    </div>
                </div>
            </div>


        </div>


        <!--Page 12-->
        <div class="page">
            <div class="ch4-p8-container">
                <div class="ch4-p8-left-section">
                    <h1 class="ch4-p8-title" style="font-size: 1.5rem;">Which stage of Project Management are your
                        students
                        most concerned about?</h1>

                    <div class="ch4-p8-description">
                        This question provides valuable insight into areas where students may need additional support,
                        while
                        also helping them reflect on their own skills and recognize that it’s normal for certain parts
                        of
                        the process to present more challenges than others."
                    </div>

                    <table class="ch4-p8-survey-table">
                        <tr>
                            <td class="ch4-p8-option-cell">Initiation: Defining the project's purpose, goals , and scope
                            </td>
                            <td class="ch4-p8-response-cell">${weekSeventeenQ6OptionOne}% of Students responses</td>
                        </tr>
                        <tr>
                            <td class="ch4-p8-option-cell">Planning: Creating a detailed roadmap, assigning tasks, and
                                setting timelines </td>
                            <td class="ch4-p8-response-cell">${weekSeventeenQ6OptionTwo}% of Students responses</td>
                        </tr>
                        <tr>
                            <td class="ch4-p8-option-cell">Execution: Implementing the project plan and collaborating
                                with
                                the team </td>
                            <td class="ch4-p8-response-cell">${weekSeventeenQ6OptionThree}% of Students responses</td>
                        </tr>
                        <tr>
                            <td class="ch4-p8-option-cell">Monitoring and Control: Tracking progress, identifying
                                issues,
                                and making adjustments </td>
                            <td class="ch4-p8-response-cell">${weekSeventeenQ6OptionFour}% of Students responses</td>
                        </tr>
                        <tr>
                            <td class="ch4-p8-option-cell">Closing: Wrapping up the project, evaluating outcomes, and
                                reflecting on the experience </td>
                            <td class="ch4-p8-response-cell">${weekSeventeenQ6OptionFive}% of Students responses</td>
                        </tr>
                    </table>
                </div>

                <div class="ch4-p8-right-section">
                    <img 
                        src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/another_diverse_group_of_animated_students_in_a_classroom_setting.webp"
                        alt="Another Diverse group of animated students in a classroom setting" 
                        class="ch4-p8-classroom-image"
                    />
                </div>
            </div>
        </div>

        <!--Page 13-->
        <div class="page">
            <div class="fifthPageFlex">
                <div class="page-title">
                    Here's how your students are rating their high school experience after the first 120 days.
                </div>
                <div class="gauge-container">
                    <img src="${weekSixteenQ6meterImage}"
                        alt="Student Rating Meter" class="meter-image" />
                </div>

                <div class="studentReview">
                    <div class="eachReview">
                        <div>POOR</div>
                        <div>${weekSixteenQ6OptionOne}% FOR ANSWER A</div>
                    </div>
                    <div class="eachReview">
                        <div>BELOW AVERAGE </div>
                        <div>${weekSixteenQ6OptionTwo}% FOR ANSWER B</div>
                    </div>
                    <div class="eachReview">
                        <div>AVERAGE </div>
                        <div>${weekSixteenQ6OptionThree}% FOR ANSWER C</div>
                    </div>
                    <div class="eachReview">
                        <div>ABOVE AVERAGE </div>
                        <div>${weekSixteenQ6OptionFour}% FOR ANSWER D</div>
                    </div>
                    <div class="eachReview">
                        <div>EXCELLENT </div>
                        <div>${weekSixteenQ6OptionFive}% FOR ANSWER E</div>
                    </div>
                </div>
            </div>

            <div class="school-info">
                ${renderSchoolInfo(schoolName, teacherName, section)}
            </div>

            <div class="logo_container">
                <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp"
                    alt="LEEP Logo" style="height: 40px; width: auto" />
                <div class="powered_by">
                    <div>POWERED BY</div>
                    <div style="font-weight: bold">OPEN MY NETWORK</div>
                </div>
            </div>
        </div>

        <!--Page 14-->
        <div class="page">
            <div class="slide14-container">
                <div class="slide14-header">
                    <h1 class="slide14-main-title">LEEP CHAPTER RECOMMENDATIONS</h1>
                    <div class="slide14-subtitle">9TH GRADE CHAPTER #4</div>
                </div>

                <div class="slide14-content">
                    <div class="slide14-recommendations-grid">
                        <div class="slide14-left-column">
                            <div class="slide14-recommendation">
                                <div class="slide14-rec-title">RECOMMENDATION 1</div>
                                <div class="slide14-rec-content">
                                   ${recommendationOne}
                                </div>
                            </div>

                            <div class="slide14-recommendation">
                                <div class="slide14-rec-title">RECOMMENDATION 3</div>
                                <div class="slide14-rec-content">
                                    ${recommendationThree}
                                </div>
                            </div>
                        </div>

                        <div class="slide14-right-column">
                            <div class="slide14-recommendation">
                                <div class="slide14-rec-title">RECOMMENDATION 2</div>
                                <div class="slide14-rec-content">
                                   ${recommendationTwo}
                                </div>
                            </div>

                            <div class="slide14-recommendation">
                                <div class="slide14-rec-title">RECOMMENDATION 4</div>
                                <div class="slide14-rec-content">
                                    ${recommendationFour}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="slide14-image-container">
                        <img
                            src="${GRADE_9_CHAPTER_FOUR_IMAGE_PATH}/team_meeting.webp"
                            alt="Team meeting" 
                            class="slide14-circle-image"
                        />
                    </div>
                </div>

                <div class="ninth-page-footer">
                    <div class="ninth-page-school-info">
                        ${renderSchoolInfo(schoolName, teacherName, section)}
                    </div>
                    <div class="ninth-page-powered-by">
                        <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp"
                            alt="LEEP Logo" />
                        <div class="ninth-page-powered-by-text">
                            <div class="ninth-page-main-text">POWERED BY</div>
                            <div class="ninth-page-main-text">OPEN MY NETWORK</div>
                        </div>
                    </div>
                </div>

            </div>
        </div>



    </body>

    </html>
  
  `;
};
