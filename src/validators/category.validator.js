const { body } = require("express-validator");

/* Create Category */
const createCategoryValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Category name is required.")
    .isLength({ min: 2, max: 50 })
    .withMessage("Category name must be between 2 and 50 characters."),

  body("description")
    .optional()
    .trim()
    .isLength({ max: 255 })
    .withMessage("Description cannot exceed 255 characters."),

  body("color")
    .optional()
    .matches(/^#([A-Fa-f0-9]{6})$/)
    .withMessage("Invalid color code."),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be true or false."),
];

/**
 * Update Category
 */
const updateCategoryValidator = [
  body("name")
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("Category name must be between 2 and 50 characters."),

  body("description")
    .optional()
    .trim()
    .isLength({ max: 255 })
    .withMessage("Description cannot exceed 255 characters."),

  body("color")
    .optional()
    .matches(/^#([A-Fa-f0-9]{6})$/)
    .withMessage("Invalid color code."),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be true or false."),
];

module.exports = {
  createCategoryValidator,
  updateCategoryValidator,
};