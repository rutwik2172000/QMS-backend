const { Category } = require("../models");

/* Get all categories */
const findAll = async (filter = {}) => {
  return await Category.find(filter)
    .sort({ createdAt: -1 })
    .populate("createdBy", "firstName lastName email");
};

/* Find category by ID */
const findById = async (categoryId) => {
  return await Category.findById(categoryId).populate(
    "createdBy",
    "firstName lastName email"
  );
};

/* Find category by name */
const findByName = async (name) => {
  return await Category.findOne({
    name: new RegExp(`^${name}$`, "i"),
  });
};

/* Create category */
const create = async (categoryData) => {
  return await Category.create(categoryData);
};

/* Update category */
const update = async (categoryId, updateData) => {
  return await Category.findByIdAndUpdate(
    categoryId,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  );
};

/* Delete category */
const remove = async (categoryId) => {
  return await Category.findByIdAndDelete(categoryId);
};

module.exports = {
  findAll,
  findById,
  findByName,
  create,
  update,
  remove,
};