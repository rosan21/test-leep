// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter1 } from "../types";

/**
 * Generates HTML for student lists divided into columns.
 * @param students Array of student names.
 * @param columns Number of columns to divide the list into (default is 4).
 * @returns HTML string representing the student lists.
 */
const generateStudentLists = (students: string[], columns: number = 4): string => {
  const columnSize = Math.ceil(students.length / columns);
  let html = '<div style="display: flex; justify-content: space-between;">';

  for (let i = 0; i < columns; i++) {
    html += "<ol>";
    const start = i * columnSize;
    const end = Math.min(start + columnSize, students.length);

    for (let j = start; j < end; j++) {
      html += `<li>${students[j]}</li>`;
    }

    html += "</ol>";
  }

  html += "</div>";
  return html;
};

/**
 * Generates HTML for a page that lists students in a specific nine-box category.
 * @param categoryName Name of the nine-box category.
 * @param students Array of student names in that category.
 * @returns HTML string for the page.
 */
const includeNineBoxCategoryStudents = (categoryName: string, students: string[]) => {
  return `
    <div class="pageWrapper">
        <div class="page">
            <div class="thirteenthPageDiv">
                <div>
                    <h1>${categoryName} Students</h1>
                </div>
                ${generateStudentLists(students)}
            </div>
        </div>
    </div>
  `;
};

/**
 * Generates the HTML document for Chapter 1 of the report.
 * @param params Object containing all the necessary data for the report.
 * @returns HTML string representing the complete report.
 */
