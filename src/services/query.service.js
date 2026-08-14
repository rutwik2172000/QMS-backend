import { HTTP_STATUS, MESSAGE } from "../constants/index.js";
import { ApiError, generateTicketId } from "../utils/index.js";
import {
  getPagination,
  buildQueryFilter,
  ensureExists,
} from "../helpers/index.js";

import {
  queryRepository,
  categoryRepository,
  userRepository,
} from "../repositories/index.js";

import { queryMapper } from "../mappers/index.js";

const {
  toQueryResponse,
  toQueryListResponse,
} = queryMapper;

/* Get All Queries */
const getAllQueries = async (queryParams = {}) => {
  const { page, limit, skip } = getPagination(
    queryParams.page,
    queryParams.limit
  );

  const filter = buildQueryFilter(queryParams);

  const queries = await queryRepository.findAll(filter, {
    skip,
    limit,
  });

  const total = await queryRepository.count(filter);

  return {
    queries: toQueryListResponse(queries),
    pagination: {
      page,
      limit,
      total,
      totalPages: limit > 0 ? Math.ceil(total / limit) : 1,
    },
  };
};

/* Get Query By ID */
const getQueryById = async (queryId) => {
  const query = await queryRepository.findById(queryId);

  ensureExists(query, MESSAGE.QUERY_NOT_FOUND);

  return toQueryResponse(query);
};

/* Create Query */
const createQuery = async (queryData) => {
  const category = await categoryRepository.findById(
    queryData.category
  );

  ensureExists(category, MESSAGE.CATEGORY_NOT_FOUND);

  if (queryData.assignedTo) {
    const assignedUser = await userRepository.findById(
      queryData.assignedTo
    );

    ensureExists(assignedUser, MESSAGE.USER_NOT_FOUND);
  }

  const query = await queryRepository.create({
    ...queryData,
    ticketId: generateTicketId(),
  });

  return toQueryResponse(query);
};

/* Update Query */
const updateQuery = async (queryId, updateData) => {
  const query = await queryRepository.findById(queryId);

  ensureExists(query, MESSAGE.QUERY_NOT_FOUND);

  if (updateData.category) {
    const category = await categoryRepository.findById(
      updateData.category
    );

    ensureExists(category, MESSAGE.CATEGORY_NOT_FOUND);
  }

  if (updateData.assignedTo) {
    const assignedUser = await userRepository.findById(
      updateData.assignedTo
    );

    ensureExists(assignedUser, MESSAGE.USER_NOT_FOUND);
  }

  const updatedQuery = await queryRepository.update(
    queryId,
    updateData
  );

  return toQueryResponse(updatedQuery);
};

/* Delete Query */
const deleteQuery = async (queryId) => {
  const query = await queryRepository.findById(queryId);

  ensureExists(query, MESSAGE.QUERY_NOT_FOUND);

  await queryRepository.remove(queryId);

  return { success: true };
};

export default {
  getAllQueries,
  getQueryById,
  createQuery,
  updateQuery,
  deleteQuery,
};