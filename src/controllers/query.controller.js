const { HTTP_STATUS, MESSAGE } = require("../constants");

const { asyncHandler } = require("../utils");

const { sendResponse } = require("../helpers");

const {
  CreateQueryDTO,
  UpdateQueryDTO,
} = require("../dto/request");

const { queryService } = require("../services");

/* Get All Queries */
const getAllQueries = asyncHandler(async (req, res) => {
  const queries = await queryService.getAllQueries();

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    queries
  );
});

/* Get Query By ID */
const getQueryById = asyncHandler(async (req, res) => {
  const query = await queryService.getQueryById(
    req.params.id
  );

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    query
  );
});

/* Create Query */
const createQuery = asyncHandler(async (req, res) => {
  const queryData = CreateQueryDTO(req.body);

  queryData.createdBy = req.user.userId;

  const query = await queryService.createQuery(
    queryData
  );

  return sendResponse(
    res,
    HTTP_STATUS.CREATED,
    MESSAGE.QUERY_CREATED,
    query
  );
});

/* Update Query */
const updateQuery = asyncHandler(async (req, res) => {
  const queryData = UpdateQueryDTO(req.body);

  const query = await queryService.updateQuery(
    req.params.id,
    queryData
  );

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.QUERY_UPDATED,
    query
  );
});

/* Delete Query */
const deleteQuery = asyncHandler(async (req, res) => {
  await queryService.deleteQuery(req.params.id);

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.QUERY_DELETED,
    null
  );
});

module.exports = {
  getAllQueries,
  getQueryById,
  createQuery,
  updateQuery,
  deleteQuery,
};