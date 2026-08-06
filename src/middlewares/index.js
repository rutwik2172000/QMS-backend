module.exports = {
  authMiddleware: require("./auth.middleware"),
  roleMiddleware: require("./role.middleware"),
  validationMiddleware: require("./validation.middleware"),
  uploadMiddleware: require("./upload.middleware"),
  errorMiddleware: require("./error.middleware"),
  notFoundMiddleware: require("./notFound.middleware"),
};