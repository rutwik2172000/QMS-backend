const UserResponseDTO = (user) => ({
  id: user.id,

  firstName: user.firstName,

  lastName: user.lastName,

  email: user.email,

  role: user.role,

  avatar: user.avatar,

  isActive: user.isActive,

  lastLogin: user.lastLogin,

  createdAt: user.createdAt,

  updatedAt: user.updatedAt,
});

module.exports = UserResponseDTO;