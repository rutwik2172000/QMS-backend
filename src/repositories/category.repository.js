import { Category } from "../models/index.js";

/* Get all categories */
export const findAll = async (filter = {}) => {
  return await Category.find(filter)
    .sort({ createdAt: -1 })
    .populate("createdBy", "firstName lastName email")
    .lean();
};

/* Find category by ID */
export const findById = async (categoryId) => {
  return await Category.findById(categoryId)
    .populate("createdBy", "firstName lastName email")
    .lean();
};

/* Find category by name (case-insensitive) */
export const findByName = async (name) => {
  return await Category.findOne({
    name: new RegExp(`^${name}$`, "i"),
  }).lean();
};

/* Create category */
export const create = async (categoryData) => {
  return await Category.create(categoryData);
};

/* Update category */
export const update = async (categoryId, updateData) => {
  return await Category.findByIdAndUpdate(
    categoryId,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  ).lean();
};

/* Delete category */
export const remove = async (categoryId) => {
  return await Category.findByIdAndDelete(categoryId);
};