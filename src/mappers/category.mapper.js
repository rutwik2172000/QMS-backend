import { CategoryResponseDTO } from "../dto/response/index.js";

export const toCategoryResponse = (category) => {
  if (!category) return null;

  return CategoryResponseDTO(category);
};

export const toCategoryListResponse = (categories = []) => {
  return categories.map((category) =>
    CategoryResponseDTO(category)
  );
};