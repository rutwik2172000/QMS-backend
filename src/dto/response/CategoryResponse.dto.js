const CategoryResponseDTO = (category) => {
  if (!category) return null;

  return {
    id: category._id || category.id,

    name: category.name,

    description: category.description,

    color: category.color,

    isActive: category.isActive,

    createdBy: category.createdBy,

    createdAt: category.createdAt,

    updatedAt: category.updatedAt,
  };
};

module.exports = CategoryResponseDTO;