export const LoginDTO = (body = {}) => {
  return {
    email: body.email?.trim().toLowerCase(),
    password: body.password,
  };
};