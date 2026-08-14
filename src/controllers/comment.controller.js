import { HTTP_STATUS, MESSAGE } from "../constants/index.js";

import { asyncHandler, ApiError } from "../utils/index.js";

import { sendResponse } from "../helpers/index.js";

import { CommentDTO } from "../dto/request/index.js";

import { commentService } from "../services/index.js";

/* Get Comments By Query */
export const getCommentsByQueryId = asyncHandler(async (req, res) => {
  const result = await commentService.getCommentsByQueryId(
    req.params.queryId,
    req.query
  );

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    result
  );
});

/* Create Comment */
export const createComment = asyncHandler(async (req, res) => {
  const commentData = CommentDTO(req.body);

  commentData.query = req.params.queryId;
  commentData.createdBy = req.user.id;

  const comment = await commentService.createComment(commentData);

  return sendResponse(
    res,
    HTTP_STATUS.CREATED,
    MESSAGE.COMMENT_CREATED,
    comment
  );
});

/* Update Comment */
export const updateComment = asyncHandler(async (req, res) => {
  const commentData = CommentDTO(req.body);

  const comment = await commentService.updateComment(
    req.params.commentId,
    commentData,
    req.user
  );

  if (!comment) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGE.COMMENT_NOT_FOUND || "Comment not found"
    );
  }

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.COMMENT_UPDATED,
    comment
  );
});

/* Delete Comment */
export const deleteComment = asyncHandler(async (req, res) => {
  const deleted = await commentService.deleteComment(
    req.params.commentId,
    req.user
  );

  if (!deleted) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGE.COMMENT_NOT_FOUND || "Comment not found"
    );
  }

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.COMMENT_DELETED,
    null
  );
});