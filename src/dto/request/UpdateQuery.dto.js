const UpdateQueryDTO = (body) => {
  return {
    title: body.title?.trim(),

    description: body.description?.trim(),

    category: body.category,

    priority: body.priority,

    status: body.status,

    assignedTo: body.assignedTo,

    attachments: body.attachments,
  };
};

module.exports = UpdateQueryDTO;