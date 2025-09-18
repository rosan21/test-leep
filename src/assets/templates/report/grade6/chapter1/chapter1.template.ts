// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter1 } from "../../../../../modules/report/grade6/types";

// ============================================================================
// STYLE IMPORTS
// ============================================================================
import { chapterOneStyles } from "../../../../styles/grades/grade6/chapter1.style";

// ============================================================================
// CONSTANTS IMPORTS
// ============================================================================
import { FOOTER_IMAGE_PATH } from "../../../../../modules/report/utils/constants";
import { GRADE_6_CHAPTER_ONE_IMAGE_PATH } from "../../../../../modules/report/grade6/utils/constants";

// ============================================================================
//  UTILITY IMPORTS
// ============================================================================
import meterImage from "../../../../../shared/utils/meter-image.util";
import renderSchoolInfo from "../../../../../shared/utils/render-school-info.util";

/**
 * Generates the HTML template for Chapter 1 report
 *
 * @param {IFinalResponseChapter1} params - The parameters containing chapter data
 * @returns {string} - The complete HTML template as a string
 */
export const getChapterOneHtmlTemplate = (params: IFinalResponseChapter1): string => {
  const {
    year,
    schoolName,
    section,
    teacherName,

    // Week 1
    averageAll,
    averageSchool,
    totalStudentsPercentage,

    // Week 1 Question 1 responses
    // weekOneQ1OptionOne,
    // weekOneQ1OptionTwo,
    // weekOneQ1OptionThree,
    // weekOneQ1OptionFour,
    // weekOneQ1OptionFive,

    // Week 1 Question 5 responses
    weekOneQ5OptionOne,
    weekOneQ5OptionTwo,
    weekOneQ5OptionThree,
    weekOneQ5OptionFour,
    weekOneQ5OptionFive,

    // Week 2 Question 1 responses
    weekTwoQ1OptionOne,
    weekTwoQ1OptionTwo,
    weekTwoQ1OptionThree,
    weekTwoQ1OptionFour,
    weekTwoQ1OptionFive,

    // Week 2 Question 3 responses
    weekTwoQ3OptionOne,
    weekTwoQ3OptionTwo,
    weekTwoQ3OptionThree,
    weekTwoQ3OptionFour,
    weekTwoQ3OptionFive,

    // Week 2 Questions 6 responses
    weekTwoQ6OptionOne,
    weekTwoQ6OptionTwo,
    weekTwoQ6OptionThree,
    weekTwoQ6OptionFour,
    weekTwoQ6OptionFive,

    // Week 2 Questions 7 responses
    weekTwoQ7OptionOne,
    weekTwoQ7OptionTwo,
    weekTwoQ7OptionThree,
    weekTwoQ7OptionFour,
    weekTwoQ7OptionFive,

    // Week 3 Question 6 responses
    weekThreeQ6OptionOne,
    weekThreeQ6OptionTwo,
    weekThreeQ6OptionThree,
    weekThreeQ6OptionFour,
    weekThreeQ6OptionFive,

    // Week 3 Question 7 responses
    weekThreeQ7OptionOne,
    weekThreeQ7OptionTwo,
    weekThreeQ7OptionThree,
    weekThreeQ7OptionFour,
    weekThreeQ7OptionFive,

    // Week 3 Question 8 responses
    weekThreeQ8OptionOne,
    weekThreeQ8OptionTwo,
    weekThreeQ8OptionThree,
    weekThreeQ8OptionFour,
    weekThreeQ8OptionFive,

    // Week 4 Question 5 responses
    weekFourQ5OptionOne,
    weekFourQ5OptionTwo,
    weekFourQ5OptionThree,
    weekFourQ5OptionFour,
    weekFourQ5OptionFive,

    // Week 4 Question 6 responses
    weekFourQ6OptionOne,
    weekFourQ6OptionTwo,
    weekFourQ6OptionThree,
    weekFourQ6OptionFour,
    weekFourQ6OptionFive,

    // Week 4 Question 7 responses
    weekFourQ7OptionOne,
    weekFourQ7OptionTwo,
    weekFourQ7OptionThree,
    weekFourQ7OptionFour,
    weekFourQ7OptionFive,

    // Recommendations
    recommendationOne,
    recommendationTwo,
    recommendationThree,
    recommendationFour,
  } = params;

  // Create an array for week one Q5 percentages
  const weekOneQuestion5 = [
    Number(weekOneQ5OptionOne),
    Number(weekOneQ5OptionTwo),
    Number(weekOneQ5OptionThree),
    Number(weekOneQ5OptionFour),
    Number(weekOneQ5OptionFive),
  ];

  const weekOneQuestion5MeterImage = meterImage(weekOneQuestion5);
  return `
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>LEEP 6th Grade Chapter 1 Report</title>
    <style>
        ${chapterOneStyles}
    </style>
</head>

<body>

    <!--Page 1-->
    <div class="g6-c1-s1-page">
        <div class="g6-c1-s1-container">
            <div class="g6-c1-s1-left-section">
                <img src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/leep_student_data.webp"
                    class="g6-c1-s1-image-placeholder" />
            </div>

            <div class="g6-c1-s1-right-section">
                <div class="g6-c1-s1-header">
                    <div class="g6-c1-s1-school-name">${schoolName}</div><br>
                    <div class="g6-c1-s1-school-year">SCHOOL YEAR ${year} | ${year + 1}</div>
                </div>

                <div class="g6-c1-s1-main-content">
                    <div class="g6-c1-s1-leep-title">
                        LEEP <span class="g6-c1-s1-grade-highlight">6<sup>TH</sup></span> GRADE
                    </div>
                    <div class="g6-c1-s1-chapter-title">
                        CHAPTER <span class="g6-c1-s1-chapter-highlight">1</span> REPORT
                    </div>
                </div>
            </div>
            <div class="logo_container">
                <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp" alt="LEEP Logo" style="height: 40px; width: auto" />
                <div class="powered_by">
                    <div>POWERED BY</div>
                    <div style="font-weight: bold">OPEN MY NETWORK</div>
                </div>
            </div>
        </div>
    </div>

    <!--Page 2-->
    <div class="g6-c1-p2-page">
        <div class="g6-c1-p2-page-flex">
            <div class="g6-c1-p2-content-section">
                <div class="g6-c1-p2-page-title">
                    <h2>STUDENT LEEP EXPERIENCE BY GRADE</h2>
                </div>

                <div class="g6-c1-p2-grade-section">
                    <div class="g6-c1-p2-grade-header">
                        <div class="g6-c1-p2-grade-number g6-c1-p2-green">6TH</div>
                        <h3 class="g6-c1-p2-phase-title g6-c1-p2-green">ASSIMILATION PHASE</h3>
                    </div>
                    <div class="g6-c1-p2-grade-description">
                        This experience is designed to help 6th grade students create a
                        plan for a smooth and successful transition from elementary to
                        middle school. It gives them the foundational support, skills, and
                        confidence they need to start their new journey feeling ready
                        and excited.
                    </div>
                </div>

                <div class="g6-c1-p2-grade-section">
                    <div class="g6-c1-p2-grade-header">
                        <div class="g6-c1-p2-grade-number g6-c1-p2-blue">7TH</div>
                        <h3 class="g6-c1-p2-phase-title g6-c1-p2-blue">EXPLORATION PHASE</h3>
                    </div>
                    <div class="g6-c1-p2-grade-description">
                        This experience helps students explore different paths to high
                        school and beyond. It introduces future options like college,
                        careers, and internships while building confidence and
                        readiness for new opportunities.
                    </div>
                </div>

                <div class="g6-c1-p2-grade-section">
                    <div class="g6-c1-p2-grade-header">
                        <div class="g6-c1-p2-grade-number g6-c1-p2-blue">8TH</div>
                        <h3 class="g6-c1-p2-phase-title g6-c1-p2-blue">PREPARATION PHASE</h3>
                    </div>
                    <div class="g6-c1-p2-grade-description">
                        This experience helps students build a clear plan to move from
                        middle school to their chosen high school, making sure they feel
                        prepared and ready for what's next.
                    </div>
                </div>
                <div class="g6-c1-p2-logo-container">
                    <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp" alt="LEEP Logo"
                        style="height: 40px; width: auto" />
                    <div class="g6-c1-p2-powered-by">
                        <div>POWERED BY</div>
                        <div style="font-weight: bold">OPEN MY NETWORK</div>
                    </div>
                </div>

            </div>

            <div class="g6-c1-p2-image-section">
                <img src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/three_students_blue.webp"
                    alt="Students working on academic resume">
            </div>
        </div>
    </div>

    <!--Page 3-->
    <div class="page3">
        <!-- Header -->
        <div class="header-page3">
            <h1>6<sup>TH</sup> GRADE DATA REPORT</h1>
            <p>Chapter 1 - INTRODUCTION TOWARDS GREATNESS</p>
        </div>

        <!-- Main Content -->
        <div class="content-page3">
            <!-- Left side illustration -->
            <div class="illustration-page3">
                <img src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/educational_illustration_with_various_learning_icons.webp"
                    alt="Educational illustration with various learning icons" />
            </div>

            <!-- Right side workshops -->
            <div class="workshops-container-page3">
                <div class="workshops-row-page3">
                    <!-- Left column -->
                    <div class="workshop-column-page3">
                        <div class="workshop-item-page3 workshop-01-page3">
                            <div class="workshop-header-page3">
                                <div class="workshop-icon-page3"></div>
                                <span class="workshop-number-page3">WORKSHOP 01</span>
                            </div>
                            <div class="workshop-title-page3">
                                Week 1 - Workshop - Introduction (Questions)
                            </div>
                            <div class="workshop-description-page3">DESCRIPTION:</div>
                        </div>

                        <div class="workshop-item-page3 workshop-02-page3">
                            <div class="workshop-header-page3">
                                <div class="workshop-icon-page3"></div>
                                <span class="workshop-number-page3">WORKSHOP 02</span>
                            </div>
                            <div class="workshop-title-page3">
                                Week 2 Workshop - Cheers & Fears (Questions)
                            </div>
                            <div class="workshop-description-page3">DESCRIPTION:</div>
                        </div>

                        <div class="workshop-item-page3 workshop-03-page3">
                            <div class="workshop-header-page3">
                                <div class="workshop-icon-page3"></div>
                                <span class="workshop-number-page3">WORKSHOP 03</span>
                            </div>
                            <div class="workshop-title-page3">
                                Week 3 -Workshop - Freshman Journey PT 1
                            </div>
                            <div class="workshop-description-page3">DESCRIPTION:</div>
                        </div>
                    </div>

                    <!-- Right column -->
                    <div class="workshop-column-page3">
                        <div class="workshop-item-page3 workshop-04-page3">
                            <div class="workshop-header-page3">
                                <div class="workshop-icon-page3"></div>
                                <span class="workshop-number-page3">WORKSHOP 04</span>
                            </div>
                            <div class="workshop-title-page3">
                                Week 4 - Workshop - Freshman Journey PT 2
                            </div>
                            <div class="workshop-description-page3">DESCRIPTION:</div>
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
                <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp" alt="LEEP Logo" />
                <div class="eighth-page-powered-by-text">
                    <div class="eighth-page-main-text">POWERED BY</div>
                    <div class="eighth-page-main-text">OPEN MY NETWORK</div>
                </div>
            </div>
        </div>
    </div>

    <!--Page 4-->
    <div class="page">
        <div class="fourthPageFlex">
            <div class="fourthPageHeader">
                <h1>6<sup>TH</sup> GRADE LEVEL OF SUPPORT FOR TRANSITION</h1>
                <div class="subtitle">
                    We asked students to rate how confident and supported they feel
                    about starting high school —
                    <span class="scale-text">on a scale from 1 (not supported at all) to 10 (fully confident
                        and supported)</span>.
                </div>
            </div>

            <div class="centralFlex">
                <div class="centralItem">
                    <div class="img-placeholder-1" style="width: 200px; height: 180px; border-radius: 50%">
                        <img src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/leep_school_score_with_students.webp" />
                    </div>
                    <div class="title">LEEP SCHOOLS THIS YEAR</div>
                    <div class="year highlight">${year}</div>
                    <div class="description">
                        On average, students across LEEP schools rated their confidence
                        and support level when transitioning to high school as...
                    </div>
                    <div class="score">${averageAll}</div>
                </div>

                <div class="centralItem">
                    <div class="img-placeholder-2" style="width: 200px; height: 180px; border-radius: 50%">
                        <img src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/leep_students_group.webp" />
                    </div>
                    <div class="title">FEELING FROM YOUR STUDENTS</div>
                    <div class="description">
                        On average, your students rated their confidence and support level
                        as they get ready for high school as...
                    </div>
                    <div class="score">${averageSchool}</div>
                </div>

                <div class="centralItem">
                    <div class="img-placeholder-3" style="width: 200px; height: 180px; border-radius: 50%">
                        <img src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/students_with_percentage_symbol.webp" />
                    </div>
                    <div class="title">PERCENTAGE OF STUDENTS</div>
                    <div class="percentage-text">
                        At your school, <span class="percentage-highlight">${totalStudentsPercentage}%</span> of
                        students took part in the survey, giving us great insight into how
                        they're feeling about the move to high school.
                    </div>
                </div>
            </div>

            <div class="eighth-page-footer">
                <div class="eighth-page-school-info">
                    ${renderSchoolInfo(schoolName, teacherName, section)}
                </div>
                <div class="eighth-page-powered-by">
                    <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp" alt="LEEP Logo" />
                    <div class="eighth-page-powered-by-text">
                        <div class="eighth-page-main-text">POWERED BY</div>
                        <div class="eighth-page-main-text">OPEN MY NETWORK</div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!--Page 5-->
    <div class="page">
        <div class="fifthPageFlex">
            <div class="page-title">
                How your students rated their early high school experience.
            </div>
            <div class="page-subtitle">
                The focus was on students' orientation and first week of high school —
                giving them a chance to reflect on their initial experiences and first
                impressions.
            </div>

            <div class="gauge-container">
                <img src="${weekOneQuestion5MeterImage}" alt="Student Rating Meter" class="meter-image" />
            </div>

            <div class="studentReview">
                <div class="eachReview">
                    <div>POOR</div>
                    <div>${weekOneQ5OptionOne}%</div>
                </div>
                <div class="eachReview">
                    <div>BELOW AVERAGE</div>
                    <div>${weekOneQ5OptionTwo}%</div>
                </div>
                <div class="eachReview">
                    <div>IT'S OK</div>
                    <div>${weekOneQ5OptionThree}%</div>
                </div>
                <div class="eachReview">
                    <div>IT'S MORE THAN OK</div>
                    <div>${weekOneQ5OptionFour}%</div>
                </div>
                <div class="eachReview">
                    <div>EXCELLENT</div>
                    <div>${weekOneQ5OptionFive}%</div>
                </div>
            </div>
        </div>

        <div class="school-info">${renderSchoolInfo(schoolName, teacherName, section)}</div>

        <div class="logo_container">
            <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp" alt="LEEP Logo" style="height: 40px; width: auto" />
            <div class="powered_by">
                <div>POWERED BY</div>
                <div style="font-weight: bold">OPEN MY NETWORK</div>
            </div>
        </div>
    </div>

    <!--Page 6-->
    <div class="tenth-page">
        <img src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/three_students_green.webp" alt="Students studying"
            class="tenth-page-background-image">
        <div class="tenth-page-content">
            <h1 class="tenth-page-main-title">
                Workshop #2
            </h1>
            <h1 class="tenth-page-main-title" style="color: #32cd32;"> BUILDING FRIENDSHIP</h>
        </div>

    </div>

    <!--Page 7-->
    <div class="page">
        <div class="c5-slide5-container">
            <div class="c5-slide5-content-section">
                <div class="c5-slide5-purpose-statement">
                    <h1 class="c5-slide5-purpose-title">Purpose Statement:</h1>
                    <p class="c5-slide5-purpose-text">
                        This workshop is designed to help 6th grade students explore the importance of building real,
                        supportive
                        friendships as they begin their middle school journey. By understanding how to connect,
                        communicate, and
                        care for others, students will start to see how strong friendships can become the foundation for
                        the
                        relationships they will form throughout their lives — in school, at home, and in the world.
                    </p>
                </div>

                <div class="c5-slide5-goal-statement">
                    <h2 class="c5-slide5-goal-title">Goal Statement:</h2>
                    <p class="c5-slide5-goal-text">
                        By the end of this workshop, 6th grade students will be able to recognize the qualities of
                        healthy
                        friendships, practice key relationship-building skills, and understand how early friendships can
                        shape their
                        future relationships with classmates, teammates, teachers, family, and even future coworkers.
                        Through
                        interactive activities and reflection, students will build confidence in their ability to create
                        and
                        maintain meaningful connections.
                    </p>
                </div>
            </div>

            <div class="c5-slide5-image-section">
                <img src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/three_students_green(2).webp"
                    alt="Students working on academic resume">
            </div>
        </div>
    </div>

    <!--Page 8-->
    <div class="survey-container">
        <img src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/three_students_green(3).webp" class="header-image" />
        <div class="content">
            <h1 class="main-header">LEEP ASKED YOUR STUDENTS...</h1>

            <p class="question">How comfortable are you talking to "new" classmates?</p>

            <div class="response-scale">
                <div class="response-column">
                    <div class="percentage">${weekTwoQ1OptionOne}% of Students</div>
                    <div class="response-label">ALWAYS</div>
                </div>
                <div class="response-column">
                    <div class="percentage">${weekTwoQ1OptionTwo}% of Students</div>
                    <div class="response-label">MOST OF THE TIME</div>
                </div>
                <div class="response-column">
                    <div class="percentage">${weekTwoQ1OptionThree}% of Students</div>
                    <div class="response-label">SOMETIMES</div>
                </div>
                <div class="response-column">
                    <div class="percentage">${weekTwoQ1OptionFour}% of Students</div>
                    <div class="response-label">RARELY</div>
                </div>
                <div class="response-column">
                    <div class="percentage">${weekTwoQ1OptionFive}% of Students</div>
                    <div class="response-label">NEVER</div>
                </div>
            </div>
        </div>
        <div class="eighth-page-footer">
            <div class="eighth-page-school-info">
                ${renderSchoolInfo(schoolName, teacherName, section)}
            </div>
            <div class="eighth-page-powered-by">
                <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp" alt="LEEP Logo" />
                <div class="eighth-page-powered-by-text">
                    <div class="eighth-page-main-text">POWERED BY</div>
                    <div class="eighth-page-main-text">OPEN MY NETWORK</div>
                </div>
            </div>
        </div>

    </div>

    <!--Page 9-->
    <div class="survey-container">
        <img src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/three_students_green(3).webp" class="header-image" />
        <div class="content">
            <h1 class="main-header" style="font-size: 1.8rem;">LEEP ASKED YOUR STUDENTS TO SHARE, AS BEST AS THEY COULD…
            </h1>

            <p class="question">I look forward to coming to school to connect with your friends and be part of your
                school community?
            </p>

            <div class="response-scale">
                <div class="response-column">
                    <div class="percentage">${weekTwoQ3OptionOne}% of Students</div>
                    <div class="response-label">NEVER</div>
                </div>
                <div class="response-column">
                    <div class="percentage">${weekTwoQ3OptionTwo}% of Students</div>
                    <div class="response-label">RARELY</div>
                </div>
                <div class="response-column">
                    <div class="percentage">${weekTwoQ3OptionThree}% of Students</div>
                    <div class="response-label">SOMETIMES</div>
                </div>
                <div class="response-column">
                    <div class="percentage">${weekTwoQ3OptionFour}% of Students</div>
                    <div class="response-label">MOST OF THE TIME</div>
                </div>
                <div class="response-column">
                    <div class="percentage">${weekTwoQ3OptionFive}% of Students</div>
                    <div class="response-label">ALWAYS</div>
                </div>
            </div>
        </div>
        <div class="eighth-page-footer">
            <div class="eighth-page-school-info">
                ${renderSchoolInfo(schoolName, teacherName, section)}
            </div>
            <div class="eighth-page-powered-by">
                <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp" alt="LEEP Logo" />
                <div class="eighth-page-powered-by-text">
                    <div class="eighth-page-main-text">POWERED BY</div>
                    <div class="eighth-page-main-text">OPEN MY NETWORK</div>
                </div>
            </div>
        </div>

    </div>

    <!--Page 10-->
    <div class="survey-container">
        <img src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/three_students_green(3).webp" class="header-image" />
        <div class="content">
            <h1 class="main-header">LEEP ASKED YOUR STUDENTS...</h1>

            <p class="question">Why do you enjoy coming to school? Here is how they responded</p>

            <div class="response-scale">
                <div class="response-column">
                    <div class="percentage">${weekTwoQ6OptionOne}% of Students</div>
                    <div class="response-label">Seeing My Friends</div>
                </div>
                <div class="response-column">
                    <div class="percentage">${weekTwoQ6OptionTwo}% of Students</div>
                    <div class="response-label">Learning new things</div>
                </div>
                <div class="response-column">
                    <div class="percentage">${weekTwoQ6OptionThree}% of Students</div>
                    <div class="response-label">Teachers & Classes</div>
                </div>
                <div class="response-column">
                    <div class="percentage">${weekTwoQ6OptionFour}% of Students</div>
                    <div class="response-label">School Environment & Extracurricular activities
                    </div>
                </div>
                <div class="response-column">
                    <div class="percentage">${weekTwoQ6OptionFive}% of Students</div>
                    <div class="response-label">I don’t like coming
                    </div>
                </div>
            </div>
        </div>
        <div class="eighth-page-footer">
            <div class="eighth-page-school-info">
                ${renderSchoolInfo(schoolName, teacherName, section)}
            </div>
            <div class="eighth-page-powered-by">
                <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp" alt="LEEP Logo" />
                <div class="eighth-page-powered-by-text">
                    <div class="eighth-page-main-text">POWERED BY</div>
                    <div class="eighth-page-main-text">OPEN MY NETWORK</div>
                </div>
            </div>
        </div>

    </div>

    <!--Page 11-->
    <div class="survey-container">
        <img src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/three_students_green(3).webp" class="header-image" />
        <div class="content">
            <h1 class="main-header">LEEP ASKED YOUR STUDENTS...</h1>

            <p class="question">If you don’t like coming to school, what's the biggest reason why? Here are the reasons
                they shared
            </p>

            <div class="response-scale">
                <div class="response-column">
                    <div class="percentage">${weekTwoQ7OptionOne}% of Students</div>
                    <div class="response-label">Feel left out – not many friends and support at school
                    </div>
                </div>
                <div class="response-column">
                    <div class="percentage">${weekTwoQ7OptionTwo}% of Students</div>
                    <div class="response-label">Classes are hard and confusing
                    </div>
                </div>
                <div class="response-column">
                    <div class="percentage">${weekTwoQ7OptionThree}% of Students</div>
                    <div class="response-label">I don’t feel excited or motivated
                    </div>
                </div>
                <div class="response-column">
                    <div class="percentage">${weekTwoQ7OptionFour}% of Students</div>
                    <div class="response-label">I get bored and don’t feel like I belong
                    </div>
                </div>
                <div class="response-column">
                    <div class="percentage">${weekTwoQ7OptionFive}% of Students</div>
                    <div class="response-label">I actually do like schools most days
                    </div>
                </div>
            </div>
        </div>
        <div class="eighth-page-footer">
            <div class="eighth-page-school-info">
                ${renderSchoolInfo(schoolName, teacherName, section)}
            </div>
            <div class="eighth-page-powered-by">
                <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp" alt="LEEP Logo" />
                <div class="eighth-page-powered-by-text">
                    <div class="eighth-page-main-text">POWERED BY</div>
                    <div class="eighth-page-main-text">OPEN MY NETWORK</div>
                </div>
            </div>
        </div>

    </div>

    <!--Page 12-->
    <div class="tenth-page">
        <img src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/four_students.webp" alt="Students studying"
            class="tenth-page-background-image">
        <div class="tenth-page-content">
            <h1 class="tenth-page-main-title">
                Workshop #3
            </h1>
            <h1 class="tenth-page-main-title" style="color: #3ba4cd;"> Effective Communication</h>
        </div>

    </div>

    <!--Page 13-->
    <div class="page">
        <div class="c5-slide5-container">
            <div class="c5-slide5-content-section">
                <div class="c5-slide5-purpose-statement">
                    <h1 class="c5-slide5-purpose-title">Purpose Statement:</h1>
                    <p class="c5-slide5-purpose-text">
                        Effective communication is more than just talking — it’s the key to building strong friendships,
                        working well in teams, expressing ideas clearly, and solving problems. In middle school and
                        beyond, learning to communicate with confidence and respect helps students grow into strong
                        leaders, better listeners, and powerful voices for themselves and others.
                    </p>
                </div>

                <div class="c5-slide5-goal-statement">
                    <h2 class="c5-slide5-goal-title">Goal Statement:</h2>
                    <p class="c5-slide5-goal-text">
                        To help students develop the skills to speak clearly, listen actively, and express themselves in
                        a way that builds trust, strengthens relationships, and prepares them to thrive in school, at
                        home, and in any future career or opportunity.

                    </p>
                </div>
            </div>

            <div class="c5-slide5-image-section">
                <img src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/four_student(2).webp"
                    alt="Students working on academic resume">
            </div>
        </div>
    </div>


    <!--Page 14-->
    <div class="g6-c1-s14-container">
        <div class="g6-c1-s14-content-section">
            <h1 class="g6-c1-s14-header">LEEP ASKED YOUR STUDENTS TO SHARE ...</h1>

            <div class="g6-c1-s14-question">
                What makes it easier for you to communicate with others at school?
            </div>

            <div class="g6-c1-s14-responses">
                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekThreeQ6OptionOne}$ of Students</div>
                    <div class="g6-c1-s14-response-text">When I feel safe and respected</div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekThreeQ6OptionTwo}$ of Students</div>
                    <div class="g6-c1-s14-response-text">When I know the person well</div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekThreeQ6OptionThree}$ of Students</div>
                    <div class="g6-c1-s14-response-text">When the topic is something, I care about</div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekThreeQ6OptionFour}$ of Students</div>
                    <div class="g6-c1-s14-response-text">When I'm given time to think</div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekThreeQ6OptionFive}$ of Students</div>
                    <div class="g6-c1-s14-response-text">I'm still learning how to communicate better</div>
                </div>
            </div>

            <div class="ninth-page-footer-sub">
                <div class="ninth-page-school-info">
                    ${renderSchoolInfo(schoolName, teacherName, section)}
                </div>
                <div class="ninth-page-powered-by">
                    <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp" alt="LEEP Logo" />
                    <div class="ninth-page-powered-by-text">
                        <div class="ninth-page-main-text">POWERED BY</div>
                        <div class="ninth-page-main-text">OPEN MY NETWORK</div>
                    </div>
                </div>
            </div>

        </div>

        <div class="g6-c1-s14-image-section">
            <img class="g6-c1-s14-image-placeholder" src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/four_student(2).webp">
            </img>
        </div>
    </div>

    <!--Page 15-->
    <div class="g6-c1-s14-container">
        <div class="g6-c1-s14-content-section">
            <h1 class="g6-c1-s14-header">LEEP ASKED YOUR STUDENTS TO SHARE ...</h1>

            <div class="g6-c1-s14-question">
                Which part of communicating do you want to get better at?
            </div>

            <div class="g6-c1-s14-responses">
                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekThreeQ7OptionOne}% of Students</div>
                    <div class="g6-c1-s14-response-text">Speaking clearly so others understand me
                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekThreeQ7OptionTwo}% of Students</div>
                    <div class="g6-c1-s14-response-text">Listening to others without interrupting
                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekThreeQ7OptionThree}% of Students</div>
                    <div class="g6-c1-s14-response-text">Working better in a group or team
                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekThreeQ7OptionFour}% of Students</div>
                    <div class="g6-c1-s14-response-text">Explaining how I feel without getting upset

                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekThreeQ7OptionFive}% of Students</div>
                    <div class="g6-c1-s14-response-text">All of the above
                    </div>
                </div>
            </div>

            <div class="ninth-page-footer-sub">
                <div class="ninth-page-school-info">
                    ${renderSchoolInfo(schoolName, teacherName, section)}
                </div>
                <div class="ninth-page-powered-by">
                    <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp" alt="LEEP Logo" />
                    <div class="ninth-page-powered-by-text">
                        <div class="ninth-page-main-text">POWERED BY</div>
                        <div class="ninth-page-main-text">OPEN MY NETWORK</div>
                    </div>
                </div>
            </div>

        </div>

        <div class="g6-c1-s14-image-section">
            <img class="g6-c1-s14-image-placeholder" src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/four_student(2).webp">
            </img>
        </div>
    </div>

    <!--Page 16-->
    <div class="g6-c1-s14-container">
        <div class="g6-c1-s14-content-section">
            <h1 class="g6-c1-s14-header">LEEP ASKED YOUR STUDENTS TO SHARE ...</h1>

            <div class="g6-c1-s14-question">
                Do you feel like adults at school help you grow as a communicator?
            </div>

            <div class="g6-c1-s14-responses">
                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekThreeQ8OptionOne}% of Students</div>
                    <div class="g6-c1-s14-response-text">Yes – I feel supported and heard
                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekThreeQ8OptionTwo}% of Students</div>
                    <div class="g6-c1-s14-response-text"> Sometimes – depends on the
                        teacher or situation
                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekThreeQ8OptionThree}% of Students</div>
                    <div class="g6-c1-s14-response-text"> Not really – I wish there was more
                        help
                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekThreeQ8OptionFour}% of Students</div>
                    <div class="g6-c1-s14-response-text"> No – I usually figure it out on my
                        own
                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekThreeQ8OptionFive}% of Students</div>
                    <div class="g6-c1-s14-response-text"> I’m not sure
                    </div>
                </div>
            </div>

            <div class="ninth-page-footer-sub">
                <div class="ninth-page-school-info">
                    ${renderSchoolInfo(schoolName, teacherName, section)}
                </div>
                <div class="ninth-page-powered-by">
                    <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp" alt="LEEP Logo" />
                    <div class="ninth-page-powered-by-text">
                        <div class="ninth-page-main-text">POWERED BY</div>
                        <div class="ninth-page-main-text">OPEN MY NETWORK</div>
                    </div>
                </div>
            </div>

        </div>

        <div class="g6-c1-s14-image-section">
            <img class="g6-c1-s14-image-placeholder" src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/four_student(2).webp">
            </img>
        </div>
    </div>

    <!--Page 17-->
    <div class="tenth-page">
        <img src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/clock.webp" alt="Students studying"
            class="tenth-page-background-image">
        <div class="tenth-page-content">
            <h1 class="tenth-page-main-title">
                Workshop #4
            </h1>
            <h1 class="tenth-page-main-title" style="color: #40df50;">Time Management</h>
        </div>

    </div>

    <!--Page 18-->
    <div class="page">
        <div class="c5-slide5-container">
            <div class="c5-slide5-content-section">
                <div class="c5-slide5-purpose-statement">
                    <h1 class="c5-slide5-purpose-title">Purpose Statement:</h1>
                    <p class="c5-slide5-purpose-text">
                        Time management isn’t just about keeping track of your homework — it’s about learning how to
                        take control of your day, your goals, and your growth. In middle school, where things move fast
                        and expectations grow, learning how to manage your time helps students feel less stressed, more
                        prepared, and ready to handle anything life throws at them — in and out of school.

                    </p>
                </div>

                <div class="c5-slide5-goal-statement">
                    <h2 class="c5-slide5-goal-title">Goal Statement:</h2>
                    <p class="c5-slide5-goal-text">
                        The goal is to equip students with real strategies to plan ahead, prioritize what matters, and
                        adapt when things change. By building strong time management habits now, students will gain the
                        confidence and skills to succeed in middle school, high school, and every step of their journey
                        ahead — from internships to college to their future careers.

                    </p>
                </div>
            </div>

            <div class="c5-slide5-image-section">
                <img src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/clock(1).webp" alt="Students working on academic resume">
            </div>
        </div>
    </div>

    <!--Page 19-->
    <div class="g6-c1-s14-container">
        <div class="g6-c1-s14-content-section">
            <h1 class="g6-c1-s14-header">LEEP ASKED YOUR STUDENTS TO SHARE ...</h1>

            <div class="g6-c1-s14-question">
                How confident do you feel managing your time between school, homework, and fun activities?
            </div>

            <div class="g6-c1-s14-responses">
                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekFourQ5OptionOne}% of Students</div>
                    <div class="g6-c1-s14-response-text">Very confident
                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekFourQ5OptionTwo}% of Students</div>
                    <div class="g6-c1-s14-response-text"> Mostly confident

                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekFourQ5OptionThree}% of Students</div>
                    <div class="g6-c1-s14-response-text"> Sometimes confident

                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekFourQ5OptionFour}% of Students</div>
                    <div class="g6-c1-s14-response-text"> Rarely confident
                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekFourQ5OptionFive}% of Students</div>
                    <div class="g6-c1-s14-response-text"> Not confident at all
                    </div>
                </div>
            </div>

            <div class="ninth-page-footer-sub">
                <div class="ninth-page-school-info">
                    ${renderSchoolInfo(schoolName, teacherName, section)}
                </div>
                <div class="ninth-page-powered-by">
                    <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp" alt="LEEP Logo" />
                    <div class="ninth-page-powered-by-text">
                        <div class="ninth-page-main-text">POWERED BY</div>
                        <div class="ninth-page-main-text">OPEN MY NETWORK</div>
                    </div>
                </div>
            </div>

        </div>

        <div class="g6-c1-s14-image-section">
            <img class="g6-c1-s14-image-placeholder" src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/clock(1).webp">
            </img>
        </div>
    </div>

    <!--Page 20-->
    <div class="g6-c1-s14-container">
        <div class="g6-c1-s14-content-section">
            <h1 class="g6-c1-s14-header">LEEP ASKED YOUR STUDENTS TO SHARE ...</h1>

            <div class="g6-c1-s14-question">
                What’s the biggest thing that makes it hard for you to stay on task?
            </div>

            <div class="g6-c1-s14-responses">
                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekFourQ6OptionOne}% of Students</div>
                    <div class="g6-c1-s14-response-text"> Distractions like phone, friends, or games
                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekFourQ6OptionTwo}% of Students</div>
                    <div class="g6-c1-s14-response-text"> I forget what I need to do
                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekFourQ6OptionThree}% of Students</div>
                    <div class="g6-c1-s14-response-text"> I don’t understand the assignment
                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekFourQ6OptionFour}% of Students</div>
                    <div class="g6-c1-s14-response-text"> I get bored or lose focus
                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekFourQ6OptionFive}% of Students</div>
                    <div class="g6-c1-s14-response-text"> I don’t know
                    </div>
                </div>
            </div>

            <div class="ninth-page-footer-sub">
                <div class="ninth-page-school-info">
                    ${renderSchoolInfo(schoolName, teacherName, section)}
                </div>
                <div class="ninth-page-powered-by">
                    <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp" alt="LEEP Logo" />
                    <div class="ninth-page-powered-by-text">
                        <div class="ninth-page-main-text">POWERED BY</div>
                        <div class="ninth-page-main-text">OPEN MY NETWORK</div>
                    </div>
                </div>
            </div>

        </div>

        <div class="g6-c1-s14-image-section">
            <img class="g6-c1-s14-image-placeholder" src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/clock(1).webp">
            </img>
        </div>
    </div>

    <!--Page 21-->
    <div class="g6-c1-s14-container">
        <div class="g6-c1-s14-content-section">
            <h1 class="g6-c1-s14-header">LEEP ASKED YOUR STUDENTS TO SHARE ...</h1>

            <div class="g6-c1-s14-question">
                What kind of help would make time management easier for you?
            </div>

            <div class="g6-c1-s14-responses">
                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekFourQ7OptionOne}% of Students</div>
                    <div class="g6-c1-s14-response-text">Someone to check in and help me stay on track
                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekFourQ7OptionTwo}% of Students</div>
                    <div class="g6-c1-s14-response-text">A schedule I can follow with breaks and reminders
                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekFourQ7OptionThree}% of Students</div>
                    <div class="g6-c1-s14-response-text">Tips and examples from other students
                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekFourQ7OptionFour}% of Students</div>
                    <div class="g6-c1-s14-response-text">I’m not sure — I need help figuring it out
                    </div>
                </div>

                <div class="g6-c1-s14-response-item">
                    <div class="g6-c1-s14-percentage">${weekFourQ7OptionFive}% of Students</div>
                    <div class="g6-c1-s14-response-text">More workshops to help me with this
                    </div>
                </div>
            </div>

            <div class="ninth-page-footer-sub">
                <div class="ninth-page-school-info">
                    ${renderSchoolInfo(schoolName, teacherName, section)}
                </div>
                <div class="ninth-page-powered-by">
                    <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp" alt="LEEP Logo" />
                    <div class="ninth-page-powered-by-text">
                        <div class="ninth-page-main-text">POWERED BY</div>
                        <div class="ninth-page-main-text">OPEN MY NETWORK</div>
                    </div>
                </div>
            </div>

        </div>

        <div class="g6-c1-s14-image-section">
            <img class="g6-c1-s14-image-placeholder" src="${GRADE_6_CHAPTER_ONE_IMAGE_PATH}/clock(1).webp">
            </img>
        </div>
    </div>

    <!--Page 22-->
    <div class="page">
        <div class="slide14-container">
            <div class="slide14-header">
                <h1 class="slide14-main-title">LEEP CHAPTER RECOMMENDATIONS</h1>
                <div class="slide14-subtitle">6TH GRADE CHAPTER #1</div>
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
                                ${recommendationTwo}
                            </div>
                        </div>
                    </div>

                    <div class="slide14-right-column">
                        <div class="slide14-recommendation">
                            <div class="slide14-rec-title">RECOMMENDATION 2</div>
                            <div class="slide14-rec-content">
                                ${recommendationThree}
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
                    <img src="images/Copy of 10.png" alt="Team meeting" class="slide14-circle-image">
                </div>
            </div>

            <div class="ninth-page-footer">
                <div class="ninth-page-school-info">
                    ${renderSchoolInfo(schoolName, teacherName, section)}
                </div>
                <div class="ninth-page-powered-by">
                    <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp" alt="LEEP Logo" />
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
