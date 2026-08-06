const express = require("express");

const { queryController } = require("../controllers");

const {
  queryValidator: {
    createQueryValidator,
    updateQueryValidator,
  },
} = require("../validators");

const {
  authMiddleware,
  validationMiddleware,
} = require("../middlewares");

const router = express.Router();

/**
 * @swagger
 * /queries:
 *   get:
 *     summary: Get all queries
 *     description: Returns a paginated list of queries with optional filters.
 *     tags:
 *       - Queries
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           example: OPEN
 *       - in: query
 *         name: priority
 *         schema:
 *           type: string
 *           example: HIGH
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *           example: Printer
 *     responses:
 *       200:
 *         description: Queries fetched successfully.
 *       401:
 *         description: Unauthorized.
 */

/* Get All Queries */
router.get(
  "/",
  authMiddleware,
  queryController.getAllQueries
);

/**
 * @swagger
 * /queries/{id}:
 *   get:
 *     summary: Get query by ID
 *     tags:
 *       - Queries
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Query ID
 *     responses:
 *       200:
 *         description: Query fetched successfully.
 *       404:
 *         description: Query not found.
 */

/* Get Query By ID */
router.get(
  "/:id",
  authMiddleware,
  queryController.getQueryById
);

/**
 * @swagger
 * /queries:
 *   post:
 *     summary: Create new query
 *     description: Creates a new support query.
 *     tags:
 *       - Queries
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Query'
 *     responses:
 *       201:
 *         description: Query created successfully.
 *       400:
 *         description: Validation failed.
 */

/* Create Query */
router.post(
  "/",
  authMiddleware,
  createQueryValidator,
  validationMiddleware,
  queryController.createQuery
);

/**
 * @swagger
 * /queries/{id}:
 *   put:
 *     summary: Update query
 *     tags:
 *       - Queries
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Query ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Query'
 *     responses:
 *       200:
 *         description: Query updated successfully.
 *       404:
 *         description: Query not found.
 */

/* Update Query */
router.put(
  "/:id",
  authMiddleware,
  updateQueryValidator,
  validationMiddleware,
  queryController.updateQuery
);

/**
 * @swagger
 * /queries/{id}:
 *   delete:
 *     summary: Delete query
 *     tags:
 *       - Queries
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Query ID
 *     responses:
 *       200:
 *         description: Query deleted successfully.
 *       404:
 *         description: Query not found.
 */

/* Delete Query */
router.delete(
  "/:id",
  authMiddleware,
  queryController.deleteQuery
);

module.exports = router;