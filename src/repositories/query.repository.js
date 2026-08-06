const { Query } = require("../models");

/* Get All Queries */
const findAll = async (filter = {}, options = {}) => {
  const {
    sort = { createdAt: -1 },
    skip = 0,
    limit = 0,
  } = options;

  return await Query.find(filter)
    .populate("category", "name color")
    .populate("createdBy", "firstName lastName email")
    .populate("assignedTo", "firstName lastName email")
    .sort(sort)
    .skip(skip)
    .limit(limit);
};

/* Get Query By ID */
const findById = async (queryId) => {
  return await Query.findById(queryId)
    .populate("category", "name color")
    .populate("createdBy", "firstName lastName email")
    .populate("assignedTo", "firstName lastName email");
};

/* Find By Ticket ID */
const findByTicketId = async (ticketId) => {
  return await Query.findOne({ ticketId })
    .populate("category", "name color")
    .populate("createdBy", "firstName lastName email")
    .populate("assignedTo", "firstName lastName email");
};

/* Create Query */
const create = async (queryData) => {
  return await Query.create(queryData);
};

/* Update Query */
const update = async (queryId, updateData) => {
  return await Query.findByIdAndUpdate(
    queryId,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  )
    .populate("category", "name color")
    .populate("createdBy", "firstName lastName email")
    .populate("assignedTo", "firstName lastName email");
};

/* Delete Query */
const remove = async (queryId) => {
  return await Query.findByIdAndDelete(queryId);
};

/* Count Queries */
const count = async (filter = {}) => {
  return await Query.countDocuments(filter);
};

module.exports = {
  findAll,
  findById,
  findByTicketId,
  create,
  update,
  remove,
  count,
};