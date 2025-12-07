// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter1 } from "@/modules/report/grade9/types";

// ============================================================================
// STYLE IMPORTS
// ============================================================================
import { chapterOneStyles } from "@/assets/styles/grades/grade9/chapter1.style";

// ============================================================================
// CONSTANTS IMPORTS
// ============================================================================
import { FOOTER_IMAGE_PATH } from "@/modules/report/utils/constants";
import { GRADE_9_CHAPTER_ONE_IMAGE_PATH } from "@/modules/report/grade9/utils/constants";

// ============================================================================
//  UTILITY IMPORTS
// ============================================================================
import meterImage from "@/shared/utils/meter-image.util";
import renderSchoolInfo from "@/shared/utils/render-school-info.util";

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
    teacherName,
    section,

    // Week 1
    averageAll,
    averageSchool,
    totalStudentsPercentage,

    // Week 1 Question 5 responses
    weekOneQ5OptionOne,
    weekOneQ5OptionTwo,
    weekOneQ5OptionThree,
    weekOneQ5OptionFour,
    weekOneQ5OptionFive,

    // Cheer responses
    cheerOne,
    cheerTwo,
    fearOne,
    fearTwo,

    // Week 2 Question 6 responses
    weekTwoQ6OptionOne,
    weekTwoQ6OptionTwo,
    weekTwoQ6OptionThree,
    weekTwoQ6OptionFour,
    weekTwoQ6OptionFive,

    // Week 2 Question 7 responses
    // weekTwoQ7OptionOne,
    // weekTwoQ7OptionTwo,
    // weekTwoQ7OptionThree,
    // weekTwoQ7OptionFour,
    // weekTwoQ7OptionFive,

    // Week 4 Question 1 responses
    weekFourQ1OptionOne,
    weekFourQ1OptionTwo,
    weekFourQ1OptionThree,
    weekFourQ1OptionFour,
    weekFourQ1OptionFive,

    // Week 4 Question 2 responses
    weekFourQ2OptionOne,
    weekFourQ2OptionTwo,
    weekFourQ2OptionThree,
    weekFourQ2OptionFour,
    weekFourQ2OptionFive,

    // Week 4 Question 5 responses
    weekFourQ5OptionOne,
    weekFourQ5OptionTwo,
    weekFourQ5OptionThree,
    weekFourQ5OptionFour,
    weekFourQ5OptionFive,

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

  // Create an array for week four Q5 percentages
  const weekFourQuestion5 = [
    Number(weekFourQ5OptionOne),
    Number(weekFourQ5OptionTwo),
    Number(weekFourQ5OptionThree),
    Number(weekFourQ5OptionFour),
    Number(weekFourQ5OptionFive),
  ];

  const weekFourQuestion5MeterImage = meterImage(weekFourQuestion5);

  return `
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>LEEP 9th Grade Chapter 1 Report</title>
    <link
      href="https://fonts.googleapis.com/css2?family=League+Spartan:wght@400;600;700;800&display=swap"
      rel="stylesheet"
    />
    <style>
      ${chapterOneStyles}
    </style>
  </head>
  <body>
    <!--Page 1-->
    <div class="cover-container">
      <div class="cover-header">
        <div class="cover-school-name">${schoolName}</div>
        <div class="cover-school-year">SCHOOL YEAR ${year} | ${year + 1}</div>
      </div>

      <div class="cover-content">
        <div class="cover-left-section">
          <div class="cover-image-placeholder">
            <!-- Replace the src below with your actual image -->
            <img
              src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/school_community_image.webp"
              alt="LEEP Team"
              onerror="this.style.display = 'none'"
            />
          </div>
        </div>

        <div class="cover-right-section">
          <div class="cover-leep-text">LEEP</div>
          <div class="cover-grade-box">9TH GRADE</div>
          <div class="cover-chapter-text">CHAPTER 1 REPORT</div>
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
    <div class="experience-container">
      <!-- Left side - Image holder -->
      <div class="experience-image-holder">
        <div class="experience-image-placeholder">
          <img
            src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/students_with_leep_torch.webp"
            alt=""
          />
        </div>
      </div>

      <!-- Right side - Content -->
      <div class="experience-content">
        <!-- Title -->
        <div class="experience-title">
          <div class="experience-title-yellow">STUDENT</div>
          <div class="experience-title-green">LEEP EXPERIENCE</div>
          <div class="experience-title-yellow-grade">by grade</div>
        </div>

        <!-- Grades list -->
        <div class="experience-grades-list">
          <div class="experience-grade-item">
            <div class="experience-grade-badge">
              <span class="experience-grade-number">9<sup>TH</sup></span>
            </div>
            <div class="experience-grade-content">
              <h2 class="experience-grade-title">ASSIMILATION PHASE & THEME</h2>
              <p class="experience-grade-description">
                Designed to help students create a plan to make their transition
                from middle school to high school smooth and successful, giving
                them the support and skills they need to start their journey.
              </p>
            </div>
          </div>

          <div class="experience-grade-item">
            <div class="experience-grade-badge">
              <span class="experience-grade-number">10<sup>TH</sup></span>
            </div>
            <div class="experience-grade-content">
              <h2 class="experience-grade-title">EXPLORATION PHASE & THEME</h2>
              <p class="experience-grade-description">
                Designed to introduce, teach, and explore different types of
                post-secondary options for students, helping them discover the
                best paths for their future after high school.
              </p>
            </div>
          </div>

          <div class="experience-grade-item">
            <div class="experience-grade-badge">
              <span class="experience-grade-number">11<sup>TH</sup></span>
            </div>
            <div class="experience-grade-content">
              <h2 class="experience-grade-title">INTERACTION PHASE & THEME</h2>
              <p class="experience-grade-description">
                Designed to boost student's preparation, engagement, and
                confidence when interacting with colleges and employers,
                ensuring they feel ready and self-assured as they explore future
                opportunities.
              </p>
            </div>
          </div>

          <div class="experience-grade-item">
            <div class="experience-grade-badge">
              <span class="experience-grade-number">12<sup>TH</sup></span>
            </div>
            <div class="experience-grade-content">
              <h2 class="experience-grade-title">PREPARATION PHASE & THEME</h2>
              <p class="experience-grade-description">
                Designed zto help students create a clear plan of action for a
                smooth transition from high school to their chosen
                post-secondary options, ensuring they are well-prepared for the
                next chapter of their journey..
              </p>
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
    <div class="data-report-container">
      <div class="data-report-left-sidebar"></div>

      <div class="data-report-main-content">
        <div class="data-report-header">
          <h1>9TH GRADE DATA REPORT</h1>
          <p>Chapter 1 INTRODUCTION TOWARDS GREATNESS</p>
        </div>

        <div class="data-report-content-area">
          <div class="data-report-left-section">
            <img
              src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/educational_illustration_with_various_learning_icons.webp"
              class="data-report-image-placeholder"
            />
          </div>

          <div class="data-report-right-section">
            <div class="data-report-workshop-card">
              <div class="data-report-workshop-header">
                <div class="data-report-workshop-icon blue"></div>
                <div class="data-report-workshop-title">Workshop 01</div>
              </div>
              <div class="data-report-workshop-content">
                <div class="data-report-workshop-box">
                  Week 1 - Workshop<br />Introduction (Questions)
                </div>
              </div>
            </div>

            <div class="data-report-workshop-card">
              <div class="data-report-workshop-header">
                <div class="data-report-workshop-icon red"></div>
                <div class="data-report-workshop-title">Workshop 02</div>
              </div>
              <div class="data-report-workshop-content">
                <div class="data-report-workshop-box">
                  Week 2 - Workshop<br />Cheers and Fears (Questions)
                </div>
              </div>
            </div>

            <div class="data-report-workshop-card">
              <div class="data-report-workshop-header">
                <div class="data-report-workshop-icon yellow"></div>
                <div class="data-report-workshop-title">Workshop 03</div>
              </div>
              <div class="data-report-workshop-content">
                <div class="data-report-workshop-box">
                  Week 3 - Workshop<br />Freshman Journey PT 1
                </div>
              </div>
            </div>

            <div class="data-report-workshop-card">
              <div class="data-report-workshop-header">
                <div class="data-report-workshop-icon green"></div>
                <div class="data-report-workshop-title">Workshop 04</div>
              </div>
              <div class="data-report-workshop-content">
                <div class="data-report-workshop-box">
                  Week 4 - Workshop<br />Freshman Journey PT 2
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="data-report-right-sidebar"></div>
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
        <div class="data-report-left-sidebar"></div>
        <div class="fourthPageHeader">
          <h1>9TH GRADE LEVEL OF SUPPORT FOR TRANSITION</h1>
          <div class="subtitle">
            We asked students to rate how confident and supported they feel
            about starting high school —
            <span class="scale-text"
              >on a scale from 1 (not supported at all) to 10 (fully confident
              and supported)</span
            >.
          </div>
        </div>

        <div class="centralFlex">
          <div class="centralItem">
            <div class="image-container">
              <img
                src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/leep_school_score_with_students.webp"
                alt="LEEP Schools Students"
              />
            </div>
            <div class="label-box">LEEP SCHOOLS THIS YEAR, ${year}</div>
            <div class="description">
              On average, students across LEEP schools rated their confidence
              and support level when transitioning to high school as...
            </div>
            <div class="score">${averageAll}</div>
          </div>

          <div class="centralItem">
            <div class="image-container">
              <img
                src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/leep_students_group.webp"
                alt="Your Students"
              />
            </div>
            <div class="label-box">FEELING FROM YOUR STUDENTS</div>
            <div class="description">
              On average, your students rated their confidence and support level
              as they get ready for high school as...
            </div>
            <div class="score">${averageSchool}</div>
          </div>

          <div class="centralItem">
            <div class="image-container">
              <img
                src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/students_with_percentage_symbol.webp"
                alt="Survey Participation"
              />
            </div>
            <div class="label-box">PERCENTAGE OF STUDENTS</div>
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
        <div class="data-report-right-sidebar"></div>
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
        <div class="data-report-left-sidebar"></div>
        <div class="page-title">
          How your students rated their early high school experience
        </div>
        <div class="page-subtitle">
          The focus was on students' orientation and first week of high school —
          giving them a chance to reflect on their initial experience and first
          impressions.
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
            <div>${weekOneQ5OptionOne}%</div>
            <div>NOT HAPPY<br />WITH IT</div>
          </div>
          <div class="eachReview">
            <div>${weekOneQ5OptionTwo}%</div>
            <div>SOMEWHAT<br />DISAPPOINTED</div>
          </div>
          <div class="eachReview">
            <div>${weekOneQ5OptionThree}%</div>
            <div>NEUTRAL</div>
          </div>
          <div class="eachReview">
            <div>${weekOneQ5OptionFour}%</div>
            <div>MET MY<br />EXPECTATION</div>
          </div>
          <div class="eachReview">
            <div>${weekOneQ5OptionFive}%</div>
            <div>EXCEEDED<br />MY EXPECTATION</div>
          </div>
        </div>
        <div class="data-report-right-sidebar"></div>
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

    <!--Page 6-->
    <div class="page">
      <div class="data-report-left-sidebar"></div>
      <div class="image-container-six">
        <img
          src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/leep_cheers_and_fears.webp"
          alt="LEEP Cheers & Fears"
          class="cheers-fears-image"
        />
      </div>
      <div class="data-report-right-sidebar"></div>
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

    <!--Page 7-->
    <div class="page">
      <div class="seventh-page">
        <div class="seventh-page-container">
          <!-- Left Section with Your Image -->
          <div class="seventh-page-left">
            <img
              src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/cheers_and_fears_characters.webp"
              alt="Cheers and Fears Characters"
            />
          </div>

          <!-- Right Section with Content -->
          <div class="seventh-page-right">
            <div class="seventh-page-intro">
              Here are the two biggest things your students are
              <em>cheering about</em> — and the two biggest <em>fears</em>
              on their minds — as they get ready to leave middle school and step
              into high school!
            </div>

            <div class="seventh-page-grid">
              <div class="seventh-page-card">
                <div class="seventh-page-header seventh-cheer-header">
                  CHEER #1
                </div>
                <div class="seventh-page-content">${cheerOne}</div>
              </div>

              <div class="seventh-page-card">
                <div class="seventh-page-header seventh-cheer-header">
                  CHEER #2
                </div>
                <div class="seventh-page-content">${cheerTwo}</div>
              </div>

              <div class="seventh-page-card">
                <div class="seventh-page-header seventh-fear-header">
                  FEAR #1
                </div>
                <div class="seventh-page-content">${fearOne}</div>
              </div>

              <div class="seventh-page-card">
                <div class="seventh-page-header seventh-fear-header">
                  FEAR #2
                </div>
                <div class="seventh-page-content">${fearTwo}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="data-report-right-sidebar"></div>
        <!-- Footer Section -->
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

    <!--Page 8-->
    <div class="page">
      <div class="eighth-page">
        <div class="data-report-left-sidebar"></div>
        <div class="eighth-page-content">
          <div class="eighth-page-title">
            Here's who or what had the biggest influence on your students'
            choice to attend your school<br />
            — or to attend high school at all — based on the percentage of
            students who responded:
          </div>

          <div class="eighth-page-influences-grid">
            <div class="eighth-page-influence-card">
              <div class="eighth-page-circular-image">
                <img
                  src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/family_members.webp"
                  alt="Family Members"
                />
              </div>
              <div class="eighth-page-influence-label">
                FAMILY MEMBERS OR GUARDIANS
              </div>
              <div class="eighth-page-percentage">${weekTwoQ6OptionOne}%</div>
            </div>

            <div class="eighth-page-influence-card">
              <div class="eighth-page-circular-image">
                <img
                  src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/friends_and_peers.webp"
                  alt="Friends and Peers"
                />
              </div>
              <div class="eighth-page-influence-label">
                FRIENDS OR PEERS ATTENDING<br />THE SAME SCHOOL
              </div>
              <div class="eighth-page-percentage">${weekTwoQ6OptionTwo}%</div>
            </div>
          </div>
        </div>
        <div class="data-report-right-sidebar"></div>
        <!-- Footer Section -->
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

    <!--Page 9-->
    <div class="page">
      <div class="ninth-page">
        <div class="data-report-left-sidebar"></div>
        <div class="ninth-page-content">
          <div class="ninth-page-title">
            Here's who or what had the biggest influence on your students'
            choice to attend your school<br />
            — or to attend high school at all — based on the percentage of
            students who responded:
          </div>

          <div class="ninth-page-influences-grid">
            <div class="ninth-page-influence-card">
              <div class="ninth-page-circular-image">
                <img
                  src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/personal_goals_and_aspirations.webp"
                  alt="Personal Goals and Aspirations"
                />
              </div>
              <div class="ninth-page-influence-label">
                PERSONAL GOALS AND ASPIRATIONS
              </div>
              <div class="ninth-page-percentage">${weekTwoQ6OptionFour}%</div>
            </div>

            <div class="ninth-page-influence-card">
              <div class="ninth-page-circular-image">
                <img
                  src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/personal_experiences_or_challenges.webp"
                  alt="Personal Experiences or Challenges"
                />
              </div>
              <div class="ninth-page-influence-label">
                PERSONAL EXPERIENCES<br />OR CHALLENGES
              </div>
              <div class="ninth-page-percentage">${weekTwoQ6OptionFive}%</div>
            </div>

            <div class="ninth-page-influence-card">
              <div class="ninth-page-circular-image">
                <img
                  src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/inspirational_members.webp"
                  alt="Inspirational Teachers, Mentors, School Staff"
                />
              </div>
              <div class="ninth-page-influence-label">
                INSPIRATIONAL TEACHERS,<br />MENTORS, SCHOOL STAFF
              </div>
              <div class="ninth-page-percentage">${weekTwoQ6OptionThree}%</div>
            </div>
          </div>
        </div>
        <div class="data-report-right-sidebar"></div>
        <!-- Footer Section -->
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

    <!--Page 10-->
    <div class="page">
      <div class="tenth-page">
        <div class="data-report-left-sidebar"></div>
        <img
          src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/student_studying.webp"
          alt="Students studying"
          class="tenth-page-background-image"
        />
        <div class="tenth-page-content">
          <h1 class="tenth-page-main-title">
            HOW YOUR 9<span class="tenth-page-highlight">TH</span> GRADERS
            <br />
            PLAN TO SPEND THEIR TIME
          </h1>
          <p class="tenth-page-subtitle">
            Student shared how they plan to spend <br />most their time to be
            successful in high <br />
            school
          </p>
        </div>
        <div class="data-report-right-sidebar"></div>
      </div>
    </div>

    <!--Page 11-->
    <div class="page">
      <div class="page11">
        <div class="data-report-left-sidebar"></div>
        <div class="page11Flex">
          <div class="page11TopText">
            How your 9th graders see themselves using their time this year
          </div>

          <div class="page11MiddleItems">
            <div class="page11Texts">
              <div class="page11Text">
                <div class="numberBox" style="background-color: #ffd700">1</div>
                <div class="textContent">
                  <div class="page11BoldText">
                    ${weekFourQ2OptionOne}% of Students
                  </div>
                  <div class="description">
                    Say they want to get to know their teachers and counselors
                    better this year — to set themselves up for success.
                  </div>
                </div>
              </div>

              <div class="page11Text">
                <div class="numberBox" style="background-color: #6cb82f">2</div>
                <div class="textContent">
                  <div class="page11BoldText">
                    ${weekFourQ2OptionThree}% of Students
                  </div>
                  <div class="description">
                    Identifying habits they think they need to change or improve
                    to help them succeed in high school
                  </div>
                </div>
              </div>

              <div class="page11Text">
                <div class="numberBox" style="background-color: #00bcd4">3</div>
                <div class="textContent">
                  <div class="page11BoldText">
                    ${weekFourQ2OptionFive}% of Students
                  </div>
                  <div class="description">
                    Exploring extracurricular activities outside the classroom
                    they are interested in, and think will help them succeed in
                    high school?
                  </div>
                </div>
              </div>
            </div>

            <img
              src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/student-studying.webp"
              id="page11Image"
              alt="Students studying"
            />

            <div class="page11Texts">
              <div class="page11Text">
                <div class="numberBox" style="background-color: #ff6f3c">4</div>
                <div class="textContent">
                  <div class="page11BoldText">
                    ${weekFourQ2OptionTwo}% of Students
                  </div>
                  <div class="description">
                    Say they're planning to stay organized and focused — with a
                    study plan to help them succeed in high school.
                  </div>
                </div>
              </div>

              <div class="page11Text">
                <div class="numberBox" style="background-color: #d32f2f">5</div>
                <div class="textContent">
                  <div class="page11BoldText">
                    ${weekFourQ2OptionFour}% of Students
                  </div>
                  <div class="description">
                    Still figuring out their plan for high school success.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="data-report-right-sidebar"></div>
        <!-- Footer Section -->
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

    <!--Page 12-->
    <div class="page12Wrapper">
      <div class="data-report-left-sidebar"></div>

      <div class="page12Content">
        <div class="page12Title">
          Here's where your students feel they'll need the most support to
          succeed in high school:
        </div>

        <div class="page12Categories">
          <div class="page12Category">
            <img
              src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/relationships.webp"
              alt="Relationships"
            />
            <div class="page12CategoryName">RELATIONSHIPS</div>
            <div class="page12CategoryDesc">
              Building relationships with the school community (teachers,
              counselors, classmates etc.)
            </div>
            <div class="page12Percentage">
              ${weekFourQ1OptionOne}% of Students
            </div>
          </div>

          <div class="page12Category">
            <img
              src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/planning.webp"
              alt="Planning"
            />
            <div class="page12CategoryName">PLANNING</div>
            <div class="page12CategoryDesc">
              Developing effective study and time management plans
            </div>
            <div class="page12Percentage">
              ${weekFourQ1OptionTwo}% of Students
            </div>
          </div>

          <div class="page12Category">
            <img
              src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/change.webp"
              alt="Change"
            />
            <div class="page12CategoryName">CHANGE</div>
            <div class="page12CategoryDesc">
              Breaking old habits and managing all this new change
            </div>
            <div class="page12Percentage">
              ${weekFourQ1OptionThree}% of Students
            </div>
          </div>

          <div class="page12Category">
            <img
              src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/focus.webp"
              alt="Focus"
            />
            <div class="page12CategoryName">FOCUS</div>
            <div class="page12CategoryDesc">
              Becoming or staying organized and focus on success in each grade
            </div>
            <div class="page12Percentage">
              ${weekFourQ1OptionFour}% of Students
            </div>
          </div>

          <div class="page12Category">
            <img
              src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/awareness.webp"
              alt="Awareness"
            />
            <div class="page12CategoryName">AWARENESS</div>
            <div class="page12CategoryDesc">
              Identifying and participating in extracurricular activities
              outside of the classroom
            </div>
            <div class="page12Percentage">
              ${weekFourQ1OptionFive}% of Students
            </div>
          </div>
        </div>
      </div>

      <div class="data-report-right-sidebar"></div>
      <!-- Footer Section -->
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
    <div class="page">
      <div class="fifthPageFlex">
        <div class="data-report-left-sidebar"></div>
        <div class="page-title">
          HERE’S HOW YOUR STUDENTS RATE THEIR OVERALL EXPERIENCE WITHIN THEIR
          FIRST 30 DAYS IN HIGH SCHOOL:
        </div>

        <div class="gauge-container">
          <img
            src="${weekFourQuestion5MeterImage}"
            alt="Student Rating Meter"
            class="meter-image"
          />
        </div>

        <div class="studentReview">
          <div class="eachReview">
            <div>${weekFourQ5OptionOne}%</div>
            <div>POOR</div>
          </div>
          <div class="eachReview">
            <div>${weekFourQ5OptionTwo}%</div>
            <div>BELOW AVERAGE</div>
          </div>
          <div class="eachReview">
            <div>${weekFourQ5OptionThree}%</div>
            <div>AVERAGE</div>
          </div>
          <div class="eachReview">
            <div>${weekFourQ5OptionFour}%</div>
            <div>ABOVE AVERAGE</div>
          </div>
          <div class="eachReview">
            <div>${weekFourQ5OptionFive}%</div>
            <div>EXCELLENT</div>
          </div>
        </div>
        <div class="data-report-right-sidebar"></div>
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

    <!--Page 14-->
    <div class="page">
      <div class="slide14-container">
        <div class="data-report-left-sidebar"></div>
        <div class="slide14-header">
          <h1 class="slide14-main-title">LEEP CHAPTER RECOMMENDATIONS</h1>
        </div>

        <div class="slide14-content">
          <div class="slide14-recommendations-grid">
            <div class="slide14-row">
              <div class="slide14-recommendation">
                <div class="slide14-rec-title">RECOMMENDATION 1</div>
                <div class="slide14-rec-content">${recommendationOne}</div>
              </div>

              <div class="slide14-recommendation">
                <div class="slide14-rec-title">RECOMMENDATION 2</div>
                <div class="slide14-rec-content">${recommendationTwo}</div>
              </div>
            </div>

            <div class="slide14-row">
              <div class="slide14-recommendation">
                <div class="slide14-rec-title">RECOMMENDATION 3</div>
                <div class="slide14-rec-content">${recommendationThree}</div>
              </div>

              <div class="slide14-recommendation">
                <div class="slide14-rec-title">RECOMMENDATION 4</div>
                <div class="slide14-rec-content">${recommendationFour}</div>
              </div>
            </div>
          </div>

          <div class="slide14-image-container">
            <img
              src="${GRADE_9_CHAPTER_ONE_IMAGE_PATH}/team_meeting.webp"
              alt="Team meeting"
              class="slide14-circle-image"
            />
          </div>
        </div>

        <div class="data-report-right-sidebar"></div>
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
