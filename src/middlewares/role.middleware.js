import { HTTP_STATUS, MESSAGE } from "../constants/index.js";
import { ApiError } from "../utils/index.js";

const roleMiddleware = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user?.role)) {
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

export default roleMiddleware;