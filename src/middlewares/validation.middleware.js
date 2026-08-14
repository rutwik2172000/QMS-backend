import { validationResult } from "express-validator";
import { HTTP_STATUS, MESSAGE } from "../constants/index.js";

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

export default validationMiddleware;