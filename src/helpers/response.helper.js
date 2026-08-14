import {ApiResponse} from "../utils/ApiResponse.js";

export const sendResponse = (
  res,
  statusCode = 200,
  message = "Success",
  data = null
) => {
  return res.status(statusCode).json(
    new ApiResponse(true, message, data)
  );
};