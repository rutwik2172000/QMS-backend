const { CategoryResponseDTO } = require("../dto/response");

const toCategoryResponse = (category) => {
  if (!category) return null;

  return CategoryResponseDTO(category);
};

const toCategoryListResponse = (categories = []) => {
  return categories.map((category) => CategoryResponseDTO(category));
};

module.exports = {
  toCategoryResponse,
  toCategoryListResponse,
};