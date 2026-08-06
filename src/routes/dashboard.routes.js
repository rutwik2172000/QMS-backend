const express = require("express");

const router = express.Router();

const { dashboardController } = require("../controllers");

const {
  authMiddleware,
} = require("../middlewares");

/**
 * @swagger
 * /dashboard/stats:
 *   get:
 *     summary: Get dashboard statistics
 *     description: Returns overall statistics including users, queries, categories and comments.
 *     tags:
 *       - Dashboard
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard statistics fetched successfully.
 *       401:
 *         description: Unauthorized.
 */

/* Dashboard Statistics */
router.get(
  "/stats",
  authMiddleware,
  dashboardController.getDashboardStats
);

/**
 * @swagger
 * /dashboard/recent-queries:
 *   get:
 *     summary: Get recent queries
 *     description: Returns the latest queries for the dashboard.
 *     tags:
 *       - Dashboard
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Recent queries fetched successfully.
 */

/* Recent Queries */
router.get(
  "/recent-queries",
  authMiddleware,
  dashboardController.getRecentQueries
);

/**
 * @swagger
 * /dashboard/recent-comments:
 *   get:
 *     summary: Get recent comments
 *     description: Returns the latest comments for the dashboard.
 *     tags:
 *       - Dashboard
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Recent comments fetched successfully.
 */

/* Recent Comments */
router.get(
  "/recent-comments",
  authMiddleware,
  dashboardController.getRecentComments
);

/**
 * @swagger
 * /dashboard/query-status:
 *   get:
 *     summary: Get query status summary
 *     description: Returns query count grouped by status.
 *     tags:
 *       - Dashboard
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Query status summary fetched successfully.
 */

/* Query Status */
router.get(
  "/query-status",
  authMiddleware,
  dashboardController.getQueryStatus
);

/**
 * @swagger
 * /dashboard/query-priority:
 *   get:
 *     summary: Get query priority summary
 *     description: Returns query count grouped by priority.
 *     tags:
 *       - Dashboard
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Query priority summary fetched successfully.
 */

/* Priority Summary */
router.get(
  "/query-priority",
  authMiddleware,
  dashboardController.getPrioritySummary
);

/**
 * @swagger
 * /dashboard/monthly-trends:
 *   get:
 *     summary: Get monthly query trends
 *     description: Returns monthly query statistics for charts.
 *     tags:
 *       - Dashboard
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Monthly trends fetched successfully.
 */

/* Monthly Trends */
router.get(
  "/monthly-trends",
  authMiddleware,
  dashboardController.getMonthlyTrends
);

module.exports = router;