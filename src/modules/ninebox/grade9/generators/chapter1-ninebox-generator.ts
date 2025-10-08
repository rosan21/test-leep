// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { CoordinatesMap } from "../../types";

// ============================================================================
// CONSTANTS DEFINITIONS
// ============================================================================
const STUDENTS_NUMBER_ROW = 3;

/**
 * Generates a list of students for the nine-box report.
 * Each page contains a maximum of 24 students, displayed in rows of 3.
 *
 * @param title - The title of the page (e.g., "A1", "B2", etc.)
 * @param studentsList - An array of student objects containing userId, email, and name
 * @returns A string representing the HTML content for the students list page
 */
export const studentsListPageMaker = ({
  title,
  studentsList,
}: {
  title: string;
  studentsList: { userId: number; email: string; name: string }[];
}) => {
  let finalString = "";
  const createList = (start: number, end: number) => {
    return `<ol>${studentsList
      .slice(start, end)
      .map((student) => `<li>${student.name}</li>`)
      .join("")}</ol>`;
  };

  const quotient = Math.floor(studentsList.length / STUDENTS_NUMBER_ROW);
  for (let i = 0; i < quotient; i++) {
    const start = i * STUDENTS_NUMBER_ROW;
    const end = start + STUDENTS_NUMBER_ROW;
    finalString += createList(start, end);
  }

  // Handle the remaining students
  const remainingStart = quotient * STUDENTS_NUMBER_ROW;
  if (remainingStart < studentsList.length) {
    finalString += createList(remainingStart, studentsList.length);
  }

  return `
     <div class="pageWrapper">
        <div class="page">
            <div class="thirteenthPageDiv">

                <div>
                    <h1>
                        ${title} Students
                    </h1>
                </div>

                <div style="display: flex;justify-content: space-between;">
                    ${finalString}
                </div>


            </div>
        </div>
    </div>
    `;
};

/**
 * Generates the HTML content for the nine-box report, including the nine-box grid and student lists.
 *
 * @param props - An object containing the result data for the nine-box report
 * @returns A string representing the complete HTML content for the nine-box report
 */
