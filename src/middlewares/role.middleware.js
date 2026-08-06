const { HTTP_STATUS, MESSAGE } = require("../constants");

const { ApiError } = require("../utils");

const roleMiddleware = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new ApiError(
          HTTP_STATUS.FORBIDDEN,
          MESSAGE.FORBIDDEN
        )
      );
    }

    next();
  };
};

module.exports = roleMiddleware;