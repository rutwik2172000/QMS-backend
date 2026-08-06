const express = require("express");

const router = express.Router();

const { commentController } = require("../controllers");

const {
  commentValidator: {
    createCommentValidator,
    updateCommentValidator,
  },
} = require("../validators");

const {
  authMiddleware,
  validationMiddleware,
} = require("../middlewares");

/**
 * @swagger
 * /queries/{queryId}/comments:
 *   get:
 *     summary: Get comments for a query
 *     description: Returns all comments associated with a specific query.
 *     tags:
 *       - Comments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: queryId
 *         required: true
 *         schema:
 *           type: string
 *         description: Query ID
 *     responses:
 *       200:
 *         description: Comments fetched successfully.
 *       404:
 *         description: Query not found.
 */

/* Get All Comments Of Query */
router.get(
  "/queries/:queryId/comments",
  authMiddleware,
  commentController.getCommentsByQueryId
);

/**
 * @swagger
 * /queries/{queryId}/comments:
 *   post:
 *     summary: Add comment to a query
 *     description: Creates a new comment for the specified query.
 *     tags:
 *       - Comments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: queryId
 *         required: true
 *         schema:
 *           type: string
 *         description: Query ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Comment'
 *     responses:
 *       201:
 *         description: Comment added successfully.
 *       400:
 *         description: Validation failed.
 *       404:
 *         description: Query not found.
 */

/* Create Comment */
router.post(
  "/queries/:queryId/comments",
  authMiddleware,
  createCommentValidator,
  validationMiddleware,
  commentController.createComment
);

/**
 * @swagger
 * /comments/{commentId}:
 *   put:
 *     summary: Update comment
 *     description: Updates an existing comment.
 *     tags:
 *       - Comments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: commentId
 *         required: true
 *         schema:
 *           type: string
 *         description: Comment ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Comment'
 *     responses:
 *       200:
 *         description: Comment updated successfully.
 *       404:
 *         description: Comment not found.
 */

/* Update Comment */
router.put(
  "/comments/:commentId",
  authMiddleware,
  updateCommentValidator,
  validationMiddleware,
  commentController.updateComment
);

/**
 * @swagger
 * /comments/{commentId}:
 *   delete:
 *     summary: Delete comment
 *     description: Deletes a comment.
 *     tags:
 *       - Comments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: commentId
 *         required: true
 *         schema:
 *           type: string
 *         description: Comment ID
 *     responses:
 *       200:
 *         description: Comment deleted successfully.
 *       404:
 *         description: Comment not found.
 */

/* Delete Comment */
router.delete(
  "/comments/:commentId",
  authMiddleware,
  commentController.deleteComment
);

module.exports = router;