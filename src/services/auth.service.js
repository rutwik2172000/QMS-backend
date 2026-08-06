const bcrypt = require("bcryptjs");

const {
  HTTP_STATUS,
  MESSAGE,
} = require("../constants");

const {
  ApiError,
} = require("../utils");

const {
  authRepository,
} = require("../repositories");

const { generateToken } = require("../helpers");

const {
  userMapper: {
    toUserResponse,
  },
} = require("../mappers");

const registerUser = async (userData) => {
  const existingUser = await authRepository.findUserByEmail(userData.email);

  if (existingUser) {
    throw new ApiError(
      HTTP_STATUS.CONFLICT,
      "Email already registered."
    );
  }

  const hashedPassword = await bcrypt.hash(userData.password, 10);

  const newUser = await authRepository.createUser({
    ...userData,
    password: hashedPassword,
  });

const token = generateToken(newUser);

  return {
    token,
    user: toUserResponse(newUser),
  };
};

const loginUser = async (loginData) => {
  const user = await authRepository.findUserByEmail(
    loginData.email,
    true
  );

  if (!user) {
    throw new ApiError(
      HTTP_STATUS.UNAUTHORIZED,
      MESSAGE.INVALID_CREDENTIALS
    );
  }

  const isPasswordCorrect = await bcrypt.compare(
    loginData.password,
    user.password
  );

  if (!isPasswordCorrect) {
    throw new ApiError(
      HTTP_STATUS.UNAUTHORIZED,
      MESSAGE.INVALID_CREDENTIALS
    );
  }

  await authRepository.updateLastLogin(user._id);

const token = generateToken(user);

  return {
    token,
    user: toUserResponse(user),
  };
};

const getProfile = async (userId) => {
  const user = await authRepository.findUserById(userId);

  if (!user) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGE.USER_NOT_FOUND
    );
  }

  return toUserResponse(user);
};

module.exports = {
  registerUser,
  loginUser,
  getProfile,
};