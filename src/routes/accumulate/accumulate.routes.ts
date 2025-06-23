import express from "express";
import { postsController } from "./posts/posts.controller";
import { postStatsController } from "./posts/postStats.controller";
import { assessmentController } from "./assessment/assessment.controller";
import { loginController} from "./login/login.controller";
import { loginStatsController} from "./login/loginStats.controller";
import {surveyController} from "./survey/survey.controller";
import { dashboardStatsController} from "./dashboard/dashboardStats.controller";



const router = express.Router();

router.get("/assessment", assessmentController);

router.get("/posts", postsController);

/**
 * @swagger
 * /api/accumulate/postStats:
 *   get:
 *     summary: Get monthly post statistics by user type
 *     description: Returns post statistics grouped by month and user type for a given school and date range.
 *     parameters:
 *       - in: query
 *         name: school_id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the school to filter stats
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         required: true
 *         description: Start date for the range (e.g., 2024-10-01)
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         required: true
 *         description: End date for the range (e.g., 2025-04-01)
 *     responses:
 *       200:
 *         description: Monthly post statistics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   month_key:
 *                     type: string
 *                     example: "2024-10"
 *                   month_label:
 *                     type: string
 *                     example: "Oct 2024"
 *                   user_type:
 *                     type: string
 *                     example: "Students"
 *                   total_posts:
 *                     type: integer
 *                     example: 20
 *             example:
 *               - month_key: "2024-10"
 *                 month_label: "Oct 2024"
 *                 user_type: "Administrators"
 *                 total_posts: 0
 *               - month_key: "2024-10"
 *                 month_label: "Oct 2024"
 *                 user_type: "Teachers"
 *                 total_posts: 0
 *               - month_key: "2024-10"
 *                 month_label: "Oct 2024"
 *                 user_type: "Students"
 *                 total_posts: 0
 *       400:
 *         description: Invalid request or parameters
 *       500:
 *         description: Internal server error
 */
router.get("/postStats", postStatsController);

router.get("/login", loginController);

/**
 * @swagger
 * /api/accumulate/loginStats:
 *   get:
 *     summary: Get accumulated login statistics
 *     description: Retrieves login statistics for a given school within a specified date range.
 *     parameters:
 *       - in: query
 *         name: school_id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the school to filter data
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         required: true
 *         description: Start date of the range (e.g., "2024-10-01")
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         required: true
 *         description: End date of the range (e.g., "2024-11-01")
 *     responses:
 *       200:
 *         description: Login statistics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   month_key:
 *                     type: string
 *                     example: "2024-10"
 *                   month_label:
 *                     type: string
 *                     example: "Oct 2024"
 *                   user_type:
 *                     type: string
 *                     example: "Administrators"
 *                   total_logins:
 *                     type: integer
 *                     example: 0
 *             example:
 *               - month_key: "2024-10"
 *                 month_label: "Oct 2024"
 *                 user_type: "Administrators"
 *                 total_logins: 0
 *               - month_key: "2024-10"
 *                 month_label: "Oct 2024"
 *                 user_type: "Teachers"
 *                 total_logins: 0
 *               - month_key: "2024-10"
 *                 month_label: "Oct 2024"
 *                 user_type: "Students"
 *                 total_logins: 0
 *       400:
 *         description: Invalid request or parameters
 *       500:
 *         description: Internal server error
 */
router.get("/loginStats", loginStatsController);

/**
 * @swagger
 * /api/accumulate/survey:
 *   get:
 *     summary: Get accumulated survey data
 *     description: Retrieves survey data based on school ID, grade, and form ID.
 *     parameters:
 *       - in: query
 *         name: school_id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the school to filter data
 *       - in: query
 *         name: grade
 *         schema:
 *           type: string
 *         required: true
 *         description: Grade level (e.g., "grade-9")
 *       - in: query
 *         name: form_id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the form
 *     responses:
 *       200:
 *         description: Survey data retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   form_id:
 *                     type: string
 *                   survey_name:
 *                     type: string
 *                   school_id:
 *                     type: string
 *                   grade:
 *                     type: string
 *                   section:
 *                     type: string
 *                   total_students:
 *                     type: integer
 *                   submitters:
 *                     type: integer
 *                   submission_percentage:
 *                     type: number
 *                     format: float
 *             example:
 *               - form_id: "4"
 *                 survey_name: "Week 1 - Workshop - Introduction (Questions)"
 *                 school_id: "9"
 *                 grade: "grade-9"
 *                 section: "901"
 *                 total_students: 27
 *                 submitters: 0
 *                 submission_percentage: 0
 *               - form_id: "4"
 *                 survey_name: "Week 1 - Workshop - Introduction (Questions)"
 *                 school_id: "9"
 *                 grade: "grade-9"
 *                 section: "902"
 *                 total_students: 33
 *                 submitters: 13
 *                 submission_percentage: 39.39
 *       400:
 *         description: Invalid request or parameters
 *       500:
 *         description: Internal server error
 */
router.get("/survey", surveyController);

/**
 * @swagger
 * /api/accumulate/dashboardStats:
 *   get:
 *     summary: Get dashboard statistics
 *     description: Returns overall stats or stats for a specific school if `school_id` is provided.
 *     parameters:
 *       - in: query
 *         name: school_id
 *         schema:
 *           type: string
 *         required: false
 *         description: ID of the school to filter stats
 *     responses:
 *       200:
 *         description: Dashboard statistics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:                 
 *                   totalLogins: 33
 *                   totalPosts: 45
 *                   totalStudents: 128
 *                   totalSections: 6
 *       400:
 *         description: Invalid request or parameters
 *       500:
 *         description: Internal server error
 */
router.get("/dashboardStats", dashboardStatsController);

export default router;
