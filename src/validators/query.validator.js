const { body } = require("express-validator");
const mongoose = require("mongoose");

const { PRIORITY, STATUS } = require("../constants");

/* Create Query Validation */
const createQueryValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required.")
    .isLength({ min: 5, max: 150 })
    .withMessage("Title must be between 5 and 150 characters."),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Description is required.")
    .isLength({ min: 10, max: 1000 })
    .withMessage("Description must be between 10 and 1000 characters."),

  body("category")
    .notEmpty()
    .withMessage("Category is required.")
    .custom((value) => mongoose.Types.ObjectId.isValid(value))
    .withMessage("Invalid category ID."),

  body("priority")
    .optional()
    .isIn(Object.values(PRIORITY))
    .withMessage("Invalid priority."),

  body("assignedTo")
    .optional({ nullable: true })
    .custom((value) => {
      if (!value) return true;

      return mongoose.Types.ObjectId.isValid(value);
    })
    .withMessage("Invalid assigned user ID."),

  body("attachments")
    .optional()
    .isArray()
    .withMessage("Attachments must be an array."),
];

/* Update Query Validation */
const updateQueryValidator = [
  body("title")
    .optional()
    .trim()
    .isLength({ min: 5, max: 150 })
    .withMessage("Title must be between 5 and 150 characters."),

  body("description")
    .optional()
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage("Description must be between 10 and 1000 characters."),

  body("category")
    .optional()
    .custom((value) => mongoose.Types.ObjectId.isValid(value))
    .withMessage("Invalid category ID."),

  body("priority")
    .optional()
    .isIn(Object.values(PRIORITY))
    .withMessage("Invalid priority."),

  body("status")
    .optional()
    .isIn(Object.values(STATUS))
    .withMessage("Invalid status."),

  body("assignedTo")
    .optional({ nullable: true })
    .custom((value) => {
      if (!value) return true;

      return mongoose.Types.ObjectId.isValid(value);
    })
    .withMessage("Invalid assigned user ID."),

  body("attachments")
    .optional()
    .isArray()
    .withMessage("Attachments must be an array."),
];

module.exports = {
  createQueryValidator,
  updateQueryValidator,
};