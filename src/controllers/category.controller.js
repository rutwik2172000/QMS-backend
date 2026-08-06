const { HTTP_STATUS, MESSAGE } = require("../constants");

const { asyncHandler } = require("../utils");

const { sendResponse } = require("../helpers");

const { CategoryDTO } = require("../dto/request");

const { categoryService } = require("../services");

/* Get All Categories */
const getAllCategories = asyncHandler(async (req, res) => {
  const categories = await categoryService.getAllCategories();

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    categories
  );
});

/* Get Category By ID */
const getCategoryById = asyncHandler(async (req, res) => {
  const category = await categoryService.getCategoryById(
    req.params.id
  );

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    category
  );
});

/* Create Category */
const createCategory = asyncHandler(async (req, res) => {
  const categoryData = CategoryDTO(req.body);

  categoryData.createdBy = req.user.userId;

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
const updateCategory = asyncHandler(async (req, res) => {
  const categoryData = CategoryDTO(req.body);

  const category = await categoryService.updateCategory(
    req.params.id,
    categoryData
  );

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.CATEGORY_UPDATED,
    category
  );
});

/* Delete Category */
const deleteCategory = asyncHandler(async (req, res) => {
  await categoryService.deleteCategory(req.params.id);

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.CATEGORY_DELETED,
    null
  );
});

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};