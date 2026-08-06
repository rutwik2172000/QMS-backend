const { validationResult } = require("express-validator");
const HTTP_STATUS = require("../constants");
const MESSAGE = require("../constants");

const validationMiddleware = (req, res, next) => {
  const errors = validationResult(req);

  if (errors.isEmpty()) {
    return next();
  }

  return res.status(HTTP_STATUS.BAD_REQUEST).json({
    success: false,
    message: MESSAGE.VALIDATION_ERROR,
    errors: errors.array().map((error) => ({
      field: error.path,
      message: error.msg,
    })),
  });
};

module.exports = validationMiddleware;