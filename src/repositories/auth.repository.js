const {
  User,
} = require("../models");

/* Find user by email */
const findUserByEmail = async (email, includePassword = false) => {
  const query = User.findOne({ email });

  if (includePassword) {
    query.select("+password");
  }

  return await query;
};

/* Find user by ID */
const findUserById = async (userId) => {
  return await User.findById(userId);
};

/* Create new user */
const createUser = async (userData) => {
  return await User.create(userData);
};

/* Update user */
const updateUser = async (userId, updateData) => {
  return await User.findByIdAndUpdate(userId, updateData, {
    new: true,
    runValidators: true,
  });
};

/* Delete user */
const deleteUser = async (userId) => {
  return await User.findByIdAndDelete(userId);
};

/* Update last login */
const updateLastLogin = async (userId) => {
  return await User.findByIdAndUpdate(
    userId,
    {
      lastLogin: new Date(),
    },
    {
      new: true,
    }
  );
};

module.exports = {
  findUserByEmail,
  findUserById,
  createUser,
  updateUser,
  deleteUser,
  updateLastLogin,
};