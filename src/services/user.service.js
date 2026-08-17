import { MESSAGE } from "../constants/index.js";

import {
  ensureExists,
  throwIfExists,
  getPagination,
  hashPassword,
} from "../helpers/index.js";

import { userRepository } from "../repositories/index.js";

import { userMapper } from "../mappers/index.js";

const {
  toUserResponse,
  toUserListResponse,
} = userMapper;

/* Get All Users */
export const getAllUsers = async (queryParams = {}) => {
  const { page, limit, skip } = getPagination(
    queryParams.page,
    queryParams.limit
  );

  const filter = {
    isDeleted: false,
  };

  const users = await userRepository.findAll(filter, {
    skip,
    limit,
  });

  const total = await userRepository.count(filter);

  return {
    users: toUserListResponse(users),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

/* Get User By ID */
export const getUserById = async (userId) => {
  const user = await userRepository.findById(userId);

  ensureExists(
    user,
    MESSAGE.USER_NOT_FOUND
  );

  return toUserResponse(user);
};

/* Create User */
export const createUser = async (userData) => {
  const existingUser = await userRepository.findByEmail(
    userData.email
  );

  throwIfExists(
    existingUser,
    MESSAGE.EMAIL_ALREADY_EXISTS
  );

  const hashedPassword = await hashPassword(
    userData.password
  );

  const user = await userRepository.create({
    ...userData,
    password: hashedPassword,
  });

  return toUserResponse(user);
};

/* Update User */
export const updateUser = async (userId, updateData) => {
  const user = await userRepository.findById(userId);

  ensureExists(
    user,
    MESSAGE.USER_NOT_FOUND
  );

  if (
    updateData.email &&
    updateData.email !== user.email
  ) {
    const existingUser = await userRepository.findByEmail(
      updateData.email
    );

    throwIfExists(
      existingUser,
      MESSAGE.EMAIL_ALREADY_EXISTS
    );
  }

  const dataToUpdate = {
    ...updateData,
  };

  if (dataToUpdate.password) {
    dataToUpdate.password = await hashPassword(
      dataToUpdate.password
    );
  }

  const updatedUser = await userRepository.update(
    userId,
    dataToUpdate
  );

  return toUserResponse(updatedUser);
};

/* Delete User - Soft Delete */
export const deleteUser = async (userId) => {
  const user = await userRepository.findById(userId);

  ensureExists(
    user,
    MESSAGE.USER_NOT_FOUND
  );

  if (user.isDeleted) {
    throwIfExists(
      true,
      MESSAGE.USER_ALREADY_DELETED
    );
  }

  await userRepository.update(userId, {
    isDeleted: true,
  });

  return true;
};

/* Change User Status */
export const changeUserStatus = async (
  userId,
  isActive
) => {
  const user = await userRepository.findById(userId);

  ensureExists(
    user,
    MESSAGE.USER_NOT_FOUND
  );

  const updatedUser = await userRepository.update(
    userId,
    { isActive }
  );

  return toUserResponse(updatedUser);
};

/* Change User Role */
export const changeUserRole = async (
  userId,
  role
) => {
  const user = await userRepository.findById(userId);

  ensureExists(
    user,
    MESSAGE.USER_NOT_FOUND
  );

  const updatedUser = await userRepository.update(
    userId,
    { role }
  );

  return toUserResponse(updatedUser);
};