export const chapterOneDocumentGenerator = ({
  year,
  schoolName,
  averageAll,
  averageSchool,
  totalStudentsPercentage,
  weekOneQ5OptionOne,
  weekOneQ5OptionTwo,
  weekOneQ5OptionThree,
  weekOneQ5OptionFour,
  weekOneQ5OptionFive,
  cheerOne,
  cheerTwo,
  fearOne,
  fearTwo,
  weekTwoQ6OptionOne,
  weekTwoQ6OptionTwo,
  weekTwoQ6OptionThree,
  weekTwoQ6OptionFour,
  weekTwoQ6OptionFive,
  weekTwoQ7OptionOne,
  weekTwoQ7OptionTwo,
  weekTwoQ7OptionThree,
  weekTwoQ7OptionFour,
  weekTwoQ7OptionFive,
  weekFourQ1OptionOne,
  weekFourQ1OptionTwo,
  weekFourQ1OptionThree,
  weekFourQ1OptionFour,
  weekFourQ1OptionFive,
  weekFourQ2OptionOne,
  weekFourQ2OptionTwo,
  weekFourQ2OptionThree,
  weekFourQ2OptionFour,
  weekFourQ2OptionFive,
  weekFourQ5OptionOne,
  weekFourQ5OptionTwo,
  weekFourQ5OptionThree,
  weekFourQ5OptionFour,
  weekFourQ5OptionFive,
  recommendationOne,
  recommendationTwo,
  recommendationThree,
  recommendationFour,
}: IFinalResponseChapter1): string => {
  const globalImageChapter1Path = `${process.env.AWS_BUCKET_ASSET_BASE_URL}/data_report/chapter-1`;

  // Sample student data - replace with real data from props if available
  const sampleStudents = Array(30).fill("Yugal Pariyar");

  // Footer component to reuse
  const footer = (teacherName: string = "TEACHER NAME") => `
    <div class="mainFooter">
      <div class="name">${schoolName} | ${teacherName}</div>
      <div class="photoText">
        <img src="${globalImageChapter1Path}/footerImg.png" width="30%">
        <div>
          <div>POWERED BY</div>
          <div>OPEN MY NETWORK</div>
        </div>
      </div>
    </div>
  `;

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${schoolName} - Chapter 1 Report</title>
    <style>
        @page {
            size: A4 landscape;
            margin: 10mm;
        }

        body {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: Avenir, sans-serif;
            color: #333;
            line-height: 1.5;
        }

        .page {
            width: 297mm;
            height: 180mm;
            display: flex;
            justify-content: center;
            align-items: center;
            page-break-after: always;
            padding: 1rem;
            box-sizing: border-box;
            position: relative;
            background-color: #fff;
        }

        h1, h2, h3 {
            margin: 0.5rem 0;
            color: #2c3e50;
        }

        h1 {
            font-size: 1.8rem;
        }

        h2 {
            font-size: 1.4rem;
        }

        h3 {
            font-size: 1.2rem;
        }

        /* Common components */
        .pageWrapper {
            width: 100%;
            height: 100%;
        }

        .mainFooter {
            padding-top: 1rem;
            display: flex;
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            font-size: 0.8rem;
        }

        .photoText {
            display: flex;
            align-items: center;
        }

        .photoText > div {
            display: flex;
            flex-direction: column;
            font-size: 0.7rem;
            margin-left: 0.5rem;
        }

        /* First Page */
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
            text-align: center;
        }

        /* Second Page */
        .secondPageFlex {
            display: flex;
            flex-direction: row;
            width: 100%;
        }

        .secondPageData {
            padding-left: 1rem;
            font-size: 0.7rem;
        }

        .dataItems {
            display: flex;
            align-items: center;
            justify-content: space-evenly;
            margin: 1rem 0;
        }

        #textSection {
            padding-left: 10rem;
            margin: 0.5rem 0;
        }

        /* Third Page */
        .thirdPageFlex {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            width: 100%;
        }

        .page3Items {
            display: flex;
            flex-direction: row;
            align-items: center;
            justify-content: space-around;
            width: 100%;
        }

        .workshops {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-between;
            width: 33.33%;
            height: 61vh;
            padding-top: 3rem;
        }

        .workshopTitle {
            display: flex;
            align-items: center;
            width: 100%;
            margin-bottom: 0.5rem;
        }

        .workshopTitle img {
            margin-right: 0.5rem;
        }

        /* Fourth Page */
        .fourthPageFlex {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            row-gap: 2rem;
            width: 100%;
        }

        .fourthPageHeader {
            text-align: center;
        }

        .centralFlex {
            display: flex;
            justify-content: space-around;
            width: 100%;
        }

        .centralItem {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            width: 30%;
        }

        /* Fifth Page */
        .fifthPageFlex {
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            row-gap: 1rem;
        }

        .studentReview {
            display: flex;
            justify-content: space-around;
            width: 100%;
            margin-top: 1rem;
        }

        .eachReview {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            font-size: 0.8rem;
        }

        /* Sixth Page */
        .sixthPageFlex {
            display: flex;
            width: 100%;
        }

        .sixthText {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            row-gap: 2rem;
            padding: 1rem;
        }

        .textFlex {
            display: flex;
            justify-content: space-around;
            width: 100%;
        }

        .mainSixthText {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            width: 40%;
        }

        /* Seventh Page */
        .seventhPageFlex {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            row-gap: 2rem;
            width: 100%;
        }

        .seventhMiddleImage {
            display: flex;
            justify-content: space-around;
            width: 100%;
            flex-wrap: wrap;
        }

        .seventhImageAndText {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            width: 18%;
            margin: 0.5rem;
        }

        #seventhPercentage {
            font-weight: bold;
            margin-top: 0.5rem;
        }

        /* Tenth Page */
        .tenthPageFlex {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            row-gap: 2rem;
            width: 100%;
        }

        .tenthMiddleItems {
            display: flex;
            justify-content: space-around;
            align-items: center;
            width: 100%;
        }

        .tenthTexts {
            display: flex;
            flex-direction: column;
            row-gap: 1rem;
            width: 30%;
        }

        .tenthText {
            display: flex;
            flex-direction: column;
            row-gap: 0.5rem;
        }

        #tenthBoldText {
            font-weight: bold;
        }

        #tenthImage {
            width: 300px;
            height: 300px;
            border-radius: 50%;
            object-fit: cover;
        }

        .topText {
            font-size: 1.5rem;
            text-align: center;
            font-weight: bold;
        }

        /* Student List Page */
        .thirteenthPageDiv {
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
        }

        .thirteenthPageDiv ol {
            margin: 0;
            padding-left: 1.5rem;
            column-count: 1;
        }

        .thirteenthPageDiv li {
            margin-bottom: 0.3rem;
            break-inside: avoid;
        }

        /* Responsive adjustments */
        @media print {
            body {
                zoom: 0.9;
            }
        }
    </style>
