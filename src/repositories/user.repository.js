import { User } from "../models/index.js";

/* Get All Users */
export const findAll = async (filter = {}, options = {}) => {
  const {
    sort = { createdAt: -1 },
    skip = 0,
    limit = 0,
  } = options;

  return await User.find(filter)
    .select("-password")
    .sort(sort)
    .skip(skip)
    .limit(limit);
};

/* Get User By ID */
export const findById = async (userId) => {
  return await User.findById(userId)
    .select("-password");
};

/* Get User By Email */
export const findByEmail = async (
  email,
  includePassword = false
) => {
  const query = User.findOne({ email });

  if (includePassword) {
    query.select("+password");
  } else {
    query.select("-password");
  }

  return await query;
};

/* Create User */
export const create = async (userData) => {
  return await User.create(userData);
};

/* Update User */
export const update = async (
  userId,
  updateData
) => {
  return await User.findByIdAndUpdate(
    userId,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  ).select("-password");
};

/* Delete User */
export const remove = async (userId) => {
  return await User.findByIdAndDelete(userId);
};

/* Count Users */
export const count = async (filter = {}) => {
  return await User.countDocuments(filter);
};