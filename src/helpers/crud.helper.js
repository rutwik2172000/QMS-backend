import { ApiError } from "../utils/ApiError.js";

export const ensureExists = (
  document,
  message = "Resource not found"
) => {
  if (!document) {
    throw new ApiError(404, message);
  }

  return document;
};

export const throwIfExists = (
  document,
  message = "Resource already exists"
) => {
  if (document) {
    throw new ApiError(409, message);
  }
};