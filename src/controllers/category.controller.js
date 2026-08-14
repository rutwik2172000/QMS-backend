import { HTTP_STATUS, MESSAGE } from "../constants/index.js";

import { asyncHandler, ApiError } from "../utils/index.js";

import { sendResponse } from "../helpers/index.js";

import { CategoryDTO } from "../dto/request/index.js";

import { categoryService } from "../services/index.js";

/* Get All Categories */
export const getAllCategories = asyncHandler(async (req, res) => {
  const categories = await categoryService.getAllCategories();

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    categories
  );
});

/* Get Category By ID */
export const getCategoryById = asyncHandler(async (req, res) => {
  const category = await categoryService.getCategoryById(
    req.params.id
  );

  if (!category) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGE.CATEGORY_NOT_FOUND || "Category not found"
    );
  }

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    category
  );
});

/* Create Category */
export const createCategory = asyncHandler(async (req, res) => {
  const categoryData = CategoryDTO(req.body);

  // attach logged-in user
  categoryData.createdBy = req.user.id;

  const category = await categoryService.createCategory(
    categoryData
  );

  return sendResponse(
    res,
    HTTP_STATUS.CREATED,
    MESSAGE.CATEGORY_CREATED,
    category
  );
});

/* Update Category */
export const updateCategory = asyncHandler(async (req, res) => {
  const categoryData = CategoryDTO(req.body);

  const category = await categoryService.updateCategory(
    req.params.id,
    categoryData
  );

  if (!category) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGE.CATEGORY_NOT_FOUND || "Category not found"
    );
  }

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.CATEGORY_UPDATED,
    category
  );
});

/* Delete Category */
export const deleteCategory = asyncHandler(async (req, res) => {
  const deleted = await categoryService.deleteCategory(
    req.params.id
  );

  if (!deleted) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGE.CATEGORY_NOT_FOUND || "Category not found"
    );
  }

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.CATEGORY_DELETED,
    null
  );
});