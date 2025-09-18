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
import { FOOTER_IMAGE_PATH } from "../../../../../modules/report/utils/constants";
import { GRADE_9_CHAPTER_TWO_IMAGE_PATH } from "../../../../../modules/report/grade9/utils/constants";

// ============================================================================
//  UTILITY IMPORTS
// ============================================================================
import meterImage from "../../../../../shared/utils/meter-image.util";
import renderSchoolInfo from "../../../../../shared/utils/render-school-info.util";

/**
 * Generates the HTML template for Chapter 2 report
 *
 * @param {IFinalResponseChapter2} params - The parameters containing chapter data
 * @return {string} - The complete HTML template as a string
 */
export const getChapterTwoHtmlTemplate = (params: IFinalResponseChapter2): string => {
  const {
    year,
    schoolName,
    teacherName,
    section,

    // Week 5 Question 1 responses
    weekFiveQ1OptionOne,
    weekFiveQ1OptionTwo,
    weekFiveQ1OptionThree,
    weekFiveQ1OptionFour,
    weekFiveQ1OptionFive,

    // Week 5 Question 2 responses
    weekFiveQ2OptionOne,
    weekFiveQ2OptionTwo,
    weekFiveQ2OptionThree,
    weekFiveQ2OptionFour,
    weekFiveQ2OptionFive,

    // Week 6 Question 1 responses
    weekSixQ1MostResponse,
    weekSixQ1MostResponsePercentage,
    weekSixQ2MostResponse,
    weekSixQ2MostResponsePercentage,

    uncommitted,
    notSure,
    committed,

    // Week 8 Question 1, 2 & 6 responses
    weekEightQ1TotalPercentage,
    weekEightQ2TotalPercentage,
    weekEightQ6TotalPercentage,

    // Week 9 Question 2 responses
    weekNineQ2OptionOne,
    weekNineQ2OptionTwo,
    weekNineQ2OptionThree,
    weekNineQ2OptionFour,
    weekNineQ2OptionFive,

    // Week 9 Question 7 responses
    weekNineQ7OptionOne,
    weekNineQ7OptionTwo,
    weekNineQ7OptionThree,
    weekNineQ7OptionFour,
    weekNineQ7OptionFive,

    // Recommendations
    recommendationOne,
    recommendationTwo,
    recommendationThree,
  } = params;
  // Create an array for week nine Q7 percentages
  const weekNineQ7 = [
    Number(weekNineQ7OptionOne),
    Number(weekNineQ7OptionTwo),
    Number(weekNineQ7OptionThree),
    Number(weekNineQ7OptionFour),
    Number(weekNineQ7OptionFive),
  ];

  const weekNineQ7meterImage = meterImage(weekNineQ7);

  return `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>PPT to PDF</title>
  </head>
  <style>
    ${chapterTwoStyles}
  </style>

  <body>
    <!--Page 1-->
    <div class="page">
      <div class="page_div">
        <!-- Left side - Image -->
        <div class="image_container">
          <img
            src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/school_community_image.webp"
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
            <h1>CHAPTER <span class="chapter_highlight">2</span> REPORT</h1>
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
            src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/students_with_leep_torch.webp"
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
        <p>Chapter 2 - INTRODUCTION TOWARDS GREATNESS</p>
      </div>

      <!-- Main Content -->
      <div class="content-page3">
        <!-- Left side illustration -->
        <div class="illustration-page3">
          <img
            src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/educational_illustration_with_various_learning_icons.webp"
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
                  <span class="workshop-number-page3">WORKSHOP 05</span>
                </div>
                <div class="workshop-title-page3">GROWTH VS FIXED MINDSET</div>
                <div class="workshop-description-page3">DESCRIPTION:</div>
              </div>

              <div class="workshop-item-page3 workshop-02-page3">
                <div class="workshop-header-page3">
                  <div class="workshop-icon-page3"></div>
                  <span class="workshop-number-page3">WORKSHOP 06 + 07</span>
                </div>
                <div class="workshop-title-page3">
                  Freshman Year – How to Plug in?
                </div>
                <div class="workshop-description-page3">DESCRIPTION:</div>
              </div>

              <div class="workshop-item-page3 workshop-03-page3">
                <div class="workshop-header-page3">
                  <div class="workshop-icon-page3"></div>
                  <span class="workshop-number-page3">WORKSHOP 08</span>
                </div>
                <div class="workshop-title-page3">
                  High School LEEP Portfolio
                </div>
                <div class="workshop-description-page3">DESCRIPTION:</div>
              </div>
            </div>

            <!-- Right column -->
            <div class="workshop-column-page3">
              <div class="workshop-item-page3 workshop-04-page3">
                <div class="workshop-header-page3">
                  <div class="workshop-icon-page3"></div>
                  <span class="workshop-number-page3">WORKSHOP 09</span>
                </div>
                <div class="workshop-title-page3">
                  My High School Community Who Do I Have? 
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
    <div class="tenth-page">
      <img
        src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/student_studying.webp"
        alt="Students studying"
        class="tenth-page-background-image"
      />
      <div class="tenth-page-content">
        <h1 class="tenth-page-main-title">
          GROWTH VS. FIXED MINDSET FOR STUDETNS
        </h1>
        <p class="tenth-page-subtitle">
          Student shared how they plan to spend most their time to be successful
          in high school
        </p>
      </div>
    </div>

    <!--Page 5-->
    <div class="pageWrapper">
      <div class="chapter2-page5">
        <div class="chapter2-page5-container">
          <div class="chapter2-page5-text-section">
            <p class="chapter2-page5-definition-paragraph">
              Students explored the key differences<br />
              between a
              <span class="chapter2-page5-growth-term">growth mindset</span> and
              a
              <span class="chapter2-page5-fixed-term"
                >fixed<br />
                mindset</span
              >.
            </p>

            <p class="chapter2-page5-definition-paragraph">
              A
              <span class="chapter2-page5-growth-term">growth mindset</span> is
              the belief that<br />
              abilities and intelligence can develop<br />
              through hard work, learning, and<br />
              persistence.
            </p>

            <p class="chapter2-page5-definition-paragraph">
              In contrast, a
              <span class="chapter2-page5-fixed-term">fixed mindset</span> is
              the belief<br />
              that talents and intelligence are static,<br />
              meaning they cannot change much.
            </p>
          </div>

          <div class="chapter2-page5-image-section">
            <img
              src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/students_looking_at_growth_mindset_vs_fixed_mindset_chalkboard.webp"
              alt="Students looking at Growth Mindset vs Fixed Mindset chalkboard"
              class="chapter2-page5-student-image"
            />
          </div>
        </div>
      </div>
    </div>

    <!--Page 6-->
    <div class="ch2p6-page-wrapper">
      <div class="ch2p6-header">
        ON A SCALE OF 1 TO 5, HOW MUCH DO YOUR STUDENTS BELIEVE THEY CAN IMPROVE
        THEIR ABILITIES AND INTELLIGENCE THROUGH EFFORT?
      </div>

      <div class="ch2p6-content-flex">
        <div class="ch2p6-option-item ch2p6-option-one">
          <img
            src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/not_at_all.webp"
            alt="Not at all"
          />
          <div class="ch2p6-option-label">NOT AT ALL (1)</div>
          <div class="ch2p6-percentage">${weekFiveQ1OptionOne}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-two">
          <img
            src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/slightly.webp"
            alt="Slightly"
          />
          <div class="ch2p6-option-label">SLIGHTLY (2)</div>
          <div class="ch2p6-percentage">${weekFiveQ1OptionTwo}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-three">
          <img
            src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/indifferent.webp"
            alt="Indifferent"
          />
          <div class="ch2p6-option-label">INDIFFERENT (3)</div>
          <div class="ch2p6-percentage">${weekFiveQ1OptionThree}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-four">
          <img
            src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/quite_a_bit.webp"
            alt="Quite a bit"
          />
          <div class="ch2p6-option-label">QUITE A BIT (4)</div>
          <div class="ch2p6-percentage">${weekFiveQ1OptionFour}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-five">
          <img
            src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/completely.webp"
            alt="Completely"
          />
          <div class="ch2p6-option-label">COMPLETELY (5)</div>
          <div class="ch2p6-percentage">${weekFiveQ1OptionFive}%</div>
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

    <!--Page 7-->
    <div class="ch2p6-page-wrapper">
      <div class="ch2p6-header">
        HOW DO YOUR STUDENTS FEEL ABOUT FACING SETBACKS AND FAILURES IN THEIR
        ACADEMIC OR PERSONAL LIFE?
      </div>

      <div class="ch2p6-content-flex">
        <div class="ch2p6-option-item ch2p6-option-one">
          <img src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/giveup.webp" />
          <div class="ch2p6-option-label">GIVE UP</div>
          <div class="ch2p6-percentage">${weekFiveQ2OptionOne}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-two">
          <img src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/demotivated.webp" />
          <div class="ch2p6-option-label">DEMOTIVATED</div>
          <div class="ch2p6-percentage">${weekFiveQ2OptionTwo}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-three">
          <img src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/indifferent_.webp" />
          <div class="ch2p6-option-label">INDIFFERENT</div>
          <div class="ch2p6-percentage">${weekFiveQ2OptionThree}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-four">
          <img
            src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/try_to_be_positive.webp"
          />
          <div class="ch2p6-option-label">TRY TO BE POSITIVE</div>
          <div class="ch2p6-percentage">${weekFiveQ2OptionFour}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-five">
          <img src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/learn_and_grow.webp" />
          <div class="ch2p6-option-label">LEARN AND GROW</div>
          <div class="ch2p6-percentage">${weekFiveQ2OptionFive}%</div>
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

    <!--Page 8-->
    <div class="tenth-page">
      <img
        src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/students_studying_in_ground.webp"
        alt="Students studying in ground"
        class="tenth-page-background-image"
      />
      <div class="tenth-page-content">
        <h1 class="tenth-page-main-title">
          How are your students planning to get involved?
        </h1>
      </div>
    </div>

    <!--Page 9-->
    <div class="ch2p9-pageWrapper">
      <div class="ch2p9-page">
        <div class="ch2p9-container">
          <h1 class="ch2p9-main-title">
            HERE'S WHAT YOUR STUDENTS ARE SAYING ABOUT HOW THEY PLAN TO GET
            INVOLVED IN THEIR NEW HIGH SCHOOL
          </h1>

          <div class="ch2p9-content-wrapper">
            <div class="ch2p9-image-container">
              <img
                src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/students_in_school_courtyard.webp"
                alt="Students in school courtyard"
              />
            </div>

            <div class="ch2p9-content-container">
              <div class="ch2p9-question-block">
                <div class="ch2p9-question-text">
                  Which activities are you most worried about plugging into high
                  school?
                </div>
                <div class="ch2p9-answer-highlight">
                  ${weekSixQ1MostResponse} WITH
                  ${weekSixQ1MostResponsePercentage}%
                </div>
              </div>

              <div class="ch2p9-question-block">
                <div class="ch2p9-question-text">
                  Which activities are you most excited to get involved in?
                </div>
                <div class="ch2p9-answer-highlight">
                  ${weekSixQ2MostResponse} WITH
                  ${weekSixQ2MostResponsePercentage}%
                </div>
              </div>

              <div class="ch2p9-question-block">
                <div class="ch2p9-question-text">
                  How determined are you to finish high school and earn your
                  diploma?
                </div>
                <div class="ch2p9-answer-highlight">
                  Uncommitted: ${uncommitted}%<br />
                  Not Sure How Committed: ${notSure}%<br />
                  Committed: ${committed}%
                </div>
              </div>
            </div>
          </div>

          <div class="eighth-page-footer">
            <div class="eighth-page-school-info">
              ${renderSchoolInfo(schoolName, teacherName, section)}
            </div>
            <div class="eighth-page-powered-by">
              <img
                src="${FOOTER_IMAGE_PATH}/footer_logo.webp"
                alt="LEEP Logo"
              />
              <div class="eighth-page-powered-by-text">
                <div class="eighth-page-main-text">POWERED BY</div>
                <div class="eighth-page-main-text">OPEN MY NETWORK</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!--Page 10-->
    <div class="tenth-page">
      <img
        src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/leep_high_portfolio.webp"
        alt="Leep High Portfolio"
        class="tenth-page-background-image"
        style="object-position: top; object-fit: cover"
      />
      <div class="tenth-page-content">
        <h1 class="tenth-page-main-title">LEEP High School Portfolio</h1>
      </div>
    </div>

    <!--Page 11-->
    <div class="pageWrapper">
      <div class="chapter2-page5">
        <div class="chapter2-page5-container">
          <div class="chapter2-page5-text-section">
            <h1 style="font-size: 3.5rem">The Goal</h1>
            <p class="chapter2-page5-definition-paragraph">
              Build a dynamic High School Portfolio starting in 9th grade,
              showcasing achievements, skills, and experiences that set your
              students up for success in college, career, and beyond
            </p>

            <p class="chapter2-page5-definition-paragraph">
              <span style="color: rgb(129, 188, 208)"
                >First Milestone 9th Grade</span
              ><br />
              Set the foundation by exploring interests, setting academic and
              personal goals, and starting to document achievements, projects,
              and extracurricular activities.
            </p>
          </div>

          <div class="chapter2-page5-image-section">
            <img
              src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/leep_high_portfolio_.webp"
              alt="Leep High Portfolio"
              class="chapter2-page5-student-image"
            />
          </div>
        </div>
      </div>
    </div>

    <!--Page 12-->
    <div class="chapter2-page12-container">
      <div class="chapter2-page12-main-title">HIGH SCHOOL PORTFOLIO</div>

      <div class="chapter2-page12-content-wrapper">
        <div class="chapter2-page12-questions-section">
          <div class="chapter2-page12-question-item">
            <div class="chapter2-page12-question-diamond"></div>
            <div class="chapter2-page12-question-content">
              <div class="chapter2-page12-question-title">QUESTION 1</div>
              <p class="chapter2-page12-question-text">
                Percentage <strong>${weekEightQ1TotalPercentage}</strong> of
                students who have better understanding of importance of high
                school portfolio
                <span class="chapter2-page12-highlight"
                  >(total from C – E)</span
                >
              </p>
            </div>
          </div>

          <div class="chapter2-page12-question-item">
            <div class="chapter2-page12-question-diamond q2"></div>
            <div class="chapter2-page12-question-content">
              <div class="chapter2-page12-question-title">QUESTION 2</div>
              <p class="chapter2-page12-question-text">
                Percentage <strong>${weekEightQ2TotalPercentage}</strong> of
                students who feel better prepared in creating a high school
                portfolio
                <span class="chapter2-page12-highlight"
                  >(total from C – E)</span
                >
              </p>
            </div>
          </div>

          <div class="chapter2-page12-question-item">
            <div class="chapter2-page12-question-diamond q3"></div>
            <div class="chapter2-page12-question-content">
              <div class="chapter2-page12-question-title">QUESTION 6</div>
              <p class="chapter2-page12-question-text">
                Percentage <strong>${weekEightQ6TotalPercentage}</strong> of
                students who would like more time and guidance building their
                Portfolio?
                <span class="chapter2-page12-highlight"
                  >(total from A – C)</span
                >
              </p>
            </div>
          </div>
        </div>

        <div class="chapter2-page12-image-section">
          <img
            src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/digital_portfolio_illustration.webp"
            alt="Digital Portfolio Illustration"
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

    <!--Page 13-->
    <div class="tenth-page">
      <img
        src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/leep_school_community_challenge.webp"
        alt="LEEP School Community Challenge"
        class="tenth-page-background-image"
      />
      <div class="tenth-page-content">
        <h1 class="tenth-page-main-title">YOUR HIGH SCHOOL COMMUNITY</h1>
      </div>
    </div>

    <!--Page 14-->
    <div class="ch2p6-page-wrapper">
      <div class="ch2p6-header">
        ARE YOUR STUDENTS AWARE OF THE RESOURCES AT YOUR SCHOOL TO SUPPORT THEIR
        STUDENT JOURNEY
      </div>

      <div class="ch2p6-content-flex">
        <div class="ch2p6-option-item ch2p6-option-one">
          <img src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/giveup.webp" />
          <div class="ch2p6-option-label">NO, NOT REALLY</div>
          <div class="ch2p6-percentage">${weekNineQ2OptionOne}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-two">
          <img src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/demotivated.webp" />
          <div class="ch2p6-option-label">BELOW AVERAGE</div>
          <div class="ch2p6-percentage">${weekNineQ2OptionTwo}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-three">
          <img src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/indifferent_.webp" />
          <div class="ch2p6-option-label">AVERAGE</div>
          <div class="ch2p6-percentage">${weekNineQ2OptionThree}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-four">
          <img
            src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/try_to_be_positive.webp"
          />
          <div class="ch2p6-option-label">YES, ABOVE AVERAGE</div>
          <div class="ch2p6-percentage">${weekNineQ2OptionFour}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-five">
          <img src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/learn_and_grow.webp" />
          <div class="ch2p6-option-label">DEFINITELY CLEAR</div>
          <div class="ch2p6-percentage">${weekNineQ2OptionFive}%</div>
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

    <!--Page 15-->
    <div class="page">
      <div class="fifthPageFlex">
        <div class="page-title">
          Here's how your students rate their overall experience within their
          first 60 days in high school:
        </div>
        <div class="gauge-container">
          <img
            src="${weekNineQ7meterImage}"
            alt="Student Rating Meter"
            class="meter-image"
          />
        </div>

        <div class="studentReview">
          <div class="eachReview">
            <div>POOR</div>
            <div>${weekNineQ7OptionOne}%</div>
          </div>
          <div class="eachReview">
            <div>BELOW AVERAGE</div>
            <div>${weekNineQ7OptionTwo}%</div>
          </div>
          <div class="eachReview">
            <div>AVERAGE</div>
            <div>${weekNineQ7OptionThree}%</div>
          </div>
          <div class="eachReview">
            <div>ABOVE AVERAGE</div>
            <div>${weekNineQ7OptionFour}%</div>
          </div>
          <div class="eachReview">
            <div>EXCELLENT</div>
            <div>${weekNineQ7OptionFive}%</div>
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

    <!--Page 16-->
    <div class="page">
      <div class="slide14-container">
        <div class="slide14-header">
          <h1 class="slide14-main-title">LEEP CHAPTER RECOMMENDATIONS</h1>
          <div class="slide14-subtitle">9TH GRADE CHAPTER #2</div>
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
            </div>
          </div>

          <div class="slide14-image-container">
            <img
              src="${GRADE_9_CHAPTER_TWO_IMAGE_PATH}/leep_chapter_recommendation.webp"
              alt="LEEP Chapter Recommendation"
              class="slide14-circle-image"
            />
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
