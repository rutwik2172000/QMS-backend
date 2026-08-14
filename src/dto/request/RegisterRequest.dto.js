export const RegisterDTO = (body = {}) => {
  return {
    firstName: body.firstName?.trim(),

    lastName: body.lastName?.trim() || "",

    email: body.email?.trim().toLowerCase(),

    password: body.password,

    role: body.role || "USER",
  };
};