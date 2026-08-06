const CategoryDTO = (body) => {
  return {
    name: body.name?.trim(),
    description: body.description?.trim(),
    color: body.color?.trim(),
    isActive: body.isActive,
  };
};

module.exports = CategoryDTO;