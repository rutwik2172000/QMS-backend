const { HTTP_STATUS, MESSAGE } = require("../constants");

const { asyncHandler } = require("../utils");

const { sendResponse } = require("../helpers");

const { UserDTO } = require("../dto/request");

const { userService } = require("../services");

/* Get All Users */
const getAllUsers = asyncHandler(async (req, res) => {
  const result = await userService.getAllUsers(req.query);

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    result
  );
});

/* Get User By ID */
const getUserById = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(
    req.params.id
  );

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    user
  );
});

/* Create User */
const createUser = asyncHandler(async (req, res) => {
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
const updateUser = asyncHandler(async (req, res) => {
  const userData = UserDTO(req.body);

  const user = await userService.updateUser(
    req.params.id,
    userData
  );

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.USER_UPDATED,
    user
  );
});

/* Delete User */
const deleteUser = asyncHandler(async (req, res) => {
  await userService.deleteUser(req.params.id);

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.USER_DELETED
  );
});

/* Change User Status */
const changeUserStatus = asyncHandler(async (req, res) => {
  const user = await userService.changeUserStatus(
    req.params.id,
    req.body.isActive
  );

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.USER_STATUS_UPDATED,
    user
  );
});

/* Change User Role */
const changeUserRole = asyncHandler(async (req, res) => {
  const user = await userService.changeUserRole(
    req.params.id,
    req.body.role
  );

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.USER_ROLE_UPDATED,
    user
  );
});

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  changeUserStatus,
  changeUserRole,
};