export const chapterOneNineBoxGenerator = ({ result }: { result: CoordinatesMap }): string => {
  return `
    <!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PPT to PDF</title>
</head>

<style>
    body {
        height: 80vh !important;
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        /* No width or height set on body */
    }

    .page {
        width: 297mm;
        height: 180mm;
        display: flex;
        justify-content: center;
        align-items: center;
        page-break-after: always;
        /* Ensure each "slide" starts on a new page in PDF */
    }
        
    .page:last-child {
        page-break-after: auto;
        /* No break after the last page */
    }

    .pageWrapper {
        display: flex;
        align-items: center;
        justify-content: center;
        page-break-after: always;
        /* Ensure each "slide" starts on a new page in PDF */
    }

    .thirteenthPageDiv {
        width: 100% !important;
        height: 100%;

    }

    .thirteenthPageDiv div:nth-child(2) {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }


    .thirteenthPageDiv_Question {
        display: flex;
        flex-direction: column;
        justify-content: space-between !important;
        align-items: flex-start !important;
    }

    .grid-container {
        width: 100% !important;
        height: 80% !important;
        display: grid !important;
        grid-template-columns: repeat(3, 33.33%) !important;
        grid-template-rows: repeat(3, 33.33%) !important;
        gap: 1px;
    }

    .grid-item {
        color: white;
        height: 100% !important;
        display: flex !important;
        flex-direction: column;
        justify-content: center !important;
        align-items: center !important;
        font-size: 12px;

    }

    .grid-item span {
        font-size: 1.5rem;
    }

    .grid-item p {
        text-align: center;
    }
</style>

<body>
    <div class="pageWrapper">
        <div class="page">
            <div class="thirteenthPageDiv">

                <div>
                    <h1> LEEP STUDENT DATA</h1>
                    <h3> NAVIGATING THE NINE BOX</h3>
                </div>

                <div>
                    <img src="./images/nine_box_block.png" width="60%" />

                    <div class="thirteenthPageDiv_Question">
                        <span>What is the LEEP 9 Box?</span>
                        <p>

                            An assessment involves plotting students' scores on two axes categorizing them into
                            different
                            quadrants based on their school engagement and social-emotional learning
                        </p>

                        <span>

                            Vertical Axis:
                        </span>
                        <ul>
                            <li>School Engagement</li>
                            <li>High Engagement</li>
                            <li>Moderate Engagement</li>
                            <li>Low Engagement</li>
                        </ul>
                        <span>
                            Horizontal Axis:
                        </span>
                        <ul>
                            <li>

                                Social-Emotional Learning
                            </li>
                            <li>

                                High SEL Competence
                            </li>
                            <li>

                                Moderate SEL Competence
                            </li>
                            <li>

                                Low SEL Competence
                            </li>
                        </ul>




                        Survey Data + LEEP Teacher observation = 9 Box

                    </div>
                </div>

            </div>
        </div>
    </div>

    <!--Page 13 Ends Here-->

    <div class="pageWrapper">
        <div class="page">
            <div class="thirteenthPageDiv">

                <div>
                    <h1> LEEP Nine Box Descriptions
                    </h1>
                </div>

                <div class="grid-container">
                    <!-- first box -->
                    <div style="background-color: #bbbbbb;" class="grid-item">
                        <span>
                            C2
                        </span>
                        <p>
                            Low Engagement, High SEL Competence: Despite low engagement, these students display strong
                            social-emotional skills. Understanding their disengagement and addressing it could help them
                            better connect with school activities.
                        </p>
                        <span>
                            8 students, <i>page number 16</i>
                        </span>
                    </div>

                    <!-- second box -->
                    <div style="background-color: #75bda7;" class="grid-item">
                        <span>
                            B2
                        </span>
                        <p>
                            Moderate Engagement, High SEL Competence: These students show good social-emotional skills
                            but might need more active engagement in school. They could potentially benefit from
                            increased participation and involvement.
                        </p>
                        <span>
                            8 students, <i>page number 16</i>
                        </span>

                    </div>

                    <!-- third box -->
                    <div style="background-color: #75bda7;" class="grid-item">
                        <span>
                            A2
                        </span>
                        <p>
                            High Engagement, High SEL Competence: These are students who are actively engaged in school
                            and exhibit strong social-emotional skills. They are likely well-adjusted and thriving in
                            both academic and personal aspects

                        </p>
                        <span>
                            8 students, <i>page number 16</i>
                        </span>

                    </div>

                    <!-- fourth box -->
                    <div style="background-color: #80799a;" class="grid-item">
                        <span>
                            C1
                        </span>
                        <p>
                            Low Engagement, Moderate SEL Competence: These students are disengaged and may have moderate
                            social-emotional skills. Exploring the reasons for disengagement and providing targeted
                            support is crucial.


                        </p>
                        <span>
                            8 students, <i>page number 16</i>
                        </span>
                    </div>

                    <!-- fifth box -->
                    <div style="background-color: #ffff00;color:black" class="grid-item">
                        <span>
                            B1
                        </span>
                        <p>
                            Moderate Engagement, Moderate SEL Competence: Students falling here might have a balanced
                            approach to both engagement and social-emotional skills. It's important to monitor their
                            progress and offer support if needed.

                        </p>
                        <span>
                            8 students, <i>page number 16</i>
                        </span>
                    </div>

                    <!-- sixth box -->
                    <div style="background-color: #75bda7;" class="grid-item">
                        <span>
                            A1
                        </span>
                        <p>
                            High Engagement, Moderate SEL Competence: These students are engaged in school but might
                            benefit from additional support in developing certain social-emotional skills. They are
                            motivated, but some areas of emotional intelligence might need attention


                        </p>
                        <span>
                            8 students, <i>page number 16</i>
                        </span>
                    </div>

                    <!-- seventh box -->
                    <div style="background-color: #c00001;" class="grid-item">
                        <span>
                            C0
                        </span>
                        <p>
                            Low Engagement, Low SEL Competence: Students in this quadrant face challenges in both school
                            engagement and social-emotional skills. Focusing on improving these aspects can have a
                            positive impact.

                        </p>
                        <span>
                            8 students, <i>page number 16</i>
                        </span>
                    </div>


                    <!-- eighth box -->
                    <div style="background-color: #00aff0;" class="grid-item">
                        <span>
                            B0
                        </span>
                        <p>
                            Moderate Engagement, Low SEL Competence: These students might need assistance in both
                            engagement and social-emotional development. Tailored interventions can help them improve in
                            both areas.


                        </p>
                        <span>
                            8 students, <i>page number 16</i>
                        </span>
                    </div>

                    <!-- ninth box -->
                    <div style="background-color: #266e8b;" class="grid-item">
                        <span>
                            A0
                        </span>
                        <p>
                            High Engagement, Low SEL Competence: While engaged in school activities, these students
                            might struggle with social-emotional skills. It's important to provide guidance and support
                            to help them navigate emotional challenges.


                        </p>
                        <span>
                            8 students, <i>page number 16</i>
                        </span>
                    </div>
                </div>

            </div>
        </div>
    </div>

    <!--Page 14 Ends Here-->


    ${studentsListPageMaker({
      title: Object.keys(result)[0],
      studentsList: result[Object.keys(result)[0]],
    })}

     ${studentsListPageMaker({
       title: Object.keys(result)[1],
       studentsList: result[Object.keys(result)[1]],
     })}

      ${studentsListPageMaker({
        title: Object.keys(result)[2],
        studentsList: result[Object.keys(result)[2]],
      })}

       ${studentsListPageMaker({
         title: Object.keys(result)[3],
         studentsList: result[Object.keys(result)[3]],
       })}

       ${studentsListPageMaker({
         title: Object.keys(result)[4],
         studentsList: result[Object.keys(result)[4]],
       })}

        ${studentsListPageMaker({
          title: Object.keys(result)[5],
          studentsList: result[Object.keys(result)[5]],
        })}

         ${studentsListPageMaker({
           title: Object.keys(result)[6],
           studentsList: result[Object.keys(result)[6]],
         })}

          ${studentsListPageMaker({
            title: Object.keys(result)[7],
            studentsList: result[Object.keys(result)[7]],
          })}

           ${studentsListPageMaker({
             title: Object.keys(result)[8],
             studentsList: result[Object.keys(result)[8]],
           })}



</body>

</html>
  `;
};
