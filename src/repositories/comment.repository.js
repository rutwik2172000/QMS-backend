const { Comment } = require("../models");

/* Get All Comments */
const findAll = async (filter = {}, options = {}) => {
  const {
    sort = { createdAt: 1 },
    skip = 0,
    limit = 0,
  } = options;

  return await Comment.find(filter)
    .populate("createdBy", "firstName lastName email avatar")
    .sort(sort)
    .skip(skip)
    .limit(limit);
};

/* Get Comment By ID */
const findById = async (commentId) => {
  return await Comment.findById(commentId)
    .populate("createdBy", "firstName lastName email avatar");
};

/* Get Comments By Query ID */
const findByQueryId = async (
  queryId,
  options = {}
) => {
  const {
    sort = { createdAt: 1 },
    skip = 0,
    limit = 0,
  } = options;

  return await Comment.find({
    query: queryId,
  })
    .populate("createdBy", "firstName lastName email avatar")
    .sort(sort)
    .skip(skip)
    .limit(limit);
};

/* Create Comment */
const create = async (commentData) => {
  return await Comment.create(commentData);
};

/* Update Comment */
const update = async (
  commentId,
  updateData
) => {
  return await Comment.findByIdAndUpdate(
    commentId,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  ).populate(
    "createdBy",
    "firstName lastName email avatar"
  );
};

/* Delete Comment */
const remove = async (commentId) => {
  return await Comment.findByIdAndDelete(
    commentId
  );
};

/* Count Comments */
const count = async (filter = {}) => {
  return await Comment.countDocuments(filter);
};

module.exports = {
  findAll,
  findById,
  findByQueryId,
  create,
  update,
  remove,
  count,
};