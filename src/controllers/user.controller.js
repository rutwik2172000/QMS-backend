import { HTTP_STATUS, MESSAGE } from "../constants/index.js";

import { asyncHandler, ApiError } from "../utils/index.js";

import { sendResponse } from "../helpers/index.js";

import { UserDTO } from "../dto/request/index.js";

import { userService } from "../services/index.js";

/* Get All Users */
export const getAllUsers = asyncHandler(async (req, res) => {
  const result = await userService.getAllUsers(req.query);

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    result
  );
});

/* Get User By ID */
export const getUserById = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(req.params.id);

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

/* Create User */
export const createUser = asyncHandler(async (req, res) => {
  const userData = UserDTO(req.body);

  const user = await userService.createUser(userData);

  return sendResponse(
    res,
    HTTP_STATUS.CREATED,
    MESSAGE.USER_CREATED,
    user
  );
});

/* Update User */
export const updateUser = asyncHandler(async (req, res) => {
  const userData = UserDTO(req.body);

  const user = await userService.updateUser(
    req.params.id,
    userData
  );

  if (!user) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGE.USER_NOT_FOUND || "User not found"
    );
  }

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.USER_UPDATED,
    user
  );
});

/* Delete User */
export const deleteUser = asyncHandler(async (req, res) => {
  const deletedUser = await userService.deleteUser(req.params.id);

  if (!deletedUser) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGE.USER_NOT_FOUND || "User not found"
    );
  }

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.USER_DELETED,
    null
  );
});

/* Change User Status */
export const changeUserStatus = asyncHandler(async (req, res) => {
  const user = await userService.changeUserStatus(
    req.params.id,
    req.body.isActive
  );

  if (!user) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGE.USER_NOT_FOUND || "User not found"
    );
  }

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.USER_STATUS_UPDATED,
    user
  );
});

/* Change User Role */
export const changeUserRole = asyncHandler(async (req, res) => {
  const user = await userService.changeUserRole(
    req.params.id,
    req.body.role
  );

  if (!user) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGE.USER_NOT_FOUND || "User not found"
    );
  }

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.USER_ROLE_UPDATED,
    user
  );
});