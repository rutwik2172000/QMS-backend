// helpers/crud.helper.js

const { ApiError } = require("../utils");
const { HTTP_STATUS } = require("../constants");

const ensureExists = (entity, message) => {
  if (!entity) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, message);
  }
};

const throwIfExists = (entity, message) => {
  if (entity) {
    throw new ApiError(HTTP_STATUS.CONFLICT, message);
  }
};

module.exports = {
  ensureExists,
  throwIfExists,
};