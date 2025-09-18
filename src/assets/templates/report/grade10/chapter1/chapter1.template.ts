// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter1 } from "../../../../../modules/report/grade10/types";

// ============================================================================
// STYLE IMPORTS
// ============================================================================
import { chapterOneStyles } from "../../../../styles/grades/grade10/chapter1.style";

// ============================================================================
// CONSTANTS IMPORTS
// ============================================================================
import { FOOTER_IMAGE_PATH } from "../../../../../modules/report/utils/constants";
import { GRADE_10_CHAPTER_ONE_IMAGE_PATH } from "../../../../../modules/report/grade10/utils/constants";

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

    // Week 1 Question 7 responses
    weekOneQ7OptionOne,
    weekOneQ7OptionTwo,
    weekOneQ7OptionThree,
    weekOneQ7OptionFour,
    weekOneQ7OptionFive,

    // Week 1 Question 8 responses
    weekOneQ8OptionOne,
    weekOneQ8OptionTwo,
    weekOneQ8OptionThree,
    weekOneQ8OptionFour,
    weekOneQ8OptionFive,

    // Week 1 Question 9 responses
    weekOneQ9OptionOne,
    weekOneQ9OptionTwo,
    weekOneQ9OptionThree,
    weekOneQ9OptionFour,
    weekOneQ9OptionFive,

    // Week 2 Question 2 responses
    weekTwoQ2OptionOne,
    weekTwoQ2OptionTwo,
    weekTwoQ2OptionThree,
    weekTwoQ2OptionFour,
    weekTwoQ2OptionFive,

    // Week 2 Question 5 responses
    weekTwoQ5OptionOne,
    weekTwoQ5OptionTwo,
    weekTwoQ5OptionThree,
    weekTwoQ5OptionFour,
    weekTwoQ5OptionFive,

    // Week 2 Questions 7 responses
    weekTwoQ7OptionOne,
    weekTwoQ7OptionTwo,
    weekTwoQ7OptionThree,
    weekTwoQ7OptionFour,
    weekTwoQ7OptionFive,

    // Week 2 Questions 8 responses
    weekTwoQ8OptionOne,
    weekTwoQ8OptionTwo,
    weekTwoQ8OptionThree,
    weekTwoQ8OptionFour,
    weekTwoQ8OptionFive,

    // Week 3 Question 2 responses
    weekThreeQ2OptionOne,
    weekThreeQ2OptionTwo,
    weekThreeQ2OptionThree,
    weekThreeQ2OptionFour,
    weekThreeQ2OptionFive,

    // Week 3 Question 5 responses
    weekThreeQ5OptionOne,
    weekThreeQ5OptionTwo,
    weekThreeQ5OptionThree,
    weekThreeQ5OptionFour,
    weekThreeQ5OptionFive,

    // Week 3 Question 6 responses
    weekThreeQ6OptionOne,
    weekThreeQ6OptionTwo,
    weekThreeQ6OptionThree,
    weekThreeQ6OptionFour,
    weekThreeQ6OptionFive,

    // Week 4 Question 1 responses
    weekFourQ1OptionOne,
    weekFourQ1OptionTwo,
    weekFourQ1OptionThree,
    weekFourQ1OptionFour,
    weekFourQ1OptionFive,

    // Week 4 Question 8 responses
    weekFourQ8OptionOne,
    weekFourQ8OptionTwo,
    weekFourQ8OptionThree,
    weekFourQ8OptionFour,
    weekFourQ8OptionFive,

    // Week 4 Question 9 responses
    weekFourQ9OptionOne,
    weekFourQ9OptionTwo,
    weekFourQ9OptionThree,
    weekFourQ9OptionFour,
    weekFourQ9OptionFive,

    // Week 4 Question 10 responses
    weekFourQ10OptionOne,
    weekFourQ10OptionTwo,
    weekFourQ10OptionThree,
    weekFourQ10OptionFour,
    weekFourQ10OptionFive,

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
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>LEEP 10th Grade Chapter 1 Report</title>
    <style>
      ${chapterOneStyles}
    </style>
  </head>

  <body>
    <!--Page 1-->
    <div class="g6-c1-s1-page">
      <div class="g6-c1-s1-container">
        <div class="g6-c1-s1-left-section">
          <img
            src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep_student_data.webp"
            alt="LEEP Student Data"
            class="g6-c1-s1-image-placeholder"
          />
        </div>

        <div class="g6-c1-s1-right-section">
          <div class="g6-c1-s1-header">
            <div class="g6-c1-s1-school-name">${schoolName}</div>
            <br />
            <div class="g6-c1-s1-school-year">
              SCHOOL YEAR ${year} | ${year + 1}
            </div>
          </div>

          <div class="g6-c1-s1-main-content">
            <div class="g6-c1-s1-leep-title">
              LEEP
              <span class="g6-c1-s1-grade-highlight">10<sup>TH</sup></span>
              GRADE
            </div>
            <div class="g6-c1-s1-chapter-title">
              CHAPTER <span class="g6-c1-s1-chapter-highlight">1</span> REPORT
            </div>
          </div>
        </div>
        <div class="logo_container">
          <img
            src="${FOOTER_IMAGE_PATH}/footer_logo.webp"
            alt="LEEP Logo"
            style="height: 40px; width: auto"
          />
          <div class="powered_by">
            <div>POWERED BY</div>
            <div style="font-weight: bold">OPEN MY NETWORK</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Page 2 -->
    <div class="page">
      <div class="secondPageFlex">
        <div class="image_section">
          <img
            src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-fire.webp"
            alt="Students with LEEP torch"
          />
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
        <img
          src="${FOOTER_IMAGE_PATH}/footer_logo.webp"
          alt="LEEP Logo"
          style="height: 40px; width: auto"
        />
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
        <h1>10<sup>TH</sup> GRADE DATA REPORT</h1>
        <p>Chapter 1 - INTRODUCTION TOWARDS GREATNESS</p>
      </div>

      <!-- Main Content -->
      <div class="content-page3">
        <!-- Left side illustration -->
        <div class="illustration-page3">
          <img
            src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/question-mark.webp"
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
                  Week 2 -Workshop - Finding Your Why
                </div>
                <div class="workshop-description-page3">DESCRIPTION:</div>
              </div>

              <div class="workshop-item-page3 workshop-03-page3">
                <div class="workshop-header-page3">
                  <div class="workshop-icon-page3"></div>
                  <span class="workshop-number-page3">WORKSHOP 03</span>
                </div>
                <div class="workshop-title-page3">
                  Week 3 Workshop - Failing Forward (Questions)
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
                  Week 4 - Workshop - Growth Mindset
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
          <h1>10<sup>TH</sup> GRADE LEVEL OF SUPPORT FOR TRANSITION</h1>
          <div class="subtitle">
            We asked students to rate how confident and supported they feel
            about starting 10th grade —
            <span class="scale-text"
              >on a scale from 1 (not supported at all) to 10 (fully confident
              and supported)</span
            >.
          </div>
        </div>

        <div class="centralFlex">
          <div class="centralItem">
            <div
              class="img-placeholder-1"
              style="width: 200px; height: 180px; border-radius: 50%"
            >
              <img
                src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/first.webp"
                alt="First"
              />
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
            <div
              class="img-placeholder-2"
              style="width: 200px; height: 180px; border-radius: 50%"
            >
              <img
                src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/second.webp"
                alt="Second"
              />
            </div>
            <div class="title">FEELING FROM YOUR STUDENTS</div>
            <div class="description">
              On average, your students rated their confidence and support level
              as they get ready for high school as...
            </div>
            <div class="score">${averageSchool}</div>
          </div>

          <div class="centralItem">
            <div
              class="img-placeholder-3"
              style="width: 200px; height: 180px; border-radius: 50%"
            >
              <img
                src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/third.webp"
                alt="Third"
              />
            </div>
            <div class="title">PERCENTAGE OF STUDENTS</div>
            <div class="percentage-text">
              At your school,
              <span class="percentage-highlight"
                >${totalStudentsPercentage}%</span
              >
              of students took part in the survey, giving us great insight into
              how they're feeling about the move to high school.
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
          How your students rated their early 10th grade school experience.
        </div>
        <div class="page-subtitle">
          The focus was on students first week of 10th grade — giving them a
          chance to reflect on their initial experiences and first impressions.
        </div>

        <div class="gauge-container">
          <img
            src="${weekOneQuestion5MeterImage}"
            alt="Student Rating Meter"
            class="meter-image"
          />
        </div>

        <div class="studentReview">
          <div class="eachReview">
            <div>NOT HAPPY<br />WITH IT</div>
            <div>${weekOneQ5OptionOne}%</div>
          </div>
          <div class="eachReview">
            <div>SOMEWHAT<br />DISAPPOINTED</div>
            <div>${weekOneQ5OptionTwo}%</div>
          </div>
          <div class="eachReview">
            <div>NEUTRAL</div>
            <div>${weekOneQ5OptionThree}%</div>
          </div>
          <div class="eachReview">
            <div>MET MY<br />EXPECTATION</div>
            <div>${weekOneQ5OptionFour}%</div>
          </div>
          <div class="eachReview">
            <div>EXCEEDED MY<br />EXPECTATION</div>
            <div>${weekOneQ5OptionFive}%</div>
          </div>
        </div>
      </div>

      <div class="school-info">
        ${renderSchoolInfo(schoolName, teacherName, section)}
      </div>

      <div class="logo_container">
        <img
          src="${FOOTER_IMAGE_PATH}/footer_logo.webp"
          alt="LEEP Logo"
          style="height: 40px; width: auto"
        />
        <div class="powered_by">
          <div>POWERED BY</div>
          <div style="font-weight: bold">OPEN MY NETWORK</div>
        </div>
      </div>
    </div>

    <!--Page 6-->
    <div class="g6-c1-s14-container">
      <div class="g6-c1-s14-content-section">
        <h1 class="g6-c1-s14-header">
          LEEP ASKED YOUR STUDENTS TO SHARE THEIR THOUGHTS ON THE FOLLOWING
          QUESTION…
        </h1>

        <div class="g6-c1-s14-question">
          How much did you grow personally in 9th grade?
        </div>

        <div class="g6-c1-s14-responses">
          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekOneQ7OptionOne}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Not Much</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekOneQ7OptionTwo}% of Students
            </div>
            <div class="g6-c1-s14-response-text">A little</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekOneQ7OptionThree}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Some Growth</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekOneQ7OptionFour}% of Students
            </div>
            <div class="g6-c1-s14-response-text">I grew a lot</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekOneQ7OptionFive}% of Students
            </div>
            <div class="g6-c1-s14-response-text">
              I became a better version of myself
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
        <img
          class="g6-c1-s14-image-placeholder"
          src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-books.webp"
        />
      </div>
    </div>

    <!--Page 7-->
    <div class="g6-c1-s14-container">
      <div class="g6-c1-s14-content-section">
        <h1 class="g6-c1-s14-header">
          LEEP ASKED YOUR STUDENTS TO SHARE THEIR THOUGHTS ON THE FOLLOWING
          QUESTION…
        </h1>

        <div class="g6-c1-s14-question">
          How well do you understand what you need to do to succeed in 10th
          grade?
        </div>

        <div class="g6-c1-s14-responses">
          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekOneQ9OptionOne}% of Students
            </div>
            <div class="g6-c1-s14-response-text">I’m still figuring it out</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekOneQ9OptionTwo}% of Students
            </div>
            <div class="g6-c1-s14-response-text">I have a few ideas</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekOneQ9OptionThree}% of Students
            </div>
            <div class="g6-c1-s14-response-text">
              I'm learning more each day
            </div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekOneQ9OptionFour}% of Students
            </div>
            <div class="g6-c1-s14-response-text">I have a good plan</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekOneQ9OptionFive}% of Students
            </div>
            <div class="g6-c1-s14-response-text">
              I have a clear plan and goal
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
        <img
          class="g6-c1-s14-image-placeholder"
          src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-books.webp"
          alt="Books"
        />
      </div>
    </div>

    <!--Page 8-->
    <div class="g6-c1-s14-container">
      <div class="g6-c1-s14-content-section">
        <h1 class="g6-c1-s14-header">
          LEEP ASKED YOUR STUDENTS TO SHARE THEIR THOUGHTS ON THE FOLLOWING
          QUESTION…
        </h1>

        <div class="g6-c1-s14-question">
          Do you feel like you're building a strong foundation for your future
          in school?
        </div>

        <div class="g6-c1-s14-responses">
          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekOneQ8OptionOne}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Not yet</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekOneQ8OptionTwo}% of Students
            </div>
            <div class="g6-c1-s14-response-text">A little</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekOneQ8OptionThree}% of Students
            </div>
            <div class="g6-c1-s14-response-text">I think so</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekOneQ8OptionFour}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Yes, I can feel it</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekOneQ8OptionFive}% of Students
            </div>
            <div class="g6-c1-s14-response-text">
              Absolutely – I'm laying the bricks now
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
        <img
          class="g6-c1-s14-image-placeholder"
          src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-books.webp"
        />
      </div>
    </div>

    <!--Page 9-->
    <div class="g6-c1-s1-page">
      <div class="g6-c1-s1-container">
        <div class="g6-c1-s1-left-section">
          <img
            src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-discover.webp"
            class="g6-c1-s1-image-placeholder"
          />
        </div>

        <div class="g6-c1-s1-right-section">
          <div class="g6-c1-s1-main-content">
            <div class="g6-c1-s1-leep-title" style="color: black">
              Workshop #2
            </div>
            <div
              class="g6-c1-s1-chapter-title"
              style="color: rgb(116, 212, 116)"
            >
              FINDING YOUR “WHY”
            </div>
          </div>
        </div>
        <div class="logo_container">
          <img
            src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/footerImg.webp"
            alt="LEEP Logo"
            style="height: 40px; width: auto"
          />
          <div class="powered_by">
            <div>POWERED BY</div>
            <div style="font-weight: bold">OPEN MY NETWORK</div>
          </div>
        </div>
      </div>
    </div>

    <!--Page 10-->
    <div class="page">
      <div class="c5-slide5-container">
        <div class="c5-slide5-content-section">
          <div class="c5-slide5-purpose-statement">
            <h1 class="c5-slide5-purpose-title">Purpose Statement:</h1>
            <p class="c5-slide5-purpose-text">
              This workshop is designed to help 10th grade students begin the
              exciting journey of discovering their “why” — the unique
              interests, talents, and passions that make them feel excited and
              motivated. By encouraging students to reflect on what brings them
              joy and how those things connect to their future, we lay the
              foundation for a purposeful and empowered high school experience.
            </p>
          </div>

          <div class="c5-slide5-goal-statement">
            <h2 class="c5-slide5-goal-title">Goal Statement:</h2>
            <p class="c5-slide5-goal-text">
              By the end of this workshop, students will be able to identify
              what makes them happy, recognize their personal strengths and
              interests, and explore how those passions can shape future goals
              and opportunities. They will begin building self-awareness and
              confidence as they connect their present choices to a future
              filled with purpose and possibility.
            </p>
          </div>
        </div>

        <div class="c5-slide5-image-section">
          <img
            src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-books.webp"
            alt="Students working on academic resume"
          />
        </div>
      </div>
    </div>

    <!--Page 11-->
    <div class="g6-c1-s14-container">
      <div class="g6-c1-s14-content-section">
        <h1 class="g6-c1-s14-header">
          LEEP ASKED YOUR STUDENTS TO SHARE THEIR THOUGHTS ON THE FOLLOWING
          QUESTION…
        </h1>

        <div class="g6-c1-s14-question">
          If they felt like they had something special to offer the world.
        </div>

        <div class="g6-c1-s14-responses">
          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ5OptionOne}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Not Really</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ5OptionTwo}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Maybe</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ5OptionThree}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Somewhat</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ5OptionFour}% of Students
            </div>
            <div class="g6-c1-s14-response-text">I think so</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ5OptionFive}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Absolutely</div>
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
        <img
          class="g6-c1-s14-image-placeholder"
          src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-discover.webp"
        />
      </div>
    </div>

    <!--Page 12-->
    <div class="g6-c1-s14-container">
      <div class="g6-c1-s14-content-section">
        <h1 class="g6-c1-s14-header">
          LEEP ASKED YOUR STUDENTS TO SHARE THEIR THOUGHTS ON THE FOLLOWING
          QUESTION…
        </h1>

        <div class="g6-c1-s14-question">
          I often feel like my time is being used in a way that helps me grow at
          my school
        </div>

        <div class="g6-c1-s14-responses">
          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ7OptionOne}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Never</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ7OptionTwo}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Rarely</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ7OptionThree}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Sometimes</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ7OptionFour}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Often</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ7OptionFive}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Almost always</div>
          </div>
        </div>

        <div class="ninth-page-footer-sub">
          <div class="ninth-page-school-info">
            ${renderSchoolInfo(schoolName, teacherName, section)}
          </div>
          <div class="ninth-page-powered-by">
            <img
              src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/footerImg.webp"
              alt="LEEP Logo"
            />
            <div class="ninth-page-powered-by-text">
              <div class="ninth-page-main-text">POWERED BY</div>
              <div class="ninth-page-main-text">OPEN MY NETWORK</div>
            </div>
          </div>
        </div>
      </div>

      <div class="g6-c1-s14-image-section">
        <img
          class="g6-c1-s14-image-placeholder"
          src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-discover.webp"
        />
      </div>
    </div>

    <!--Page 13-->
    <div class="g6-c1-s14-container">
      <div class="g6-c1-s14-content-section">
        <h1 class="g6-c1-s14-header">
          LEEP ASKED YOUR STUDENTS TO SHARE THEIR THOUGHTS ON THE FOLLOWING
          QUESTION…
        </h1>

        <div class="g6-c1-s14-question">
          I know what kind of life I want in my future
        </div>

        <div class="g6-c1-s14-responses">
          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ2OptionOne}% of Students
            </div>
            <div class="g6-c1-s14-response-text">
              I haven't thought about it
            </div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ2OptionTwo}% of Students
            </div>
            <div class="g6-c1-s14-response-text">A little bit</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ2OptionThree}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Kind of</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ2OptionFour}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Mostly</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ2OptionFive}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Yes, I can see it clearly</div>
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
        <img
          class="g6-c1-s14-image-placeholder"
          src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-discover.webp"
        />
      </div>
    </div>

    <!--Page 14-->
    <div class="g6-c1-s14-container">
      <div class="g6-c1-s14-content-section">
        <h1 class="g6-c1-s14-header">
          LEEP ASKED YOUR STUDENTS TO SHARE THEIR THOUGHTS ON THE FOLLOWING
          QUESTION…
        </h1>

        <div class="g6-c1-s14-question" style="font-size: medium">
          I feel like my school is helping me create a plan and giving me the
          tools I need to discover my purpose and figure out the best way to
          reach it.
        </div>

        <div class="g6-c1-s14-responses">
          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ8OptionOne}% of Students
            </div>
            <div class="g6-c1-s14-response-text" style="font-size: small">
              Yes, I feel supported and have a good plan.
            </div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ8OptionTwo}% of Students
            </div>
            <div class="g6-c1-s14-response-text" style="font-size: small">
              Kind of, but I still need more help figuring things out.
            </div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ8OptionThree}% of Students
            </div>
            <div class="g6-c1-s14-response-text" style="font-size: small">
              Still trying to decide that but would like more help definitely
            </div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ8OptionFour}% of Students
            </div>
            <div class="g6-c1-s14-response-text" style="font-size: small">
              Not really, I don’t feel like I have a clear plan yet.
            </div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekTwoQ8OptionFive}% of Students
            </div>
            <div class="g6-c1-s14-response-text" style="font-size: small">
              No, I don't feel like I’ve started thinking about my purpose yet.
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
        <img
          class="g6-c1-s14-image-placeholder"
          src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-discover.webp"
        />
      </div>
    </div>

    <!--Page 15-->
    <div class="g6-c1-s1-page">
      <div class="g6-c1-s1-container">
        <div class="g6-c1-s1-left-section">
          <img
            src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-forward.webp"
            alt="Failing Forward"
            class="g6-c1-s1-image-placeholder"
          />
        </div>

        <div class="g6-c1-s1-right-section">
          <div class="g6-c1-s1-main-content">
            <div class="g6-c1-s1-leep-title" style="color: black">
              Workshop #3
            </div>
            <div
              class="g6-c1-s1-chapter-title"
              style="color: rgb(116, 212, 116)"
            >
              FAILING FORWARD
            </div>
          </div>
        </div>
        <div class="logo_container">
          <img
            src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/footerImg.webp"
            alt="LEEP Logo"
            style="height: 40px; width: auto"
          />
          <div class="powered_by">
            <div>POWERED BY</div>
            <div style="font-weight: bold">OPEN MY NETWORK</div>
          </div>
        </div>
      </div>
    </div>

    <!--Page 16-->
    <div class="page">
      <div class="c5-slide5-container">
        <div class="c5-slide5-content-section">
          <div class="c5-slide5-purpose-statement">
            <h1 class="c5-slide5-purpose-title">Purpose Statement:</h1>
            <p class="c5-slide5-purpose-text">
              This workshop is designed to help 10th grade students shift their
              mindset around failure. Instead of seeing mistakes as setbacks,
              students will learn how to use failure as a stepping stone toward
              growth, resilience, and future success. It's about embracing
              challenges, learning from them, and continuing to move forward
              with confidence and purpose.
            </p>
          </div>

          <div class="c5-slide5-goal-statement">
            <h2 class="c5-slide5-goal-title">Goal Statement:</h2>
            <p class="c5-slide5-goal-text">
              By the end of this workshop, 10th grade students will understand
              the concept of “failing forward,” recognize how setbacks can lead
              to breakthroughs, and build the mindset and tools needed to keep
              progressing even when things don't go as planned. Students will
              leave with strategies to reflect, bounce back, and turn failure
              into fuel for their goals.
            </p>
          </div>
        </div>

        <div class="c5-slide5-image-section">
          <img
            src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-books.webp"
            alt="Students working on academic resume"
          />
        </div>
      </div>
    </div>

    <!--Page 17-->
    <div class="g6-c1-s14-container">
      <div class="g6-c1-s14-content-section">
        <h1 class="g6-c1-s14-header">
          LEEP ASKED YOUR STUDENTS TO SHARE THEIR THOUGHTS ON THE FOLLOWING
          QUESTION…
        </h1>

        <div class="g6-c1-s14-question">I SEE MISTAKES AS A WAY TO LEARN</div>

        <div class="g6-c1-s14-responses">
          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekThreeQ2OptionOne}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Never</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekThreeQ2OptionTwo}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Not Really</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekThreeQ2OptionThree}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Sometimes</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekThreeQ2OptionFour}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Yes</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekThreeQ2OptionFive}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Always</div>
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
        <img
          class="g6-c1-s14-image-placeholder"
          src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-forward.webp"
        />
      </div>
    </div>

    <!--Page 18-->
    <div class="g6-c1-s14-container">
      <div class="g6-c1-s14-content-section">
        <h1 class="g6-c1-s14-header">
          LEEP ASKED YOUR STUDENTS TO SHARE THEIR THOUGHTS ON THE FOLLOWING
          QUESTION…
        </h1>

        <div class="g6-c1-s14-question">
          I BOUNCE BACK QUICKLY AFTER GETTING A BAD GRADE OR FEEDBACK
        </div>

        <div class="g6-c1-s14-responses">
          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekThreeQ5OptionOne}% of Students
            </div>
            <div class="g6-c1-s14-response-text">I stay upset</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekThreeQ5OptionTwo}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Takes me a long time</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekThreeQ5OptionThree}% of Students
            </div>
            <div class="g6-c1-s14-response-text">I try</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekThreeQ5OptionFour}% of Students
            </div>
            <div class="g6-c1-s14-response-text">I recover</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekThreeQ5OptionFive}% of Students
            </div>
            <div class="g6-c1-s14-response-text">I bounce back fast</div>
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
        <img
          class="g6-c1-s14-image-placeholder"
          src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-forward.webp"
        />
      </div>
    </div>

    <!--Page 19-->
    <div class="g6-c1-s14-container">
      <div class="g6-c1-s14-content-section">
        <h1 class="g6-c1-s14-header">
          LEEP ASKED YOUR STUDENTS TO SHARE THEIR THOUGHTS ON THE FOLLOWING
          QUESTION…
        </h1>

        <div class="g6-c1-s14-question">
          WHEN SOMETHING DOESN'T GO AS PLANNED, I FIND ANOTHER WAY
        </div>

        <div class="g6-c1-s14-responses">
          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekThreeQ6OptionOne}% of Students
            </div>
            <div class="g6-c1-s14-response-text">I just stop</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekThreeQ6OptionTwo}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Not really</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekThreeQ6OptionThree}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Sometimes</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekThreeQ6OptionFour}% of Students
            </div>
            <div class="g6-c1-s14-response-text">I try</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekThreeQ6OptionFive}% of Students
            </div>
            <div class="g6-c1-s14-response-text">I always bounce back</div>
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
        <img
          class="g6-c1-s14-image-placeholder"
          src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-forward.webp"
        />
      </div>
    </div>

    <!--Page 20-->
    <div class="g6-c1-s1-page">
      <div class="g6-c1-s1-container">
        <div class="g6-c1-s1-left-section">
          <img
            src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-fixed.webp"
            class="g6-c1-s1-image-placeholder"
          />
        </div>

        <div class="g6-c1-s1-right-section">
          <div class="g6-c1-s1-main-content">
            <div class="g6-c1-s1-leep-title" style="color: black">
              Workshop #4
            </div>
            <div
              class="g6-c1-s1-chapter-title"
              style="color: rgb(116, 212, 116)"
            >
              GROWTH MINDSET
            </div>
          </div>
        </div>
        <div class="logo_container">
          <img
            src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/footerImg.webp"
            alt="LEEP Logo"
            style="height: 40px; width: auto"
          />
          <div class="powered_by">
            <div>POWERED BY</div>
            <div style="font-weight: bold">OPEN MY NETWORK</div>
          </div>
        </div>
      </div>
    </div>

    <!--Page 21-->
    <div class="page">
      <div class="c5-slide5-container">
        <div class="c5-slide5-content-section">
          <div class="c5-slide5-purpose-statement">
            <h1 class="c5-slide5-purpose-title">Purpose Statement:</h1>
            <p class="c5-slide5-purpose-text">
              This workshop is designed to help 10th grade students embrace the
              power of a Growth Mindset as they navigate the challenges and
              opportunities of high school. By shifting how they view effort,
              mistakes, and learning, students will begin to see every obstacle
              as a stepping stone toward improvement and long-term success.
            </p>
          </div>

          <div class="c5-slide5-goal-statement">
            <h2 class="c5-slide5-goal-title">Goal Statement:</h2>
            <p class="c5-slide5-goal-text">
              By the end of this workshop, 10th graders will be able to identify
              the key differences between a growth mindset and a fixed mindset,
              reflect on their current habits and beliefs, and develop
              strategies to stay resilient, take healthy risks, and grow through
              feedback. They will leave with practical tools to apply a growth
              mindset in school, relationships, and their future goals.
            </p>
          </div>
        </div>

        <div class="c5-slide5-image-section">
          <img
            src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-mindset.webp"
            alt="Students working on academic resume"
          />
        </div>
      </div>
    </div>

    <!--Page 22-->
    <div class="g6-c1-s14-container">
      <div class="g6-c1-s14-content-section">
        <h1 class="g6-c1-s14-header">
          LEEP ASKED YOUR STUDENTS TO SHARE THEIR THOUGHTS ON THE FOLLOWING
          QUESTION…
        </h1>

        <div class="g6-c1-s14-question">
          How often do you give yourself time to reflect and learn from
          mistakes?
        </div>

        <div class="g6-c1-s14-responses">
          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ8OptionOne}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Never</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ8OptionTwo}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Rarely</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ8OptionThree}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Sometimes</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ8OptionFour}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Often</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ8OptionFive}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Almost Always</div>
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
        <img
          class="g6-c1-s14-image-placeholder"
          src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-fixed.webp"
        />
      </div>
    </div>

    <!--Page 23-->
    <div class="g6-c1-s14-container">
      <div class="g6-c1-s14-content-section">
        <h1 class="g6-c1-s14-header">
          LEEP ASKED YOUR STUDENTS TO SHARE THEIR THOUGHTS ON THE FOLLOWING
          QUESTION…
        </h1>

        <div class="g6-c1-s14-question">
          I believe I can get smarter if I try.
        </div>

        <div class="g6-c1-s14-responses">
          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ1OptionOne}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Not at all</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ1OptionTwo}% of Students
            </div>
            <div class="g6-c1-s14-response-text">A little</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ1OptionThree}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Kind of</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ1OptionFour}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Yes</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ1OptionFive}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Absolutely</div>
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
        <img
          class="g6-c1-s14-image-placeholder"
          src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-fixed.webp"
        />
      </div>
    </div>

    <!--Page 24-->
    <div class="g6-c1-s14-container">
      <div class="g6-c1-s14-content-section">
        <h1 class="g6-c1-s14-header">
          LEEP ASKED YOUR STUDENTS TO SHARE THEIR THOUGHTS ON THE FOLLOWING
          QUESTION…
        </h1>

        <div class="g6-c1-s14-question">
          When someone gives you feedback, how do you use your time afterward?
        </div>

        <div class="g6-c1-s14-responses">
          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ9OptionOne}% of Students
            </div>
            <div class="g6-c1-s14-response-text">I ignore it</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ9OptionTwo}% of Students
            </div>
            <div class="g6-c1-s14-response-text">I get defensive or upset</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ9OptionThree}% of Students
            </div>
            <div class="g6-c1-s14-response-text">I think about it later</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ9OptionFour}% of Students
            </div>
            <div class="g6-c1-s14-response-text">
              I try to use it in my next assignment
            </div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ9OptionFive}% of Students
            </div>
            <div class="g6-c1-s14-response-text">
              I reflect and make time to improve right away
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
        <img
          class="g6-c1-s14-image-placeholder"
          src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-fixed.webp"
        />
      </div>
    </div>

    <!--Page 25-->
    <div class="g6-c1-s14-container">
      <div class="g6-c1-s14-content-section">
        <h1 class="g6-c1-s14-header">
          LEEP ASKED YOUR STUDENTS TO SHARE THEIR THOUGHTS ON THE FOLLOWING
          QUESTION…
        </h1>

        <div class="g6-c1-s14-question">
          How well do you connect your daily time choices to the future you
          want?
        </div>

        <div class="g6-c1-s14-responses">
          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ10OptionOne}% of Students
            </div>
            <div class="g6-c1-s14-response-text">
              I don't think about the future
            </div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ10OptionTwo}% of Students
            </div>
            <div class="g6-c1-s14-response-text">I wish I did more</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ10OptionThree}% of Students
            </div>
            <div class="g6-c1-s14-response-text">Sometimes I try</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ10OptionFour}% of Students
            </div>
            <div class="g6-c1-s14-response-text">I often connect the two</div>
          </div>

          <div class="g6-c1-s14-response-item">
            <div class="g6-c1-s14-percentage">
              ${weekFourQ10OptionFive}% of Students
            </div>
            <div class="g6-c1-s14-response-text">
              I always use time to build toward my future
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
        <img
          src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/leep-fixed.webp"
          class="g6-c1-s14-image-placeholder"
          alt="LEEP fixed"
        />
      </div>
    </div>

    <!--Page 26-->
    <div class="page">
      <div class="slide14-container">
        <div class="slide14-header">
          <h1 class="slide14-main-title">LEEP CHAPTER RECOMMENDATIONS</h1>
          <div class="slide14-subtitle">10TH GRADE CHAPTER #1</div>
        </div>

        <div class="slide14-content">
          <div class="slide14-recommendations-grid">
            <div class="slide14-left-column">
              <div class="slide14-recommendation">
                <div class="slide14-rec-title">RECOMMENDATION 1</div>
                <div class="slide14-rec-content">${recommendationOne}</div>
              </div>

              <div class="slide14-recommendation">
                <div class="slide14-rec-title">RECOMMENDATION 3</div>
                <div class="slide14-rec-content">${recommendationThree}</div>
              </div>
            </div>

            <div class="slide14-right-column">
              <div class="slide14-recommendation">
                <div class="slide14-rec-title">RECOMMENDATION 2</div>
                <div class="slide14-rec-content">${recommendationTwo}</div>
              </div>

              <div class="slide14-recommendation">
                <div class="slide14-rec-title">RECOMMENDATION 4</div>
                <div class="slide14-rec-content">${recommendationFour}</div>
              </div>
            </div>
          </div>

          <div class="slide14-image-container">
            <img
              src="${GRADE_10_CHAPTER_ONE_IMAGE_PATH}/recommendation.webp"
              alt="Team meeting"
              class="slide14-circle-image"
            />
          </div>
        </div>

        <div class="ninth-page-footer-to">
          <div class="ninth-page-school-info-to">
            ${renderSchoolInfo(schoolName, teacherName, section)}
          </div>
          <div class="ninth-page-powered-by-to">
            <img src="${FOOTER_IMAGE_PATH}/footer_logo.webp" alt="LEEP Logo" />
            <div class="ninth-page-powered-by-text-to">
              <div class="ninth-page-main-text-to">POWERED BY</div>
              <div class="ninth-page-main-text-to">OPEN MY NETWORK</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </body>
</html>
  `;
};
