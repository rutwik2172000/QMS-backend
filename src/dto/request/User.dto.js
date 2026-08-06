const UserDTO = (body) => {
  return {
    firstName: body.firstName?.trim(),

    lastName: body.lastName?.trim(),

    email: body.email?.trim().toLowerCase(),

    password: body.password,

    role: body.role,

    avatar: body.avatar,

    isActive: body.isActive,
  };
};

module.exports = UserDTO;