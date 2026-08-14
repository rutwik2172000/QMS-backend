import { body } from "express-validator";

/* Create Comment */
const createCommentValidator = [
  body("comment")
    .trim()
    .notEmpty()
    .withMessage("Comment is required.")
    .isLength({ min: 2, max: 1000 })
    .withMessage("Comment must be between 2 and 1000 characters."),
];

/* Update Comment */
const updateCommentValidator = [
  body("comment")
    .trim()
    .notEmpty()
    .withMessage("Comment is required.")
    .isLength({ min: 2, max: 1000 })
    .withMessage("Comment must be between 2 and 1000 characters."),
];

export { createCommentValidator, updateCommentValidator };