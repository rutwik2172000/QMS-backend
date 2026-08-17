import { MESSAGE } from "../constants/index.js";

import {
  ensureExists,
  throwIfExists,
} from "../helpers/index.js";

import { categoryRepository } from "../repositories/index.js";

import { categoryMapper } from "../mappers/index.js";

const {
  toCategoryResponse,
  toCategoryListResponse,
} = categoryMapper;

/* Get All Categories */
export const getAllCategories = async () => {
  const categories = await categoryRepository.findAll();

  return toCategoryListResponse(categories);
};

/* Get Category By ID */
export const getCategoryById = async (categoryId) => {
  const category = await categoryRepository.findById(
    categoryId
  );

  ensureExists(
    category,
    MESSAGE.CATEGORY_NOT_FOUND
  );

  return toCategoryResponse(category);
};

/* Create Category */
export const createCategory = async (categoryData) => {
  const existingCategory =
    await categoryRepository.findByName(
      categoryData.name
    );

  throwIfExists(
    existingCategory,
    MESSAGE.CATEGORY_ALREADY_EXISTS
  );

  const category = await categoryRepository.create(
    categoryData
  );

  return toCategoryResponse(category);
};

/* Update Category */
export const updateCategory = async (
  categoryId,
  updateData
) => {
  const category = await categoryRepository.findById(
    categoryId
  );

  ensureExists(
    category,
    MESSAGE.CATEGORY_NOT_FOUND
  );

  if (
    updateData.name &&
    updateData.name.toLowerCase() !==
      category.name.toLowerCase()
  ) {
    const existingCategory =
      await categoryRepository.findByName(
        updateData.name
      );

    throwIfExists(
      existingCategory,
      MESSAGE.CATEGORY_ALREADY_EXISTS
    );
  }

  const updatedCategory =
    await categoryRepository.update(
      categoryId,
      updateData
    );

  return toCategoryResponse(updatedCategory);
};

/* Delete Category */
export const deleteCategory = async (categoryId) => {
  const category = await categoryRepository.findById(
    categoryId
  );

  ensureExists(
    category,
    MESSAGE.CATEGORY_NOT_FOUND
  );

  await categoryRepository.remove(categoryId);

  return true;
};