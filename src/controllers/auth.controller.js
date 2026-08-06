const HTTP_STATUS = require("../constants/httpStatus.constants");
const MESSAGE = require("../constants/message.constants");

const asyncHandler = require("../utils/asyncHandler");

const sendResponse = require("../helpers/response.helper");

const RegisterDTO = require("../dto/request/RegisterRequest.dto");
const LoginDTO = require("../dto/request/LoginRequest.dto");

const authService = require("../services/auth.service");

const register = asyncHandler(async (req, res) => {
  const registerData = RegisterDTO(req.body);

  const result = await authService.registerUser(registerData);

  return sendResponse(
    res,
    HTTP_STATUS.CREATED,
    MESSAGE.REGISTER_SUCCESS,
    result
  );
});

const login = asyncHandler(async (req, res) => {
  const loginData = LoginDTO(req.body);

  const result = await authService.loginUser(loginData);

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.LOGIN_SUCCESS,
    result
  );
});

const profile = asyncHandler(async (req, res) => {
  const user = await authService.getProfile(req.user.id);

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    user
  );
});

module.exports = {
  register,
  login,
  profile,
};