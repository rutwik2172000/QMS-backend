import { User } from "../models/index.js";

/* Find user by email */
export const findUserByEmail = async (
  email,
  includePassword = false
) => {
  const query = User.findOne({ email });

  if (includePassword) {
    query.select("+password");
  } else {
    query.select("-password");
  }
  return await query.lean();
};

/* Find user by ID */
export const findUserById = async (userId) => {
  return await User.findById(userId)
    .select("-password")
    .lean();
};

/* Create new user */
export const createUser = async (userData) => {
  return await User.create(userData);
};

/* Update user */
export const updateUser = async (userId, updateData) => {
  return await User.findByIdAndUpdate(userId, updateData, {
    new: true,
    runValidators: true,
  })
    .select("-password")
    .lean();
};

/* Delete user */
export const deleteUser = async (userId) => {
  return await User.findByIdAndDelete(userId);
};

/* Update last login */
export const updateLastLogin = async (userId) => {
  return await User.findByIdAndUpdate(
    userId,
    { lastLogin: new Date() },
    { new: true }
  ).lean();
};