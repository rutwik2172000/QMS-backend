const express = require("express");

const router = express.Router();

const { userController } = require("../controllers");

const {
  userValidator: {
    userValidator,
  },
} = require("../validators");

const {
  authMiddleware,
  roleMiddleware,
  validationMiddleware,
} = require("../middlewares");

const { ROLES } = require("../constants");

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users
 *     description: Returns a paginated list of all users.
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Users fetched successfully.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Forbidden.
 */

/* Get All Users */
router.get(
  "/",
  authMiddleware,
  roleMiddleware(ROLES.ADMIN),
  userController.getAllUsers
);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Get user by ID
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     responses:
 *       200:
 *         description: User fetched successfully.
 *       404:
 *         description: User not found.
 */

/* Get User By ID */
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware(ROLES.ADMIN),
  userController.getUserById
);

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Create new user
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterRequest'
 *     responses:
 *       201:
 *         description: User created successfully.
 *       400:
 *         description: Validation failed.
 *       409:
 *         description: Email already exists.
 */

/* Create User */
router.post(
  "/",
  authMiddleware,
  roleMiddleware(ROLES.ADMIN),
  userValidator,
  validationMiddleware,
  userController.createUser
);

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Update user
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterRequest'
 *     responses:
 *       200:
 *         description: User updated successfully.
 *       404:
 *         description: User not found.
 */

/* Update User */
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware(ROLES.ADMIN),
  userValidator,
  validationMiddleware,
  userController.updateUser
);

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Delete user
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User deleted successfully.
 *       404:
 *         description: User not found.
 */

/* Delete User */
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(ROLES.ADMIN),
  userController.deleteUser
);

/**
 * @swagger
 * /users/{id}/status:
 *   patch:
 *     summary: Change user status
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               isActive:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: User status updated successfully.
 */

/* Change Status */
router.patch(
  "/:id/status",
  authMiddleware,
  roleMiddleware(ROLES.ADMIN),
  userController.changeUserStatus
);

/**
 * @swagger
 * /users/{id}/role:
 *   patch:
 *     summary: Change user role
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               role:
 *                 type: string
 *                 example: ADMIN
 *     responses:
 *       200:
 *         description: User role updated successfully.
 */

/* Change Role */
router.patch(
  "/:id/role",
  authMiddleware,
  roleMiddleware(ROLES.ADMIN),
  userController.changeUserRole
);

module.exports = router;