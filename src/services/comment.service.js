import { HTTP_STATUS, MESSAGE, ROLES } from "../constants/index.js";
import { ApiError } from "../utils/index.js";

import {
  ensureExists,
  getPagination,
} from "../helpers/index.js";

import {
  commentRepository,
  queryRepository,
} from "../repositories/index.js";

import { commentMapper } from "../mappers/index.js";

const { 
  toCommentResponse, 
  toCommentListResponse 
} = commentMapper;

/* Get Comments By Query */
const getCommentsByQueryId = async (queryId, queryParams = {}) => {
  const query = await queryRepository.findById(queryId);

  ensureExists(query, MESSAGE.QUERY_NOT_FOUND);

  const { page, limit, skip } = getPagination(
    queryParams.page,
    queryParams.limit
  );

  const comments = await commentRepository.findByQueryId(queryId, {
    skip,
    limit,
  });

  const total = await commentRepository.count({
    query: queryId,
  });

  return {
    comments: toCommentListResponse(comments),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

/* Create Comment */
const createComment = async (commentData) => {
  const query = await queryRepository.findById(commentData.query);

  ensureExists(query, MESSAGE.QUERY_NOT_FOUND);

  const comment = await commentRepository.create(commentData);

  return toCommentResponse(comment);
};

/* Update Comment */
const updateComment = async (commentId, updateData, currentUser) => {
  const comment = await commentRepository.findById(commentId);

  ensureExists(comment, MESSAGE.COMMENT_NOT_FOUND);

  const isOwner =
    comment.createdBy.toString() === currentUser.id;

  const isAdmin = currentUser.role === ROLES.ADMIN;

  if (!isOwner && !isAdmin) {
    throw new ApiError(
      HTTP_STATUS.FORBIDDEN,
      MESSAGE.FORBIDDEN
    );
  }

  updateData.isEdited = true;

  const updatedComment = await commentRepository.update(
    commentId,
    updateData
  );

  return toCommentResponse(updatedComment);
};

/* Delete Comment */
const deleteComment = async (commentId, currentUser) => {
  const comment = await commentRepository.findById(commentId);

  ensureExists(comment, MESSAGE.COMMENT_NOT_FOUND);

  const isOwner =
    comment.createdBy.toString() === currentUser.id;

  const isAdmin = currentUser.role === ROLES.ADMIN;

  if (!isOwner && !isAdmin) {
    throw new ApiError(
      HTTP_STATUS.FORBIDDEN,
      MESSAGE.FORBIDDEN
    );
  }

  await commentRepository.remove(commentId);

  return { success: true };
};

export default {
  getCommentsByQueryId,
  createComment,
  updateComment,
  deleteComment,
};