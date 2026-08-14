import { HTTP_STATUS } from "../constants/index.js";

const errorMiddleware = (err, req, res, next) => {
  console.error(err);

  const statusCode =
    err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;

  return res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    errors:
      process.env.NODE_ENV === "development"
        ? err.stack
        : null,
  });
};

export default errorMiddleware;