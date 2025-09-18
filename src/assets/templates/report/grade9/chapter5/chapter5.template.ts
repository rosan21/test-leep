// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter5 } from "../../../../../modules/report/grade9/types";

// ============================================================================
// STYLE IMPORTS
// ============================================================================
import { chapterFiveStyles } from "../../../../styles/grades/grade9/chapter5.style";

// ============================================================================
// CONSTANTS IMPORTS
// ============================================================================
import { GRADE_9_CHAPTER_FIVE_IMAGE_PATH } from "../../../../../modules/report/grade9/utils/constants";
import { FOOTER_IMAGE_PATH } from "../../../../../modules/report/utils/constants";

// ============================================================================
//  UTILITY IMPORTS
// ============================================================================
import renderSchoolInfo from "../../../../../shared/utils/render-school-info.util";
/**
 * Generates the HTML template for Chapter 5 of the report.
 *
 * @param {IFinalResponseChapter5} params - Object containing all the necessary data for the report.
 * @returns {string} - HTML string representing the complete report.
 */
export const getChapterFiveHtmlTemplate = (params: IFinalResponseChapter5): string => {
  const {
    year,
    schoolName,
    teacherName,
    section,

    // Week 18 Q1 Responses
    weekEighteenQ1OptionOne,
    weekEighteenQ1OptionTwo,
    weekEighteenQ1OptionThree,
    weekEighteenQ1OptionFour,
    weekEighteenQ1OptionFive,

    // Week 18 Q2 Responses
    weekEighteenQ2OptionOne,
    weekEighteenQ2OptionTwo,
    weekEighteenQ2OptionThree,
    weekEighteenQ2OptionFour,
    weekEighteenQ2OptionFive,

    // Week 18 Q5 Responses
    weekEighteenQ5OptionOne,
    weekEighteenQ5OptionTwo,
    weekEighteenQ5OptionThree,
    weekEighteenQ5OptionFour,
    weekEighteenQ5OptionFive,

    // Week 18 Q7 Responses
    weekEighteenQ7OptionOne,
    weekEighteenQ7OptionTwo,
    weekEighteenQ7OptionThree,
    weekEighteenQ7OptionFour,
    weekEighteenQ7OptionFive,

    // Week 19 Q1 Responses
    weekNineteenQ1OptionOne,
    weekNineteenQ1OptionTwo,
    weekNineteenQ1OptionThree,
    weekNineteenQ1OptionFour,
    weekNineteenQ1OptionFive,

    // Week 19 Q2 Responses
    weekNineteenQ2OptionOne,
    weekNineteenQ2OptionTwo,
    weekNineteenQ2OptionThree,
    weekNineteenQ2OptionFour,
    weekNineteenQ2OptionFive,

    // Week 19 Q6 Responses
    weekNineteenQ6OptionOne,
    weekNineteenQ6OptionTwo,
    weekNineteenQ6OptionThree,
    weekNineteenQ6OptionFour,
    weekNineteenQ6OptionFive,

    // Week 20 Q1 Responses
    weekTwentyQ1OptionOne,
    weekTwentyQ1OptionTwo,
    weekTwentyQ1OptionThree,
    weekTwentyQ1OptionFour,
    weekTwentyQ1OptionFive,

    // Week 20 Q5 Responses
    weekTwentyQ5OptionOne,
    weekTwentyQ5OptionTwo,
    weekTwentyQ5OptionThree,
    weekTwentyQ5OptionFour,
    weekTwentyQ5OptionFive,

    // Week 21 Q1 Responses
    weekTwentyOneQ1OptionOne,
    weekTwentyOneQ1OptionTwo,
    weekTwentyOneQ1OptionThree,
    weekTwentyOneQ1OptionFour,
    weekTwentyOneQ1OptionFive,

    // Recommendations
    recommendationOne,
    recommendationTwo,
    recommendationThree,
    recommendationFour,
  } = params;

  return `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>LEEP Grade 9 Chapter 5 Report</title>
    <style>
      ${chapterFiveStyles}
    </style>
  </head>

  <body>
    <!--Page 1-->
    <div class="page">
      <div class="page_div">
        <!-- Left side - Image -->
        <div class="image_container">
          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/school_community_image.webp"
            alt="School community image"
          />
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
            <h1>CHAPTER <span class="chapter_highlight">5</span> REPORT</h1>
          </div>

          <!-- schoolName  -->
          <div class="data_div_bottom">
            <div class="school_name">${schoolName}</div>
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

    <!--Page 2-->
    <div class="page">
      <div class="secondPageFlex">
        <div class="image_section">
          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/students_with_leep_torch.webp"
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
        <h1>9<sup>TH</sup> GRADE DATA REPORT</h1>
        <p>Chapter 1 - INTRODUCTION TOWARDS GREATNESS</p>
      </div>

      <!-- Main Content -->
      <div class="content-page3">
        <!-- Left side illustration -->
        <div class="illustration-page3">
          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/educational_illustration_with_various_learning_icons.webp"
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
                  <span class="workshop-number-page3">WORKSHOP 18</span>
                </div>
                <div class="workshop-title-page3">
                  Week 18 Workshop - Academic Resume
                </div>
                <div class="workshop-description-page3">DESCRIPTION:</div>
              </div>

              <div class="workshop-item-page3 workshop-02-page3">
                <div class="workshop-header-page3">
                  <div class="workshop-icon-page3"></div>
                  <span class="workshop-number-page3">WORKSHOP 19</span>
                </div>
                <div class="workshop-title-page3">
                  Week 19 - Workshop - HS Plan and Journey
                </div>
                <div class="workshop-description-page3">DESCRIPTION:</div>
              </div>

              <div class="workshop-item-page3 workshop-03-page3">
                <div class="workshop-header-page3">
                  <div class="workshop-icon-page3"></div>
                  <span class="workshop-number-page3">WORKSHOP 20</span>
                </div>
                <div class="workshop-title-page3">
                  Week 20 Workshop - Goal Setting Part 1
                </div>
                <div class="workshop-description-page3">DESCRIPTION:</div>
              </div>
            </div>

            <!-- Right column -->
            <div class="workshop-column-page3">
              <div class="workshop-item-page3 workshop-04-page3">
                <div class="workshop-header-page3">
                  <div class="workshop-icon-page3"></div>
                  <span class="workshop-number-page3">WORKSHOP 21</span>
                </div>
                <div class="workshop-title-page3">
                  Week 21 Workshop - Goal Setting Part 2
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
      <div class="ch5-slide4-container">
        <div class="ch5-slide4-left">
          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/leep_academic_resume.webp"
            alt="Academic Resume Image"
            class="ch5-slide4-image"
          />
        </div>

        <div class="ch5-slide4-right">
          <h1 class="ch5-slide4-title">
            <span class="ch5-slide4-academic">ACADEMIC</span>
            <span class="ch5-slide4-resume">RESUME</span>
          </h1>
        </div>
      </div>
    </div>

    <!--Page 5-->
    <div class="page">
      <div class="c5-slide5-container">
        <div class="c5-slide5-content-section">
          <div class="c5-slide5-purpose-statement">
            <h1 class="c5-slide5-purpose-title">Purpose Statement:</h1>
            <p class="c5-slide5-purpose-text">
              Creating an academic resume in high school helps students keep
              track of their accomplishments—like coursework, extracurricular
              activities, awards, and work experience—so they are always ready
              to showcase their strengths to colleges, employers, and
              scholarship committees.
            </p>
          </div>

          <div class="c5-slide5-goal-statement">
            <h2 class="c5-slide5-goal-title">Goal Statement:</h2>
            <p class="c5-slide5-goal-text">
              The goal is to guide students in building a clear, organized
              record of their achievements and skills. This resume becomes a
              powerful tool for opening doors to future opportunities, helping
              them feel confident and prepared when it's time to apply.
            </p>
          </div>
        </div>

        <div class="c5-slide5-image-section">
          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/leep_academic.webp"
            alt="Students working on academic resume"
          />
        </div>
      </div>
    </div>

    <!--Page 6-->
    <div class="page11">
      <div class="page11Flex">
        <div class="c5-slide7-header" style="margin-bottom: 0px">
          <h1 class="c5-slide7-title" style="color: rgb(153, 225, 153)">
            LEEP ASKED YOUR STUDENTS...
          </h1>
          <p class="c5-slide7-question">
            Which extracurricular activities are you currently involved in or
            planning to join in high school?
          </p>
        </div>
        <div class="page11MiddleItems">
          <div class="page11Texts">
            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekEighteenQ1OptionOne}%</span> of
                Students
              </div>
              <div class="description">Sports teams</div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekEighteenQ1OptionTwo}%</span> of
                students
              </div>
              <div class="description">Music or arts clubs</div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekEighteenQ1OptionThree}%</span> of
                students
              </div>
              <div class="description">Academic honor societies</div>
            </div>
          </div>

          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/thinking.webp"
            id="page11Image"
            alt="Students studying"
          />

          <div class="page11Texts">
            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekEighteenQ1OptionFour}%</span> of
                Students
              </div>
              <div class="description">Community service organizations</div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekEighteenQ1OptionFive}%</span> of
                Students
              </div>
              <div class="description">None of the above</div>
            </div>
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

    <!--Page 7-->
    <div class="page c5-slide7">
      <div class="c5-slide7-header">
        <h1 class="c5-slide7-title">LEEP ASKED YOUR STUDENTS...</h1>
        <p class="c5-slide7-question">
          How likely are you to pursue any leadership roles during high school?
        </p>
      </div>

      <div class="c5-slide7-content">
        <div class="c5-slide7-option">
          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/very_unlikely.webp"
            class="c5-slide7-character"
          />
          <div class="c5-slide7-label">VERY UNLIKELY</div>
          <div class="c5-slide7-percentage">${weekEighteenQ2OptionOne}%</div>
        </div>

        <div class="c5-slide7-option">
          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/unlikely.webp"
            class="c5-slide7-character"
          />
          <div class="c5-slide7-label">UNLIKELY</div>
          <div class="c5-slide7-percentage">${weekEighteenQ2OptionTwo}%</div>
        </div>

        <div class="c5-slide7-option">
          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/neutral.webp"
            class="c5-slide7-character"
          />
          <div class="c5-slide7-label neutral">NEUTRAL</div>
          <div class="c5-slide7-percentage">${weekEighteenQ2OptionThree}%</div>
        </div>

        <div class="c5-slide7-option">
          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/likely.webp"
            class="c5-slide7-character"
          />
          <div class="c5-slide7-label">LIKELY</div>
          <div class="c5-slide7-percentage">${weekEighteenQ2OptionFour}%</div>
        </div>

        <div class="c5-slide7-option">
          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/very_likely.webp"
            class="c5-slide7-character"
          />
          <div class="c5-slide7-label">VERY LIKELY</div>
          <div class="c5-slide7-percentage">${weekEighteenQ2OptionFive}%</div>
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

    <!--Page 8-->
    <div class="ch2p6-page-wrapper">
      <div class="c5-slide7-header">
        <h1 class="c5-slide7-title" style="color: rgb(153, 225, 153)">
          LEEP ASKED YOUR STUDENTS...
        </h1>
        <p class="c5-slide7-question">
          How motivated are you to build your ACADEMIC RESUME AND SKILLS you
          learn in real –life scenarios outside of the workshop?
        </p>
      </div>

      <div class="ch2p6-content-flex">
        <div class="ch2p6-option-item ch2p6-option-one">
          <img src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/not_motivated.webp" />
          <div class="ch2p6-option-label">NOT MOTIVATED​</div>
          <div class="ch2p6-percentage">${weekEighteenQ5OptionOne}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-two">
          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/slightly_motivated.webp.webp"
          />
          <div class="ch2p6-option-label">SLIGHTLY MOTIVATED</div>
          <div class="ch2p6-percentage">${weekEighteenQ5OptionTwo}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-three">
          <img src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/neutral_.webp.webp" />
          <div class="ch2p6-option-label">NEUTRAL</div>
          <div class="ch2p6-percentage">${weekEighteenQ5OptionThree}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-four">
          <img src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/motivated.webp" />
          <div class="ch2p6-option-label">MOTIVATED</div>
          <div class="ch2p6-percentage">${weekEighteenQ5OptionFour}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-five">
          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/extremely_motivated.webp"
          />
          <div class="ch2p6-option-label">EXTREMELY MOTIVATED ​</div>
          <div class="ch2p6-percentage">${weekEighteenQ5OptionFive}%</div>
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
    <div class="page11">
      <div class="page11Flex">
        <div class="page11TopText">
          <div class="leep-title">LEEP ASKED YOUR STUDENTS...</div>
          <div class="question-text">
            What skills and strengths do you want to highlight MOST in your
            academic resume?
          </div>
        </div>

        <div class="page11MiddleItems">
          <div class="page11Texts">
            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekEighteenQ7OptionOne}%</span> of
                Students
              </div>
              <div class="description">Leadership & Teamwork</div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekEighteenQ7OptionTwo}%</span> of
                students
              </div>
              <div class="description">Academic Achievements & Awards</div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekEighteenQ7OptionThree}%</span> of
                students
              </div>
              <div class="description">
                Community services and volunteer work
              </div>
            </div>
          </div>

          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/thinking.webp"
            id="page11Image"
            alt="Students studying"
          />

          <div class="page11Texts">
            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekEighteenQ7OptionFour}%</span> of
                Students
              </div>
              <div class="description">
                Special talents or skills ( musical ability, artistic talent
                etc. )
              </div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekEighteenQ7OptionFive}%</span> of
                Students
              </div>
              <div class="description">Not sure yet</div>
            </div>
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

    <!--Page 10-->
    <div class="c5-s10-container">
      <img
        src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/high_school_plan.webp"
        class="c5-s10-left-section"
      />

      <div class="c5-s10-right-section">
        <h1 class="c5-s10-right-title">High School</h1>
        <h2 class="c5-s10-right-subtitle">Plan & Journey</h2>

        <div class="c5-s10-logo-container">
          <img
            src="${FOOTER_IMAGE_PATH}/footer_logo.webp"
            class="c5-s10-logo-placeholder"
          />
          <div class="c5-s10-powered-text">
            <span>POWERED BY</span>
            <span>OPEN MY NETWORK</span>
          </div>
        </div>
      </div>
    </div>

    <!--Page 11-->
    <div class="c5-s10-container">
      <img
        src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/high_school_plan.webp"
        class="c5-s10-left-section"
      />

      <div class="c5-s10-right-section">
        <div class="content-section">
          <h3 class="section-title purpose-title">Purpose Statement:</h3>
          <p class="section-text">
            The purpose of building a high school plan is to help students
            create a clear path toward a successful future. It gives them
            direction, supports smart decision-making, and prepares them for
            life after graduation—whether that means college, a career, or
            another chosen path.
          </p>
        </div>

        <div class="content-section">
          <h3 class="section-title goal-title">Goal Statement:</h3>
          <p class="section-text">
            The goal is for students to discover their strengths, set meaningful
            goals, and make the most of every class, activity, and opportunity.
            With the right plan, students can take each step of high school with
            purpose and confidence.
          </p>
        </div>

        <div class="c5-s10-logo-container">
          <img
            src="${FOOTER_IMAGE_PATH}/footer_logo.webp"
            class="c5-s10-logo-placeholder"
          />
          <div class="c5-s10-powered-text">
            <span>POWERED BY</span>
            <span>OPEN MY NETWORK</span>
          </div>
        </div>
      </div>
    </div>

    <!--Page 12-->
    <div class="page11">
      <div class="page11Flex">
        <div class="page11TopText">
          <div class="leep-title">LEEP ASKED YOUR STUDENTS...</div>
          <div class="question-text">
            What are the most important skills and strengths you want to
            highlight in your academic resume?
          </div>
        </div>

        <div class="page11MiddleItems">
          <div class="page11Texts">
            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekNineteenQ1OptionOne}%</span> of
                Students
              </div>
              <div class="description">
                STEM (Science, Technology, Engineering, Mathematics)
              </div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekNineteenQ1OptionTwo}%</span> of
                students
              </div>
              <div class="description">
                Humanities (Social Sciences, Languages, Arts)
              </div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekNineteenQ1OptionThree}%</span> of
                students
              </div>
              <div class="description">Business and Economics</div>
            </div>
          </div>

          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/thinking.webp"
            id="page11Image"
            alt="Students studying"
          />

          <div class="page11Texts">
            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekNineteenQ1OptionFour}%</span> of
                Students
              </div>
              <div class="description">Healthcare and Medicine</div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekNineteenQ1OptionFive}%</span> of
                Students
              </div>
              <div class="description">Undecided</div>
            </div>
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

    <!--Page 13-->
    <div class="page11">
      <div class="page11Flex">
        <div class="page11TopText">
          <div class="leep-title">LEEP ASKED YOUR STUDENTS...</div>
          <div class="question-text">
            How do you plan to balance academic studies and extracurricular
            activities in high school?
          </div>
        </div>

        <div class="page11MiddleItems">
          <div class="page11Texts">
            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekNineteenQ2OptionOne}%</span> of
                Students
              </div>
              <div class="description">
                Prioritize academics and limit extracurricular involvement
              </div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekNineteenQ2OptionTwo}%</span> of
                students
              </div>
              <div class="description">
                Participate in a few meaningful extracurricular activities
              </div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekNineteenQ2OptionThree}%</span> of
                students
              </div>
              <div class="description">
                Engage in a wide range of extracurricular activities
              </div>
            </div>
          </div>

          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/thinking.webp"
            id="page11Image"
            alt="Students studying"
          />

          <div class="page11Texts">
            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekNineteenQ2OptionFour}%</span> of
                Students
              </div>
              <div class="description">Focus solely on academics</div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekNineteenQ2OptionFive}%</span> of
                Students
              </div>
              <div class="description">Not sure yet</div>
            </div>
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

    <!--Page 14-->
    <div class="page11">
      <div class="page11Flex">
        <div class="page11TopText">
          <div class="leep-title">LEEP ASKED YOUR STUDENTS...</div>
          <div class="question-text">
            How do you plan to take advantage of high school resources and
            support systems to achieve your academic and personal goals?
          </div>
        </div>

        <div class="page11MiddleItems">
          <div class="page11Texts">
            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekNineteenQ6OptionOne}%</span> of
                Students
              </div>
              <div class="description">
                Join academic clubs and organizations
              </div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekNineteenQ6OptionTwo}%</span> of
                students
              </div>
              <div class="description">
                Seek help from teachers and counselors when needed
              </div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekNineteenQ6OptionThree}%</span> of
                students
              </div>
              <div class="description">
                Participate in study groups and tutoring sessions
              </div>
            </div>
          </div>

          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/thinking.webp"
            id="page11Image"
            alt="Students studying"
          />

          <div class="page11Texts">
            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekNineteenQ6OptionFour}%</span> of
                Students
              </div>
              <div class="description">
                Attend workshops on time management and study skills
              </div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekNineteenQ6OptionFive}%</span> of
                Students
              </div>
              <div class="description">Unsure of my approach yet</div>
            </div>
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

    <!--Page 15-->
    <div class="page">
      <div class="ch5-slide4-container">
        <div class="ch5-slide4-left-new">
          <h1 class="ch5-slide4-title">
            <span class="ch5-slide4-academic">Goal</span>
            <span class="ch5-slide4-resume">Setting</span>
          </h1>
        </div>

        <div class="ch5-slide4-right-new">
          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/test.webp"
            alt="Academic Resume Image"
            class="ch5-slide4-image"
          />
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
              To equip students with the skills to set clear, realistic, and
              actionable goals that support their academic growth, personal
              development, and future aspirations.
            </p>
          </div>

          <div class="c5-slide5-goal-statement">
            <h2 class="c5-slide5-goal-title">Goal Statement:</h2>
            <p class="c5-slide5-goal-text">
              Students will learn how to create and apply SMART goals—Specific,
              Measurable, Achievable, Relevant, and Time-bound—to successfully
              navigate current school responsibilities and plan for future
              milestones in high school, college, and life beyond.
            </p>
          </div>
        </div>

        <div class="c5-slide5-image-section">
          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/goal.webp"
            alt="Students working on academic resume"
          />
        </div>
      </div>
    </div>

    <!--Page 17-->
    <div class="page11">
      <div class="page11Flex">
        <div class="page11TopText">
          <div class="leep-title">LEEP ASKED YOUR STUDENTS...</div>
          <div class="question-text">
            How do you plan to set and track your academic goals throughout high
            school?
          </div>
        </div>

        <div class="page11MiddleItems">
          <div class="page11Texts">
            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekTwentyQ1OptionOne}%</span> of
                Students
              </div>
              <div class="description">
                Creating a study schedule and planner
              </div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekTwentyQ1OptionTwo}%</span> of
                students
              </div>
              <div class="description">Using goal-setting apps or tools</div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekTwentyQ1OptionThree}%</span> of
                students
              </div>
              <div class="description">
                Seeking guidance from teachers or counselors
              </div>
            </div>
          </div>

          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/thinking.webp"
            id="page11Image"
            alt="Students studying"
          />

          <div class="page11Texts">
            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekTwentyQ1OptionFour}%</span> of
                Students
              </div>
              <div class="description">
                Sharing goals with friends or family for accountability
              </div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekTwentyQ1OptionFive}%</span> of
                Students
              </div>
              <div class="description">Unsure of my approach yet</div>
            </div>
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

    <!--Page 18-->
    <div class="page11">
      <div class="page11Flex">
        <div class="page11TopText">
          <div class="leep-title">LEEP ASKED YOUR STUDENTS...</div>
          <div class="question-text">
            Have you set both short-term and long-term goals for high school and
            beyond?
          </div>
        </div>

        <div class="page11MiddleItems">
          <div class="page11Texts">
            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekTwentyQ5OptionOne}%</span> of
                Students
              </div>
              <div class="description">
                Yes, I have clear goals for both timeframes
              </div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekTwentyQ5OptionTwo}%</span> of
                students
              </div>
              <div class="description">
                I've set some short-term goals, but long-term goals are unclear
              </div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekTwentyQ5OptionThree}%</span> of
                students
              </div>
              <div class="description">
                I've set some long-term goals, but short-term goals are unclear
              </div>
            </div>
          </div>

          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/thinking.webp"
            id="page11Image"
            alt="Students studying"
          />

          <div class="page11Texts">
            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekTwentyQ5OptionFour}%</span> of
                Students
              </div>
              <div class="description">I haven't set any goals yet</div>
            </div>

            <div class="page11Text">
              <div class="page11BoldText">
                <span class="percentage">${weekTwentyQ5OptionFive}%</span> of
                Students
              </div>
              <div class="description">
                I'm not sure how to differentiate between short-term and
                long-term goals
              </div>
            </div>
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

    <!--Page 19-->
    <div class="ch2p6-page-wrapper">
      <div class="c5-slide7-header">
        <h1 class="c5-slide7-title" style="color: rgb(153, 225, 153)">
          LEEP ASKED YOUR STUDENTS...
        </h1>
        <p class="c5-slide7-question">
          How do you feel about setting SMART goals for your high school journey
          in the high school community?
        </p>
      </div>

      <div class="ch2p6-content-flex">
        <div class="ch2p6-option-item ch2p6-option-one">
          <img src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/not_motivated.webp" />
          <div class="ch2p6-option-label">
            Overwhelmed. Goal setting seems like a lot of work ​
          </div>
          <div class="ch2p6-percentage">${weekTwentyOneQ1OptionOne}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-two">
          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/slightly_motivated.webp.webp"
          />
          <div class="ch2p6-option-label">
            Indifferent. I'm not too concerned about setting goals
          </div>
          <div class="ch2p6-percentage">${weekTwentyOneQ1OptionTwo}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-three">
          <img src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/neutral_.webp.webp" />
          <div class="ch2p6-option-label">
            Nervous. I'm not sure how to set specific goals yet
          </div>
          <div class="ch2p6-percentage">${weekTwentyOneQ1OptionThree}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-four">
          <img src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/motivated.webp" />
          <div class="ch2p6-option-label">
            Confident. I know setting SMART goals will help me succeed
          </div>
          <div class="ch2p6-percentage">${weekTwentyOneQ1OptionFour}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-five">
          <img
            src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/extremely_motivated.webp"
          />
          <div class="ch2p6-option-label">
            Excited! I love setting clear and achievable goals
          </div>
          <div class="ch2p6-percentage">${weekTwentyOneQ1OptionFive}%</div>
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

    <!--Page 20-->
    <div class="page">
      <div class="slide14-container">
        <div class="slide14-header">
          <h1 class="slide14-main-title">LEEP CHAPTER RECOMMENDATIONS</h1>
          <div class="slide14-subtitle">9TH GRADE CHAPTER #5</div>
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
              src="${GRADE_9_CHAPTER_FIVE_IMAGE_PATH}/recommendation.png"
              alt="Team meeting"
              class="slide14-circle-image"
            />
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
  </body>
</html>
  `;
};
