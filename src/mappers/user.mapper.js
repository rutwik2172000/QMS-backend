const toUserResponse = (user) => {
  if (!user) return null;

  return {
    id: user._id,

    firstName: user.firstName,

    lastName: user.lastName,

    email: user.email,

    role: user.role,

    avatar: user.avatar,

    isActive: user.isActive,

    lastLogin: user.lastLogin,

    createdAt: user.createdAt,

    updatedAt: user.updatedAt,
  };
};

const toUserListResponse = (users = []) => {
  return users.map(toUserResponse);
};

module.exports = {
  toUserResponse,
  toUserListResponse,
};