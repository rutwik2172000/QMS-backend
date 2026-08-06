const { HTTP_STATUS, MESSAGE, ROLES } = require("../constants");

const { ApiError } = require("../utils");

const {
  ensureExists,
  getPagination,
} = require("../helpers");

const {
  commentRepository,
  queryRepository,
} = require("../repositories");

const {
  commentMapper: {
    toCommentResponse,
    toCommentListResponse,
  },
} = require("../mappers");

/* Get Comments By Query */
const getCommentsByQueryId = async (
  queryId,
  queryParams = {}
) => {
  const query = await queryRepository.findById(queryId);

  ensureExists(query, MESSAGE.QUERY_NOT_FOUND);

  const { page, limit, skip } = getPagination(
    queryParams.page,
    queryParams.limit
  );

  const comments =
    await commentRepository.findByQueryId(
      queryId,
      {
        skip,
        limit,
      }
    );

  const total =
    await commentRepository.count({
      query: queryId,
    });

  return {
    comments:
      toCommentListResponse(comments),

    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

/* Create Comment */
const createComment = async (
  commentData
) => {
  const query =
    await queryRepository.findById(
      commentData.query
    );

  ensureExists(
    query,
    MESSAGE.QUERY_NOT_FOUND
  );

  const comment =
    await commentRepository.create(
      commentData
    );

  return toCommentResponse(comment);
};

/* Update Comment */
const updateComment = async (
  commentId,
  updateData,
  currentUser
) => {
  const comment =
    await commentRepository.findById(
      commentId
    );

  ensureExists(
    comment,
    MESSAGE.COMMENT_NOT_FOUND
  );

  const isOwner =
    comment.createdBy._id.toString() ===
    currentUser.userId;

  const isAdmin =
    currentUser.role === ROLES.ADMIN;

  if (!isOwner && !isAdmin) {
    throw new ApiError(
      HTTP_STATUS.FORBIDDEN,
      MESSAGE.FORBIDDEN
    );
  }

  updateData.isEdited = true;

  const updatedComment =
    await commentRepository.update(
      commentId,
      updateData
    );

  return toCommentResponse(
    updatedComment
  );
};

/* Delete Comment */
const deleteComment = async (
  commentId,
  currentUser
) => {
  const comment =
    await commentRepository.findById(
      commentId
    );

  ensureExists(
    comment,
    MESSAGE.COMMENT_NOT_FOUND
  );

  const isOwner =
    comment.createdBy._id.toString() ===
    currentUser.userId;

  const isAdmin =
    currentUser.role === ROLES.ADMIN;

  if (!isOwner && !isAdmin) {
    throw new ApiError(
      HTTP_STATUS.FORBIDDEN,
      MESSAGE.FORBIDDEN
    );
  }

  await commentRepository.remove(
    commentId
  );
};

module.exports = {
  getCommentsByQueryId,
  createComment,
  updateComment,
  deleteComment,
};