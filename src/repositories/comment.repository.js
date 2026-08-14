import { Comment } from "../models/index.js";

/* Get All Comments */
export const findAll = async (filter = {}, options = {}) => {
  const {
    sort = { createdAt: 1 },
    skip = 0,
    limit = 0,
  } = options;

  return await Comment.find(filter)
    .populate("createdBy", "firstName lastName email avatar")
    .sort(sort)
    .skip(skip)
    .limit(limit)
    .lean();
};

/* Get Comment By ID */
export const findById = async (commentId) => {
  return await Comment.findById(commentId)
    .populate("createdBy", "firstName lastName email avatar")
    .lean();
};

/* Get Comments By Query ID */
export const findByQueryId = async (
  queryId,
  options = {}
) => {
  const {
    sort = { createdAt: 1 },
    skip = 0,
    limit = 0,
  } = options;

  return await Comment.find({ query: queryId })
    .populate("createdBy", "firstName lastName email avatar")
    .sort(sort)
    .skip(skip)
    .limit(limit)
    .lean();
};

/* Create Comment */
export const create = async (commentData) => {
  return await Comment.create(commentData);
};

/* Update Comment */
export const update = async (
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
  )
    .populate("createdBy", "firstName lastName email avatar")
    .lean();
};

/* Delete Comment */
export const remove = async (commentId) => {
  return await Comment.findByIdAndDelete(commentId);
};

/* Count Comments */
export const count = async (filter = {}) => {
  return await Comment.countDocuments(filter);
};