</head>
<body>
    <!-- Page 1: Cover -->
    <div class="page">
        <div class="page_div">
            <img src="${globalImageChapter1Path}/Copy of 1.png" width="50%" alt="Chapter 1 Cover Image">
            <div class="data_div">
                <div class="data_div_top">
                    <h1>CHAPTER 1 REPORT</h1>
                    <h3>LEEP 9TH GRADE</h3>
                </div>
                <div class="data_div_bottom">
                    <h1>${schoolName}</h1>
                    <h1>SCHOOL YEAR ${year}|${year + 1}</h1>
                </div>
            </div>
        </div>
    </div>

    <!-- Page 2: Student LEEP Experience -->
    <div class="page">
        <div class="secondPageFlex">
            <img src="${globalImageChapter1Path}/Copy of 2.png" width="50%" alt="LEEP Experience Image">
            <div class="secondPageData">
                <h2 style="text-align: center;">STUDENT LEEP EXPERIENCE BY GRADE</h2>
                
                <div class="dataItems">
                    <h3>9<sup>TH</sup></h3>
                    <h3>ASSIMILATION PHASE & THEME</h3>
                </div>
                <p id="textSection">
                    Designed to help students create a plan to make their transition from middle school to high
                    school smooth and successful, giving them the support and skills they need to start their
                    journey with confidence!
                </p>
                
                <div class="dataItems">
                    <h3>10<sup>TH</sup></h3>
                    <h3>EXPLORATION PHASE & THEME</h3>
                </div>
                <p id="textSection">
                    Designed to introduce, teach, and explore different types of post-secondary options for
                    students, helping them discover the best paths for their future after high school.
                </p>
                
                <div class="dataItems">
                    <h3>11<sup>TH</sup></h3>
                    <h3>INTERACTION PHASE & THEME</h3>
                </div>
                <p id="textSection">
                    Designed to boost students' preparation, engagement, and confidence when interacting with
                    colleges and employers, ensuring they feel ready and self-assured as they explore future
                    opportunities.
                </p>
                
                <div class="dataItems">
                    <h3>12<sup>TH</sup></h3>
                    <h3>PREPARATION PHASE & THEME</h3>
                </div>
                <p id="textSection">
                    Designed to help students create a clear plan of action for a smooth transition from high school
                    to their chosen post-secondary options, ensuring they are well-prepared for the next chapter of
                    their journey.
                </p>
                
                ${footer()}
            </div>
        </div>
    </div>

    <!-- Page 3: 9th Grade Data Report -->
    <div class="page">
        <div class="thirdPageFlex">
            <h2>9<sup>TH</sup> GRADE DATA REPORT</h2>
            <h3>Chapter 1 - INTRODUCTION TOWARDS GREATNESS</h3>
            
            <div class="page3Items">
                <img src="${globalImageChapter1Path}/Copy of 3.png" width="33.33%" alt="Workshops Image">
                
                <div class="workshops">
                    <div class="unitWorkshop">
                        <div class="workshopTitle">
                            <img width="20" src="${globalImageChapter1Path}/2 (2).png" alt="Bullet">
                            <span>Workshop 01</span>
                        </div>
                        <div class="titleWorkshop">
                            TITLE OF THE WORKSHOP
                        </div>
                        <div class="workDescription">
                            Description of the first workshop goes here.
                        </div>
                    </div>
                    
                    <div class="unitWorkshop">
                        <div class="workshopTitle">
                            <img width="20" src="${globalImageChapter1Path}/2 (2).png" alt="Bullet">
                            <span>Workshop 02</span>
                        </div>
                        <div class="titleWorkshop">
                            TITLE OF THE WORKSHOP
                        </div>
                        <div class="workDescription">
                            Description of the second workshop goes here.
                        </div>
                    </div>
                    
                    <div class="unitWorkshop">
                        <div class="workshopTitle">
                            <img width="20" src="${globalImageChapter1Path}/2 (2).png" alt="Bullet">
                            <span>Workshop 03</span>
                        </div>
                        <div class="titleWorkshop">
                            TITLE OF THE WORKSHOP
                        </div>
                        <div class="workDescription">
                            Description of the third workshop goes here.
                        </div>
                    </div>
                </div>
                
                <div class="workshops">
                    <div class="unitWorkshop">
                        <div class="workshopTitle">
                            <img width="20" src="${globalImageChapter1Path}/2 (2).png" alt="Bullet">
                            <span>Workshop 04</span>
                        </div>
                        <div class="titleWorkshop">
                            TITLE OF THE WORKSHOP
                        </div>
                        <div class="workDescription">
                            Description of the fourth workshop goes here.
                        </div>
                    </div>
                    
                    <div class="unitWorkshop">
                        <div class="workshopTitle">
                            <img width="20" src="${globalImageChapter1Path}/2 (2).png" alt="Bullet">
                            <span>Workshop 05</span>
                        </div>
                        <div class="titleWorkshop">
                            TITLE OF THE WORKSHOP
                        </div>
                        <div class="workDescription">
                            Description of the fifth workshop goes here.
                        </div>
                    </div>
                    
                    <div class="unitWorkshop">
                        <div class="workshopTitle">
                            <img width="20" src="${globalImageChapter1Path}/2 (2).png" alt="Bullet">
                            <span>Workshop 06</span>
                        </div>
                        <div class="titleWorkshop">
                            TITLE OF THE WORKSHOP
                        </div>
                        <div class="workDescription">
                            Description of the sixth workshop goes here.
                        </div>
                    </div>
                </div>
            </div>
            
            ${footer()}
        </div>
    </div>

    <!-- Page 4: Level of Support -->
    <div class="page">
        <div class="fourthPageFlex">
            <div class="fourthPageHeader">
                <h1>9<sup>TH</sup> GRADE LEVEL OF SUPPORT FOR TRANSITION</h1>
                <p>
                    We asked students to rate their confidence and support level when transitioning to high school
                    on a scale from 1 to 10, with 1 being the lowest level of support and 10 being the highest.
                </p>
            </div>
            
            <div class="centralFlex">
                <div class="centralItem">
                    <img src="${globalImageChapter1Path}/1.png" width="50%" alt="LEEP Schools">
                    <div style="font-weight: bold;">LEEP SCHOOLS THIS YEAR (${year})</div>
                    <p>
                        On average, students across LEEP schools rated their confidence and support level
                    </p>
                    <div style="font-weight: bold; font-size: 1.5rem;">${averageAll}</div>
                </div>
                
                <div class="centralItem">
                    <img src="${globalImageChapter1Path}/2.png" width="50%" alt="Your Students">
                    <div style="font-weight: bold;">FEELING FROM YOUR STUDENTS (${year})</div>
                    <p>
                        On average, your students rated their confidence and support level
                    </p>
                    <div style="font-weight: bold; font-size: 1.5rem;">${averageSchool}</div>
                </div>
                
                <div class="centralItem">
                    <img src="${globalImageChapter1Path}/3.png" width="50%" alt="Percentage">
                    <div style="font-weight: bold;">PERCENTAGE OF STUDENTS</div>
                    <p>
                        At your school, <span style="font-weight: bold; font-size: 1.2rem;">${totalStudentsPercentage}%</span> of
                        students participated in the survey, giving us valuable insights into
                        their experiences transitioning to high school.
                    </p>
                </div>
            </div>
            
            ${footer()}
        </div>
    </div>

    <!-- Page 5: High School Experience Assessment -->
    <div class="page">
        <div class="fifthPageFlex" style="align-items: flex-start;">
            <h1>HOW YOUR STUDENTS ASSESSED THEIR NEW HIGH SCHOOL EXPERIENCE</h1>
            <p style="text-align: center;">
                THE FOCUS WAS ON ORIENTATION & FIRST WEEK OF HIGH SCHOOL EXPERIENCE WHERE STUDENTS REFLECTED ON
                THEIR INITIAL EXPERIENCES AND FIRST IMPRESSION
            </p>
            
            <img width="30%" src="${globalImageChapter1Path}/8 (1).png" alt="Assessment Chart">
            
            <div class="studentReview">
                <div class="eachReview">
                    <div>NOT HAPPY WITH IT</div>
                    <div>${weekOneQ5OptionOne}%</div>
                </div>
                <div class="eachReview">
                    <div>SOMEWHAT DISAPPOINTED</div>
                    <div>${weekOneQ5OptionTwo}%</div>
                </div>
                <div class="eachReview">
                    <div>NEUTRAL</div>
                    <div>${weekOneQ5OptionThree}%</div>
                </div>
                <div class="eachReview">
                    <div>MET MY EXPECTATION</div>
                    <div>${weekOneQ5OptionFour}%</div>
                </div>
                <div class="eachReview">
                    <div>EXCEEDED MY EXPECTATION</div>
                    <div>${weekOneQ5OptionFive}%</div>
                </div>
            </div>
            
            ${footer()}
        </div>
    </div>

    <!-- Page 6: Cheers and Fears -->
    <div class="page">
        <div class="sixthPageFlex">
            <img src="${globalImageChapter1Path}/4.png" width="50%" alt="Cheers and Fears Image">
            
            <div class="sixthText">
                <p style="text-align: left; font-weight: bold;">
                    Here are the top two things that excite your students, the "Cheers," and the top two things that
                    concern them, the "Fears," when leaving middle school and entering high school.
                </p>
                
                <div class="textFlex">
                    <div class="mainSixthText">
                        <h3>CHEER #1</h3>
                        <p>${cheerOne}</p>
                    </div>
                    <div class="mainSixthText">
                        <h3>CHEER #2</h3>
                        <p>${cheerTwo}</p>
                    </div>
                </div>
                
                <div class="textFlex">
                    <div class="mainSixthText">
                        <h3>FEAR #1</h3>
                        <p>${fearOne}</p>
                    </div>
                    <div class="mainSixthText">
                        <h3>FEAR #2</h3>
                        <p>${fearTwo}</p>
                    </div>
                </div>
                
                <div style="align-self: flex-start; font-size: 0.8rem;">
                    ${schoolName} | TEACHER NAME
                </div>
            </div>
        </div>
    </div>

    <!-- Page 7: Decision Influencers -->
    <div class="page">
        <div class="seventhPageFlex">
            <h2>
                Here's who or what influenced your students' decision to choose your school or to attend high school
                in general, based on the percentage of students who responded:
            </h2>
            
            <div class="seventhMiddleImage">
                <div class="seventhImageAndText">
                    <img src="${globalImageChapter1Path}/5.png" width="100%" alt="Family">
                    <div>FAMILY MEMBERS OR GUARDIANS</div>
                    <div id="seventhPercentage">${weekTwoQ6OptionOne}%</div>
                </div>
                
                <div class="seventhImageAndText">
                    <img src="${globalImageChapter1Path}/6.png" width="100%" alt="Friends">
                    <div>FRIENDS OR PEERS ATTENDING THE SAME SCHOOL</div>
                    <div id="seventhPercentage">${weekTwoQ6OptionTwo}%</div>
                </div>
                
                <div class="seventhImageAndText">
                    <img src="${globalImageChapter1Path}/7.png" width="100%" alt="Teachers">
                    <div>INSPIRATIONAL TEACHERS, MENTORS, SCHOOL STAFF</div>
                    <div id="seventhPercentage">${weekTwoQ6OptionThree}%</div>
                </div>
                
                <div class="seventhImageAndText">
                    <img src="${globalImageChapter1Path}/8.png" width="100%" alt="Goals">
                    <div>PERSONAL GOALS AND ASPIRATIONS</div>
                    <div id="seventhPercentage">${weekTwoQ6OptionFour}%</div>
                </div>
                
                <div class="seventhImageAndText">
                    <img src="${globalImageChapter1Path}/9.png" width="100%" alt="Experiences">
                    <div>PERSONAL EXPERIENCES OR CHALLENGES</div>
                    <div id="seventhPercentage">${weekTwoQ6OptionFive}%</div>
                </div>
            </div>
            
            ${footer()}
        </div>
    </div>

    <!-- Page 8: High School Completion Helpers -->
    <div class="page">
        <div class="seventhPageFlex">
            <h2>
                Here's who or what your students think will help them finish high school, based on the percentage of
                students who responded:
            </h2>
            
            <div class="seventhMiddleImage">
                <div class="seventhImageAndText">
                    <img src="${globalImageChapter1Path}/5.png" width="100%" alt="Family">
                    <div>FAMILY MEMBERS OR GUARDIANS</div>
                    <div id="seventhPercentage">${weekTwoQ7OptionOne}%</div>
                </div>
                
                <div class="seventhImageAndText">
                    <img src="${globalImageChapter1Path}/6.png" width="100%" alt="Friends">
                    <div>FRIENDS OR PEERS ATTENDING THE SAME SCHOOL</div>
                    <div id="seventhPercentage">${weekTwoQ7OptionTwo}%</div>
                </div>
                
                <div class="seventhImageAndText">
                    <img src="${globalImageChapter1Path}/7.png" width="100%" alt="Teachers">
                    <div>INSPIRATIONAL TEACHERS, MENTORS, SCHOOL STAFF</div>
                    <div id="seventhPercentage">${weekTwoQ7OptionThree}%</div>
                </div>
                
                <div class="seventhImageAndText">
                    <img src="${globalImageChapter1Path}/8.png" width="100%" alt="Goals">
                    <div>PERSONAL GOALS AND ASPIRATIONS</div>
                    <div id="seventhPercentage">${weekTwoQ7OptionFour}%</div>
                </div>
                
                <div class="seventhImageAndText">
                    <img src="${globalImageChapter1Path}/9.png" width="100%" alt="Experiences">
                    <div>PERSONAL EXPERIENCES OR CHALLENGES</div>
                    <div id="seventhPercentage">${weekTwoQ7OptionFive}%</div>
                </div>
            </div>
            
            ${footer()}
        </div>
    </div>

    <!-- Page 9: Time Spending Plans -->
    <div class="pageWrapper">
        <div class="page">
            <div class="tenthPageFlex">
                <h1 class="topText">Here's how your 9th graders plan to spend their time this year</h1>
                
                <div class="tenthMiddleItems">
                    <div class="tenthTexts">
                        <div class="tenthText">
                            <div id="tenthBoldText">${weekFourQ2OptionOne}% of Students</div>
                            <p>
                                plan to get to know teachers and counselors better to help them succeed in high school
                            </p>
                        </div>
                        
                        <div class="tenthText">
                            <div id="tenthBoldText">${weekFourQ2OptionThree}% of Students</div>
                            <p>
                                Identifying habits they think they need to change or improve to help them succeed in
                                high school
                            </p>
                        </div>
                        
                        <div class="tenthText">
                            <div id="tenthBoldText">${weekFourQ2OptionFive}% of Students</div>
                            <p>
                                Exploring extracurricular activities outside the classroom they are interested in,
                                and think will help them succeed in high school?
                            </p>
                        </div>
                    </div>
                    
                    <img src="${globalImageChapter1Path}/10.png" id="tenthImage" alt="Time Planning">
                    
                    <div class="tenthTexts">
                        <div class="tenthText">
                            <div id="tenthBoldText">${weekFourQ2OptionTwo}% of Students</div>
                            <p>
                                Plan to organize and focus on study plan that will help them succeed in high school
                            </p>
                        </div>
                        
                        <div class="tenthText">
                            <div id="tenthBoldText">${weekFourQ2OptionFour}% of Students</div>
                            <p>
                                Not certain or haven't thought seriously about their plans for high school success yet
                            </p>
                        </div>
                    </div>
                </div>
                
                ${footer()}
            </div>
        </div>
    </div>

    <!-- Page 10: Support Needs -->
    <div class="pageWrapper">
        <div class="page">
            <div class="seventhPageFlex" style="font-size:1rem !important">
                <h2>
                    Here's the aspect your students anticipate needing the most support in to be successful in high
                    school:
                </h2>
                
                <div class="seventhMiddleImage">
                    <div class="seventhImageAndText">
                        <img src="${globalImageChapter1Path}/11.png" width="100%" alt="Relationships">
                        <div>RELATIONSHIPS</div>
                        <p>Building relationships with the school community (teachers, counselors, classmates etc.)</p>
                        <div id="seventhPercentage">${weekFourQ1OptionOne}% of Students</div>
                    </div>
                    
                    <div class="seventhImageAndText">
                        <img src="${globalImageChapter1Path}/12.png" width="100%" alt="Planning">
                        <div>PLANNING</div>
                        <p>Developing effective study and time management plans</p>
                        <div id="seventhPercentage">${weekFourQ1OptionTwo}% of Students</div>
                    </div>
                    
                    <div class="seventhImageAndText">
                        <img src="${globalImageChapter1Path}/13.png" width="100%" alt="Change">
                        <div>CHANGE</div>
                        <p>Breaking old habits and managing all this new change</p>
                        <div id="seventhPercentage">${weekFourQ1OptionThree}% of Students</div>
                    </div>
                    
                    <div class="seventhImageAndText">
                        <img src="${globalImageChapter1Path}/14.png" width="100%" alt="Focus">
                        <div>FOCUS</div>
                        <p>Becoming or staying organized and focus on success in each grade</p>
                        <div id="seventhPercentage">${weekFourQ1OptionFour}% of Students</div>
                    </div>
                    
                    <div class="seventhImageAndText">
                        <img src="${globalImageChapter1Path}/15.png" width="100%" alt="Awareness">
                        <div>AWARENESS</div>
                        <p>Identifying and participating in extracurricular activities outside of the classroom</p>
                        <div id="seventhPercentage">${weekFourQ1OptionFive}% of Students</div>
                    </div>
                </div>
                
                ${footer()}
            </div>
        </div>
    </div>

    <!-- Page 11: 30-Day Experience Rating -->
    <div class="pageWrapper">
        <div class="page">
            <div class="fifthPageFlex">
                <h1>
                    Here's how your students rate their overall experience within their first 
                    <span style="color: green;">30</span> days in high school:
                </h1>
                
                <img src="${globalImageChapter1Path}/8 (1).png" width="50%" alt="Experience Rating Chart">
                
                <div class="studentReview">
                    <div class="eachReview">
                        <div>POOR</div>
                        <div>${weekFourQ5OptionOne}%</div>
                    </div>
                    
                    <div class="eachReview">
                        <div>BELOW AVERAGE</div>
                        <div>${weekFourQ5OptionTwo}%</div>
                    </div>
                    
                    <div class="eachReview">
                        <div>AVERAGE</div>
                        <div>${weekFourQ5OptionThree}%</div>
                    </div>
                    
                    <div class="eachReview">
                        <div>ABOVE AVERAGE</div>
                        <div>${weekFourQ5OptionFour}%</div>
                    </div>
                    
                    <div class="eachReview">
                        <div>EXCELLENT</div>
                        <div>${weekFourQ5OptionFive}%</div>
                    </div>
                </div>
                
                ${footer()}
            </div>
        </div>
    </div>

    <!-- Page 12: Recommendations -->
    <div class="pageWrapper">
        <div class="page">
            <div class="tenthPageFlex">
                <div class="topText" style="display: flex; align-items: center; flex-direction: column;">
                    <h1>LEEP CHAPTER RECOMMENDATIONS</h1>
                    <h3>9TH GRADE CHAPTER #1</h3>
                </div>
                
                <div class="tenthMiddleItems" style="font-size:0.85rem !important">
                    <div class="tenthTexts" id="seventeenth">
                        <div class="tenthText">
                            <div id="tenthBoldText">RECOMMENDATION 1</div>
                            <p>${recommendationOne}</p>
                        </div>
                        
                        <div class="tenthText">
                            <div id="tenthBoldText">RECOMMENDATION 3</div>
                            <p>${recommendationThree}</p>
                        </div>
                    </div>
                    
                    <div class="tenthTexts" id="seventeenth">
                        <div class="tenthText">
                            <div id="tenthBoldText">RECOMMENDATION 2</div>
                            <p>${recommendationTwo}</p>
                        </div>
                        
                        <div class="tenthText">
                            <div id="tenthBoldText">RECOMMENDATION 4</div>
                            <p>${recommendationFour}</p>
                        </div>
                    </div>
                    
                    <img src="${globalImageChapter1Path}/Copy of 10.png" id="tenthImage" alt="Recommendations">
                </div>
                
                ${footer()}
            </div>
        </div>
    </div>

    <!-- Student List Pages (Example for one category) -->
    ${includeNineBoxCategoryStudents("Sample Category", sampleStudents)}
</body>
</html>`;
};
