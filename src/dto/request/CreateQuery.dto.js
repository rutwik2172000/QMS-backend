const CreateQueryDTO = (body) => {
  return {
    title: body.title?.trim(),

    description: body.description?.trim(),

    category: body.category,

    priority: body.priority,

    assignedTo: body.assignedTo || null,

    attachments: body.attachments || [],
  };
};

module.exports = CreateQueryDTO;