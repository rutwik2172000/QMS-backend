import { HTTP_STATUS, MESSAGE } from "../constants/index.js";

import { asyncHandler, ApiError } from "../utils/index.js";

import { sendResponse } from "../helpers/index.js";

import {
  CreateQueryDTO,
  UpdateQueryDTO,
} from "../dto/request/index.js";

import { queryService } from "../services/index.js";

/* Get All Queries */
export const getAllQueries = asyncHandler(async (req, res) => {
  const queries = await queryService.getAllQueries(req.query);

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    queries
  );
});

/* Get Query By ID */
export const getQueryById = asyncHandler(async (req, res) => {
  const query = await queryService.getQueryById(req.params.id);

  if (!query) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGE.QUERY_NOT_FOUND || "Query not found"
    );
  }

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    query
  );
});

/* Create Query */
export const createQuery = asyncHandler(async (req, res) => {
  const queryData = CreateQueryDTO(req.body);

  // attach logged-in user
  queryData.createdBy = req.user.id;

  const query = await queryService.createQuery(queryData);

  return sendResponse(
    res,
    HTTP_STATUS.CREATED,
    MESSAGE.QUERY_CREATED,
    query
  );
});

/* Update Query */
export const updateQuery = asyncHandler(async (req, res) => {
  const queryData = UpdateQueryDTO(req.body);

  const query = await queryService.updateQuery(
    req.params.id,
    queryData
  );

  if (!query) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGE.QUERY_NOT_FOUND || "Query not found"
    );
  }

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.QUERY_UPDATED,
    query
  );
});

/* Delete Query */
export const deleteQuery = asyncHandler(async (req, res) => {
  const deleted = await queryService.deleteQuery(req.params.id);

  if (!deleted) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGE.QUERY_NOT_FOUND || "Query not found"
    );
  }

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.QUERY_DELETED,
    null
  );
});