const express = require("express");

const router = express.Router();

const { authController } = require("../controllers");

const {
  authValidator: {
    registerValidator,
    loginValidator,
  },
} = require("../validators");

const {
  authMiddleware,
  validationMiddleware,
} = require("../middlewares");

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     description: Creates a new user account in the Query Management System.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterRequest'
 *     responses:
 *       201:
 *         description: User registered successfully.
 *       400:
 *         description: Validation failed.
 *       409:
 *         description: Email already exists.
 *       500:
 *         description: Internal server error.
 */

/* Public Routes */

router.post(
  "/register",
  registerValidator,
  validationMiddleware,
  authController.register
);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login user
 *     description: Authenticate user and return JWT access token.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Login successful.
 *       400:
 *         description: Validation failed.
 *       401:
 *         description: Invalid email or password.
 *       500:
 *         description: Internal server error.
 */

router.post(
  "/login",
  loginValidator,
  validationMiddleware,
  authController.login
);

/**
 * @swagger
 * /auth/profile:
 *   get:
 *     summary: Get logged-in user profile
 *     description: Returns the profile of the authenticated user.
 *     tags:
 *       - Authentication
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile fetched successfully.
 *       401:
 *         description: Unauthorized.
 *       500:
 *         description: Internal server error.
 */

/* Protected Routes */

router.get(
  "/profile",
  authMiddleware,
  authController.profile
);

module.exports = router;