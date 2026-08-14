import { HTTP_STATUS, MESSAGE } from "../constants/index.js";
import { ApiError } from "../utils/index.js";
import { categoryRepository } from "../repositories/index.js";

import { categoryMapper } from "../mappers/index.js";

const { 
  toCategoryResponse, 
  toCategoryListResponse 
} = categoryMapper;

/* Get All Categories */
const getAllCategories = async () => {
  const categories = await categoryRepository.findAll();

  return toCategoryListResponse(categories);
};

/* Get Category By ID */
const getCategoryById = async (categoryId) => {
  const category = await categoryRepository.findById(categoryId);

  if (!category) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGE.CATEGORY_NOT_FOUND
    );
  }

  return toCategoryResponse(category);
};

/* Create Category */
const createCategory = async (categoryData) => {
  const existingCategory = await categoryRepository.findByName(
    categoryData.name
  );

  if (existingCategory) {
    throw new ApiError(
      HTTP_STATUS.CONFLICT,
      "Category already exists."
    );
  }

  const category = await categoryRepository.create(categoryData);

  return toCategoryResponse(category);
};

/* Update Category */
const updateCategory = async (categoryId, updateData) => {
  const category = await categoryRepository.findById(categoryId);

  if (!category) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGE.CATEGORY_NOT_FOUND
    );
  }

  if (
    updateData.name &&
    updateData.name.toLowerCase() !== category.name.toLowerCase()
  ) {
    const existingCategory =
      await categoryRepository.findByName(updateData.name);

    if (existingCategory) {
      throw new ApiError(
        HTTP_STATUS.CONFLICT,
        "Category already exists."
      );
    }
  }

  const updatedCategory = await categoryRepository.update(
    categoryId,
    updateData
  );

  return toCategoryResponse(updatedCategory);
};

/* Delete Category */
const deleteCategory = async (categoryId) => {
  const category = await categoryRepository.findById(categoryId);

  if (!category) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGE.CATEGORY_NOT_FOUND
    );
  }

  await categoryRepository.remove(categoryId);

  return { success: true };
};

export default {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};