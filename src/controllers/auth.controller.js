import { HTTP_STATUS, MESSAGE } from "../constants/index.js";

import { asyncHandler, ApiError } from "../utils/index.js";

import { sendResponse } from "../helpers/index.js";

import { RegisterDTO, LoginDTO } from "../dto/request/index.js";

import { authService } from "../services/index.js";

/* Register */
export const register = asyncHandler(async (req, res) => {
  const registerData = RegisterDTO(req.body);

  const result = await authService.registerUser(registerData);

  return sendResponse(
    res,
    HTTP_STATUS.CREATED,
    MESSAGE.REGISTER_SUCCESS,
    result
  );
});

/* Login */
export const login = asyncHandler(async (req, res) => {
  const loginData = LoginDTO(req.body);

  const result = await authService.loginUser(loginData);

  if (!result) {
    throw new ApiError(
      HTTP_STATUS.UNAUTHORIZED,
      MESSAGE.INVALID_CREDENTIALS || "Invalid credentials"
    );
  }

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.LOGIN_SUCCESS,
    result
  );
});

/* Profile */
export const profile = asyncHandler(async (req, res) => {
  const user = await authService.getProfile(req.user.id);

  if (!user) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGE.USER_NOT_FOUND || "User not found"
    );
  }

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    user
  );
});