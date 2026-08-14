import { HTTP_STATUS } from "../constants/index.js";

const notFoundMiddleware = (req, res) => {
  return res.status(HTTP_STATUS.NOT_FOUND).json({
    success: false,
    message: `Route '${req.originalUrl}' not found.`,
  });
};

export default notFoundMiddleware;