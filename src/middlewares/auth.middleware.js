import jwt from "jsonwebtoken";

import { env } from "../config/index.js";
import { HTTP_STATUS, MESSAGE } from "../constants/index.js";
import { ApiError } from "../utils/index.js";

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      throw new ApiError(
        HTTP_STATUS.UNAUTHORIZED,
        MESSAGE.UNAUTHORIZED
      );
    }

    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : null;

    if (!token) {
      throw new ApiError(
        HTTP_STATUS.UNAUTHORIZED,
        MESSAGE.UNAUTHORIZED
      );
    }

    const decoded = jwt.verify(token, env.jwt.secret);

    req.user = {
      id: decoded.userId || decoded.id,
      role: decoded.role,
    };

    next();
  } catch (error) {
    console.error(error);
    next(error);
  }
};

export default authMiddleware;