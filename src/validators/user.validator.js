import { body } from "express-validator";
import { ROLES } from "../constants/index.js";

const userValidator = [
  body("firstName")
    .trim()
    .notEmpty()
    .withMessage("First name is required."),

  body("lastName")
    .trim()
    .notEmpty()
    .withMessage("Last name is required."),

  body("email")
    .trim()
    .isEmail()
    .withMessage("Invalid email."),

  body("password")
    .optional()
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters."),

  body("role")
    .optional()
    .isIn(Object.values(ROLES))
    .withMessage("Invalid role."),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be true or false."),
];

export { userValidator };