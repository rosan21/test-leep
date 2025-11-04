// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter3 } from "../../../../../modules/report/grade9/types";

// ============================================================================
// STYLE IMPORTS
// ============================================================================
import { chapterThreeStyles } from "../../../../styles/grades/grade9/chapter3.style";

// ============================================================================
// CONSTANTS IMPORTS
// ============================================================================
import { FOOTER_IMAGE_PATH } from "../../../../../modules/report/utils/constants";
import { GRADE_9_CHAPTER_THREE_IMAGE_PATH } from "../../../../../modules/report/grade9/utils/constants";

// ============================================================================
//  UTILITY IMPORTS
// ============================================================================
import meterImage from "../../../../../shared/utils/meter-image.util";
import renderSchoolInfo from "../../../../../shared/utils/render-school-info.util";

/**
 * Generates the HTML template for Chapter 3 of the report.
 *
 * @param {IFinalResponseChapter3} params - Object containing all the necessary data for the report.
 * @returns {string} - HTML string representing the complete report.
 */
export const getChapterThreeHtmlTemplate = (params: IFinalResponseChapter3): string => {
  const {
    year,
    schoolName,
    teacherName,
    section,

    // Week 10 & 11 Question 1 responses
    weekTenAndElevenQ1OptionOne,
    weekTenAndElevenQ1OptionTwo,
    weekTenAndElevenQ1OptionThree,
    weekTenAndElevenQ1OptionFour,
    weekTenAndElevenQ1OptionFive,

    // Week 10 & 11 Question 2 responses
    weekTenAndElevenQ2OptionOne,
    weekTenAndElevenQ2OptionTwo,
    weekTenAndElevenQ2OptionThree,
    weekTenAndElevenQ2OptionFour,
    weekTenAndElevenQ2OptionFive,

    // Week 10 & 11 Question 6 responses
    weekTenAndElevenQ6OptionOne,
    weekTenAndElevenQ6OptionTwo,
    weekTenAndElevenQ6OptionThree,
    weekTenAndElevenQ6OptionFour,
    weekTenAndElevenQ6OptionFive,

    // Week 12 Question 1 responses
    weekTwelveQ1OptionOne,
    weekTwelveQ1OptionTwo,
    weekTwelveQ1OptionThree,
    weekTwelveQ1OptionFour,
    weekTwelveQ1OptionFive,

    // Week 12 Question 5 responses
    weekTwelveQ5OptionOne,
    weekTwelveQ5OptionTwo,
    weekTwelveQ5OptionThree,
    weekTwelveQ5OptionFour,
    weekTwelveQ5OptionFive,

    // Week 13 & 14 Question 1 responses
    weekThirteenAndFourteenQ1OptionOne,
    weekThirteenAndFourteenQ1OptionTwo,
    weekThirteenAndFourteenQ1OptionThree,
    weekThirteenAndFourteenQ1OptionFour,
    weekThirteenAndFourteenQ1OptionFive,

    // Week 13 & 14 Question 2 responses
    weekThirteenAndFourteenQ2OptionOne,
    weekThirteenAndFourteenQ2OptionTwo,
    weekThirteenAndFourteenQ2OptionThree,
    weekThirteenAndFourteenQ2OptionFour,
    weekThirteenAndFourteenQ2OptionFive,

    // Week 13 & 14 Question 3 responses
    weekThirteenAndFourteenQ3OptionOne,
    weekThirteenAndFourteenQ3OptionTwo,
    weekThirteenAndFourteenQ3OptionThree,
    weekThirteenAndFourteenQ3OptionFour,
    weekThirteenAndFourteenQ3OptionFive,

    // Week 13 & 14 Question 8 responses
    weekThirteenAndFourteenQ8OptionOne,
    weekThirteenAndFourteenQ8OptionTwo,
    weekThirteenAndFourteenQ8OptionThree,
    weekThirteenAndFourteenQ8OptionFour,
    weekThirteenAndFourteenQ8OptionFive,

    // Recommendations
    recommendationOne,
    recommendationTwo,
    recommendationThree,
  } = params;

  // Create an array for week 13&14 Q8 percentages
  const weekThirteenAndFourteenQ8 = [
    Number(weekThirteenAndFourteenQ8OptionOne),
    Number(weekThirteenAndFourteenQ8OptionTwo),
    Number(weekThirteenAndFourteenQ8OptionThree),
    Number(weekThirteenAndFourteenQ8OptionFour),
    Number(weekThirteenAndFourteenQ8OptionFive),
  ];

  const weekThirteenAndFourteenQ8meterImage = meterImage(weekThirteenAndFourteenQ8);

  return `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>LEEP Grade 9 Chapter 3 Report</title>
    <style>
      ${chapterThreeStyles}
    </style>
  </head>

  <body>
    <!--Page 1-->
    <div class="page">
      <div class="page_div">
        <!-- Left side - Image -->
        <div class="image_container">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/school_community_image.webp"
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
            <h1>CHAPTER <span class="chapter_highlight">3</span> REPORT</h1>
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
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/students_with_leep_torch.webp"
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
        <p>
          Chapter 3 – ESTABLISHING AND MANAGING SUCCESSFUL HABITS FOR SUCCESS
        </p>
      </div>

      <!-- Main Content -->
      <div class="content-page3">
        <!-- Left side illustration -->
        <div class="illustration-page3">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/educational_illustration_with_various_learning_icons.webp"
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
                  <span class="workshop-number-page3">WORKSHOP 10 + 11</span>
                </div>
                <div class="workshop-title-page3">
                  CHANGE MANAGEMENT PART 1 & 2
                </div>
                <div class="workshop-description-page3">DESCRIPTION:</div>
              </div>

              <div class="workshop-item-page3 workshop-02-page3">
                <div class="workshop-header-page3">
                  <div class="workshop-icon-page3"></div>
                  <span class="workshop-number-page3">WORKSHOP 12</span>
                </div>
                <div class="workshop-title-page3">G.R.I.T</div>
                <div class="workshop-description-page3">DESCRIPTION:</div>
              </div>

              <div class="workshop-item-page3 workshop-03-page3">
                <div class="workshop-header-page3">
                  <div class="workshop-icon-page3"></div>
                  <span class="workshop-number-page3">WORKSHOP 13 + 14</span>
                </div>
                <div class="workshop-title-page3">
                  TIME MANAGEMENT PART 1 & 2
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
        src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/five_stages_of_change.webp"
        alt="Five Stages of Change"
        class="tenth-page-background-image"
      />
      <div class="tenth-page-content">
        <h1 class="tenth-page-main-title">
          CHANGE STAGES YOUR STUDENTS ARE GOING THROUGH
        </h1>
      </div>
    </div>

    <!-- Page 5 -->
    <div class="pageWrapper">
      <div class="page page6">
        <div class="pageContent">
          <div class="textContent">
            <h1 class="pageTitle">Why Teach the 5 Stages of Change?</h1>

            <div class="introText">
              Teaching the 5 stages of change helps students understand that
              change is a journey, not an overnight event. By learning about
              these stages, students:
            </div>

            <ol class="benefitsList">
              <li>Realize it's okay to start small and take time to decide.</li>
              <li>Learn how to overcome obstacles and setbacks.</li>
              <li>
                Gain tools to approach challenges like forming healthy habits or
                improving their mindset.
              </li>
              <li>See that growth is possible for anyone, at any stage.</li>
            </ol>

            <div class="conclusionText">
              Understanding these stages empowers students to take control of
              their decisions and develop the confidence to change for the
              better. It's not just about self-improvement—it's about building a
              life they're proud of!
            </div>
          </div>

          <div class="imageContent">
            <img
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/stages_of_change_illustration.webp"
              alt="Stages of Change Illustration"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Page 6 -->
    <div class="pageWrapper">
      <div class="page page5">
        <div class="pageContent">
          <div class="textContent">
            <h1 class="pageTitle">
              The 5 Stages of Change: Understanding and Growing
            </h1>

            <div class="stageItem">
              <div class="stageNumber">
                1. Pre-Contemplation: "Not Ready Yet"
              </div>
              <div class="stageDescription">
                This is the stage where people aren't thinking about change.
                They might not see a problem or feel like there's no need to
                change yet.
              </div>
            </div>

            <div class="stageItem">
              <div class="stageNumber">2. Contemplation: "Maybe I Should"</div>
              <div class="stageDescription">
                Here, people start thinking about making a change. They're
                weighing the pros and cons but haven't made a decision yet.
              </div>
            </div>

            <div class="stageItem">
              <div class="stageNumber">3. Preparation: "I'm Getting Ready"</div>
              <div class="stageDescription">
                This is the planning stage. People decide to change and start
                figuring out how to do it. They set goals and create a plan of
                action.
              </div>
            </div>

            <div class="stageItem">
              <div class="stageNumber">4. Action: "I'm Doing It!"</div>
              <div class="stageDescription">
                This is when people take action toward their goal. They're
                actively making changes and seeing progress.
              </div>
            </div>

            <div class="stageItem">
              <div class="stageNumber">5. Maintenance: "I've Got This"</div>
              <div class="stageDescription">
                At this stage, people work to sustain their changes over time.
                They focus on avoiding setbacks and staying consistent.
              </div>
            </div>
          </div>

          <div class="imageContent">
            <img
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/stages_of_change_illustration.webp"
              alt="Stages of Change Illustration"
            />
          </div>
        </div>
      </div>
    </div>

    <!--Page 7-->
    <div class="ch2p6-page-wrapper">
      <div class="ch2p6-header">
        How are your students
        <span style="color: #3498db">OVERALL</span> handling the change from
        middle school to high school? We asked them to reflect on where they are
        in their journey of adjusting to this big transition. Here's what they
        had to say about which stage they're in right now:
      </div>

      <div class="ch2p6-content-flex">
        <div class="ch2p6-option-item ch2p6-option-one">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/pre_contemplation.webp"
            alt="Pre Contemplation"
          />
          <div class="ch2p6-option-label">PRE-CONTEMPLATION</div>
          <div class="ch2p6-percentage">${weekTenAndElevenQ1OptionOne}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-two">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/contemplation.webp"
            alt="Contemplation"
          />
          <div class="ch2p6-option-label">CONTEMPLATION</div>
          <div class="ch2p6-percentage">${weekTenAndElevenQ1OptionTwo}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-three">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/preparation.webp"
            alt="Preparation"
          />
          <div class="ch2p6-option-label">PREPARATION</div>
          <div class="ch2p6-percentage">${weekTenAndElevenQ1OptionThree}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-four">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/action.webp"
            alt="Action"
          />
          <div class="ch2p6-option-label">ACTION</div>
          <div class="ch2p6-percentage">${weekTenAndElevenQ1OptionFour}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-five">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/maintenance.webp"
            alt="Maintenance"
          />
          <div class="ch2p6-option-label">MAINTENANCE</div>
          <div class="ch2p6-percentage">${weekTenAndElevenQ1OptionFive}%</div>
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
    <div class="ch2p6-page-wrapper">
      <div class="ch2p6-header">
        How do you feel when big changes happen — in life or at school? We asked
        students to reflect, and <span style="color: #3498db">OVERALL</span>,
        here's what they shared about their feelings toward change:
      </div>

      <div class="ch2p6-content-flex">
        <div class="ch2p6-option-item ch2p6-option-one">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/pre_contemplation.webp"
            alt="Anxious"
          />
          <div class="ch2p6-option-label">ANXIOUS</div>
          <div class="ch2p6-percentage">${weekTenAndElevenQ2OptionOne}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-two">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/contemplation.webp"
            alt="Need Support"
          />
          <div class="ch2p6-option-label">NEED SUPPORT</div>
          <div class="ch2p6-percentage">${weekTenAndElevenQ2OptionTwo}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-three">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/preparation.webp"
            alt="Indifferent"
          />
          <div class="ch2p6-option-label">INDIFFERENT</div>
          <div class="ch2p6-percentage">${weekTenAndElevenQ2OptionThree}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-four">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/action.webp"
            alt="Confident & Prepared"
          />
          <div class="ch2p6-option-label">CONFIDENT & PREPARED</div>
          <div class="ch2p6-percentage">${weekTenAndElevenQ2OptionFour}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-five">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/maintenance.webp"
            alt="Excited & Ready"
          />
          <div class="ch2p6-option-label">EXCITED & READY</div>
          <div class="ch2p6-percentage">${weekTenAndElevenQ2OptionFive}%</div>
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
    <div class="ch2p6-page-wrapper">
      <div class="ch2p6-header">
        How are students managing the changes and challenges of high school so
        far? We asked them to reflect —
        <span style="color: #3498db">OVERALL</span>
        here's what shared about how they're adapting to change:
      </div>

      <div class="ch2p6-content-flex">
        <div class="ch2p6-option-item ch2p6-option-one">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/pre_contemplation.webp"
            alt="Overwhelmed"
          />
          <div class="ch2p6-option-label">OVERWHELMED</div>
          <div class="ch2p6-percentage">${weekTenAndElevenQ6OptionOne}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-two">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/contemplation.webp"
            alt="Struggling"
          />
          <div class="ch2p6-option-label">STRUGGLING</div>
          <div class="ch2p6-percentage">${weekTenAndElevenQ6OptionTwo}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-three">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/preparation.webp"
            alt="Neutral"
          />
          <div class="ch2p6-option-label">NEUTRAL</div>
          <div class="ch2p6-percentage">${weekTenAndElevenQ6OptionThree}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-four">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/action.webp"
            alt="Mostly Positive"
          />
          <div class="ch2p6-option-label">MOSTLY POSITIVE</div>
          <div class="ch2p6-percentage">${weekTenAndElevenQ6OptionFour}%</div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-five">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/maintenance.webp"
            alt="Excited"
          />
          <div class="ch2p6-option-label">EXCITED</div>
          <div class="ch2p6-percentage">${weekTenAndElevenQ6OptionFive}%</div>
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
    <div class="tenth-page">
      <img
        src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/student_studying.webp"
        alt="Student studying"
        class="tenth-page-background-image"
      />
      <div class="tenth-page-content">
        <h1 class="tenth-page-main-title">
          Your students' GRIT level — how do they handle challenges?
        </h1>
      </div>
    </div>

    <!--Page 11-->
    <div class="pageWrapper">
      <div class="page">
        <div class="eleventhPageContainer">
          <div class="eleventhPageImageSection">
            <img
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/student_showing_grit_while_studying.webp"
              alt="Student showing grit while studying"
              class="eleventhPageImage"
            />
          </div>

          <div class="eleventhPageTextSection">
            <h2 class="eleventhPageTitle">
              Why Grit Matters for<br />
              Students in School and Life
            </h2>

            <p class="eleventhPageContent">
              <strong
                >Grit is the ability to persevere through challenges, stay
                focused on long-term goals, and bounce back from
                setbacks</strong
              >—a critical skill for success in both school and life. By
              teaching students grit, we equip them to handle real-world
              challenges with confidence and determination, fostering
              problem-solving skills and resilience. <br /><br />
              Grit empowers students to see failure as a learning opportunity,
              manage stress, and develop a mindset of continuous growth. This
              not only improves their academic performance but also builds the
              emotional strength and persistence needed to achieve their future
              aspirations.
              <br /><br />
              Supporting students in learning grit means preparing them to
              thrive, no matter what life throws their way.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!--Page 12-->
    <div class="ch3p12-page">
      <div class="ch3p12-header">
        <div class="ch3p12-title">
          How do your students feel about their ability to face challenges with
          grit?
        </div>
        <div class="ch3p12-subtitle">
          We asked them to rate themselves on a scale of 1 to 5 —
          <span class="ch3p12-overall">OVERALL</span> here's what they had to
          say!
        </div>
      </div>

      <div class="ch3p12-content">
        <div class="ch3p12-grit-scale">
          <div class="ch3p12-grit-item">
            <img
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/tend_to_give_up_easily.webp"
              alt="Tend to Give Up Easily"
              class="ch3p12-grit-image"
            />
            <div class="ch3p12-grit-label">
              <div>Tend to Give Up</div>
              <div>Easily</div>
            </div>
            <div class="ch3p12-scale-number ch3p12-scale-1">1</div>
            <div class="ch2p6-percentage">
              ${weekTwelveQ1OptionOne}% of Students
            </div>
          </div>

          <div class="ch3p12-grit-item">
            <img
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/pre_contemplation.webp"
              alt="Struggle when things get tough"
              class="ch3p12-grit-image"
            />
            <div class="ch3p12-grit-label">
              <div>Struggle when</div>
              <div>things get tough</div>
            </div>
            <div class="ch3p12-scale-number ch3p12-scale-2">2</div>
            <div class="ch2p6-percentage">
              ${weekTwelveQ1OptionTwo}% of Students
            </div>
          </div>

          <div class="ch3p12-grit-item">
            <img
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/contemplation.webp"
              alt="Tries their best to persevere"
              class="ch3p12-grit-image"
            />
            <div class="ch3p12-grit-label">
              <div>Tries their best to</div>
              <div>persevere</div>
            </div>
            <div class="ch3p12-scale-number ch3p12-scale-3">3</div>
            <div class="ch2p6-percentage">
              ${weekTwelveQ1OptionThree}% of Students
            </div>
          </div>

          <div class="ch3p12-grit-item">
            <img
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/preparation.webp"
              alt="Quite Resilient and Persistent"
              class="ch3p12-grit-image"
            />
            <div class="ch3p12-grit-label">
              <div>Quite Resilient</div>
              <div>and Persistent</div>
            </div>
            <div class="ch3p12-scale-number ch3p12-scale-4">4</div>
            <div class="ch2p6-percentage">
              ${weekTwelveQ1OptionFour}% of Students
            </div>
          </div>

          <div class="ch3p12-grit-item">
            <img
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/action.webp"
              alt="Extremely Gritty and keeps going"
              class="ch3p12-grit-image"
            />
            <div class="ch3p12-grit-label">
              <div>Extremely Gritty</div>
              <div>and keeps going</div>
            </div>
            <div class="ch3p12-scale-number ch3p12-scale-5">5</div>
            <div class="ch2p6-percentage">
              ${weekTwelveQ1OptionFive}% of Students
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

    <!--Page 13-->
    <div class="ch3p12-page">
      <div class="ch3p12-header">
        <div class="ch3p12-subtitle" style="font-size: 2rem">
          How frequently are students feeling stressed or overwhelmed by their
          schoolwork and activities? –
          <span class="ch3p12-overall">OVERALL</span>, Here's what they shared
        </div>
      </div>

      <div class="ch3p12-content">
        <div class="ch3p12-grit-scale">
          <div class="ch3p12-grit-item">
            <img
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/tend_to_give_up_easily.webp"
              alt="Tend to Give Up Easily"
              class="ch3p12-grit-image"
            />
            <div class="ch3p12-grit-label">
              <div style="color: #3498db">Almost Always</div>
            </div>

            <div class="ch2p6-percentage">
              ${weekThirteenAndFourteenQ2OptionOne}% of Students
            </div>
          </div>

          <div class="ch3p12-grit-item">
            <img
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/pre_contemplation.webp"
              alt="Struggle when things get tough"
              class="ch3p12-grit-image"
            />
            <div class="ch3p12-grit-label">
              <div style="color: #3498db">Often</div>
            </div>

            <div class="ch2p6-percentage">
              ${weekThirteenAndFourteenQ2OptionTwo}% of Students
            </div>
          </div>

          <div class="ch3p12-grit-item">
            <img
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/contemplation.webp"
              alt="Tries their best to persevere"
              class="ch3p12-grit-image"
            />
            <div class="ch3p12-grit-label">
              <div style="color: #3498db">Sometimes</div>
            </div>

            <div class="ch2p6-percentage">
              ${weekThirteenAndFourteenQ2OptionThree}% of Students
            </div>
          </div>

          <div class="ch3p12-grit-item">
            <img
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/preparation.webp"
              alt="Quite Resilient and Persistent"
              class="ch3p12-grit-image"
            />
            <div class="ch3p12-grit-label">
              <div style="color: #3498db">Rarely</div>
            </div>

            <div class="ch2p6-percentage">
              ${weekThirteenAndFourteenQ2OptionFour}% of Students
            </div>
          </div>

          <div class="ch3p12-grit-item">
            <img
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/action.webp"
              alt="Extremely Gritty and keeps going"
              class="ch3p12-grit-image"
            />
            <div class="ch3p12-grit-label">
              <div style="color: #3498db">Never</div>
            </div>

            <div class="ch2p6-percentage">
              ${weekThirteenAndFourteenQ2OptionFive}% of Students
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

    <!--Page 14-->
    <div class="ch3p12-page">
      <div class="ch3p12-header">
        <div class="ch3p12-subtitle" style="font-size: 2rem">
          How are your 9th graders handling setbacks and challenges so far this
          year?
          <span class="ch3p12-overall">OVERALL</span>, Here's what they had to
          say
        </div>
      </div>

      <div class="ch3p12-content">
        <div class="ch3p12-grit-scale">
          <div class="ch3p12-grit-item">
            <img
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/tend_to_give_up_easily.webp"
              alt="Tend to Give Up Easily"
              class="ch3p12-grit-image"
            />
            <div class="ch3p12-grit-label">
              <div style="color: #3498db">Feel defeated</div>
              <div style="color: #3498db">& gives up</div>
            </div>

            <div class="ch2p6-percentage">
              ${weekTwelveQ5OptionOne}% of Students
            </div>
          </div>

          <div class="ch3p12-grit-item">
            <img
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/pre_contemplation.webp"
              alt="Struggle when things get tough"
              class="ch3p12-grit-image"
            />
            <div class="ch3p12-grit-label">
              <div style="color: #3498db">Gets upset but</div>
              <div style="color: #3498db">tries again</div>
            </div>

            <div class="ch2p6-percentage">
              ${weekTwelveQ5OptionTwo}% of Students
            </div>
          </div>

          <div class="ch3p12-grit-item">
            <img
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/contemplation.webp"
              alt="Tries their best to persevere"
              class="ch3p12-grit-image"
            />
            <div class="ch3p12-grit-label">
              <div style="color: #3498db">Reflect & learn</div>
              <div style="color: #3498db">from mistakes</div>
            </div>

            <div class="ch2p6-percentage">
              ${weekTwelveQ5OptionThree}% of Students
            </div>
          </div>

          <div class="ch3p12-grit-item">
            <img
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/preparation.webp"
              alt="Quite Resilient and Persistent"
              class="ch3p12-grit-image"
            />
            <div class="ch3p12-grit-label">
              <div style="color: #3498db">Motivation to</div>
              <div style="color: #3498db">work harder</div>
            </div>

            <div class="ch2p6-percentage">
              ${weekTwelveQ5OptionFour}% of Students
            </div>
          </div>

          <div class="ch3p12-grit-item">
            <img
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/action.webp"
              alt="Extremely Gritty and keeps going"
              class="ch3p12-grit-image"
            />
            <div class="ch3p12-grit-label">
              <div style="color: #3498db">See Failure as</div>
              <div style="color: #3498db">Opportunity</div>
            </div>

            <div class="ch2p6-percentage">
              ${weekTwelveQ5OptionFive}% of Students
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

    <!--Page 15-->
    <div class="tenth-page">
      <img
        src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/girl_student_studying.webp"
        alt="Students studying"
        class="tenth-page-background-image"
      />
      <div class="tenth-page-content">
        <h1 class="tenth-page-main-title">DEALING WITH TIME</h1>
      </div>
    </div>

    <!--Page 16-->
    <div class="page">
      <div class="page16-content">
        <div class="text-section">
          <p class="main-text">
            Teaching 9th graders the importance of time management equips them
            with a skill that shapes their success in school and life. By
            learning to prioritize, set goals, and avoid procrastination, they
            gain control, reduce stress, and build habits that foster confidence
            and discipline. These skills not only improve academic performance
            but also prepare them for future challenges, helping them turn their
            time into an investment in their dreams and goals. Time management
            isn't just about staying on track—it's about creating a foundation
            for a successful and fulfilling journey.
          </p>
        </div>

        <div class="image-section">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/maintenance.webp"
            alt="Student studying with time management focus"
            class="main-image"
          />
        </div>
      </div>
    </div>

    <!--Page 17-->
    <div class="ch2p6-page-wrapper">
      <div class="ch2p6-header">
        How confident are your students in managing their time? We asked them to
        rate themselves on a scale of 1 to 5 —
        <span style="color: #3498db">OVERALL</span>, here's what they had to
        say.
      </div>

      <div class="ch2p6-content-flex">
        <div class="ch2p6-option-item ch2p6-option-one">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/pre_contemplation.webp"
          />
          <div class="ch2p6-option-label">Not at all</div>
          <div class="ch3p12-scale-number ch3p12-scale-3">1</div>
          <div class="ch2p6-percentage">
            ${weekThirteenAndFourteenQ1OptionOne}%
          </div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-two">
          <img src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/contemplation.webp" />
          <div class="ch2p6-option-label">Somewhat</div>
          <div class="ch3p12-scale-number ch3p12-scale-3">2</div>
          <div class="ch2p6-percentage">
            ${weekThirteenAndFourteenQ1OptionTwo}%
          </div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-three">
          <img src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/preparation.webp" />
          <div class="ch2p6-option-label">Moderately</div>
          <div class="ch3p12-scale-number ch3p12-scale-3">3</div>
          <div class="ch2p6-percentage">
            ${weekThirteenAndFourteenQ1OptionThree}%
          </div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-four">
          <img src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/action.webp" />
          <div class="ch2p6-option-label">Very Well</div>
          <div class="ch3p12-scale-number ch3p12-scale-3">4</div>
          <div class="ch2p6-percentage">
            ${weekThirteenAndFourteenQ1OptionFour}%
          </div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-five">
          <img src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/maintenance.webp" />
          <div class="ch2p6-option-label">Exceptionally</div>
          <div class="ch3p12-scale-number ch3p12-scale-3">5</div>
          <div class="ch2p6-percentage">
            ${weekThirteenAndFourteenQ1OptionFive}%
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

    <!--Page 18-->
    <div class="ch2p6-page-wrapper">
      <div class="ch2p6-header">
        When students are juggling multiple tasks, how do they choose what to
        focus on first? We asked them to reflect on this —
        <span style="color: #3498db">OVERALL</span>, here's what they told us.
      </div>

      <div class="ch2p6-content-flex">
        <div class="ch2p6-option-item ch2p6-option-one">
          <img
            src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/pre_contemplation.webp"
          />
          <div class="ch2p6-option-label">I struggle to prioritize</div>
          <div class="ch2p6-percentage">
            ${weekThirteenAndFourteenQ3OptionOne}%
          </div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-two">
          <img src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/contemplation.webp" />
          <div class="ch2p6-option-label">Prioritize based on importance</div>
          <div class="ch2p6-percentage">
            ${weekThirteenAndFourteenQ3OptionTwo}%
          </div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-three">
          <img src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/preparation.webp" />
          <div class="ch2p6-option-label">Prioritize based on what I enjoy</div>
          <div class="ch2p6-percentage">
            ${weekThirteenAndFourteenQ3OptionThree}%
          </div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-four">
          <img src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/action.webp" />
          <div class="ch2p6-option-label">Prioritize based on my friends</div>
          <div class="ch2p6-percentage">
            ${weekThirteenAndFourteenQ3OptionFour}%
          </div>
        </div>

        <div class="ch2p6-option-item ch2p6-option-five">
          <img src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/maintenance.webp" />
          <div class="ch2p6-option-label">Prioritize based on due dates</div>
          <div class="ch2p6-percentage">
            ${weekThirteenAndFourteenQ3OptionFive}%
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

    <!--Page 19-->
    <div class="page">
      <div class="fifthPageFlex">
        <div class="page-title">
          Here's how your students are rating their high school experience after
          the first 90 days.
        </div>
        <div class="gauge-container">
          <img
            src="${weekThirteenAndFourteenQ8meterImage}"
            alt="Student Rating Meter"
            class="meter-image"
          />
        </div>

        <div class="studentReview">
          <div class="eachReview">
            <div>POOR</div>
            <div>${weekThirteenAndFourteenQ8OptionOne}%</div>
          </div>
          <div class="eachReview">
            <div>BELOW AVERAGE</div>
            <div>${weekThirteenAndFourteenQ8OptionTwo}%</div>
          </div>
          <div class="eachReview">
            <div>AVERAGE</div>
            <div>${weekThirteenAndFourteenQ8OptionThree}%</div>
          </div>
          <div class="eachReview">
            <div>ABOVE AVERAGE</div>
            <div>${weekThirteenAndFourteenQ8OptionFour}%</div>
          </div>
          <div class="eachReview">
            <div>EXCELLENT</div>
            <div>${weekThirteenAndFourteenQ8OptionFive}%</div>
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

    <!--Page 20-->
    <div class="page">
      <div class="slide14-container">
        <div class="slide14-header">
          <h1 class="slide14-main-title">LEEP CHAPTER RECOMMENDATIONS</h1>
          <div class="slide14-subtitle">9TH GRADE CHAPTER #3</div>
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
              src="${GRADE_9_CHAPTER_THREE_IMAGE_PATH}/team_meeting.webp"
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
