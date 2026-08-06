const { HTTP_STATUS, MESSAGE } = require("../constants");

const { asyncHandler } = require("../utils");

const { sendResponse } = require("../helpers");

const { CommentDTO } = require("../dto/request");

const { commentService } = require("../services");

/* Get Comments By Query */
const getCommentsByQueryId = asyncHandler(async (req, res) => {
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
const createComment = asyncHandler(async (req, res) => {
  const commentData = CommentDTO(req.body);

  commentData.query = req.params.queryId;
  commentData.createdBy = req.user.userId;

  const comment = await commentService.createComment(commentData);

  return sendResponse(
    res,
    HTTP_STATUS.CREATED,
    MESSAGE.COMMENT_CREATED,
    comment
  );
});

/* Update Comment */
const updateComment = asyncHandler(async (req, res) => {
  const commentData = CommentDTO(req.body);

  const comment = await commentService.updateComment(
    req.params.commentId,
    commentData,
    req.user
  );

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.COMMENT_UPDATED,
    comment
  );
});

/* Delete Comment */
const deleteComment = asyncHandler(async (req, res) => {
  await commentService.deleteComment(
    req.params.commentId,
    req.user
  );

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.COMMENT_DELETED
  );
});

module.exports = {
  getCommentsByQueryId,
  createComment,
  updateComment,
  deleteComment,
};