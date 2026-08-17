import bcrypt from "bcryptjs";

import { HTTP_STATUS, MESSAGE } from "../constants/index.js";

import { ApiError } from "../utils/index.js";

import { authRepository } from "../repositories/index.js";

import {
  generateToken,
  hashPassword,
} from "../helpers/index.js";

import { userMapper } from "../mappers/index.js";

const { toUserResponse } = userMapper;

/* Register User */
export const registerUser = async (userData) => {
  const existingUser =
    await authRepository.findUserByEmail(
      userData.email
    );

  if (existingUser) {
    throw new ApiError(
      HTTP_STATUS.CONFLICT,
      MESSAGE.EMAIL_ALREADY_EXISTS
    );
  }

  const hashedPassword = await hashPassword(
    userData.password
  );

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

/* Login User */
export const loginUser = async (loginData) => {
  const user =
    await authRepository.findUserByEmail(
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

  await authRepository.updateLastLogin(
    user._id
  );

  const token = generateToken(user);

  return {
    token,
    user: toUserResponse(user),
  };
};

/* Get Profile */
export const getProfile = async (userId) => {
  const user =
    await authRepository.findUserById(userId);

  if (!user) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGE.USER_NOT_FOUND
    );
  }

  return toUserResponse(user);
};