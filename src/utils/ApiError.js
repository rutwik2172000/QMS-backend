class ApiError extends Error {
  constructor(statusCode = 500, message = "Something went wrong") {
    super(message);

    this.success = false;
    this.statusCode = statusCode;
    this.message = message;

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = ApiError;