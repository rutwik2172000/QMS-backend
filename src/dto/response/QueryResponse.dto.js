const QueryResponseDTO = (query) => {
  if (!query) return null;

  return {
    id: query._id || query.id,

    ticketId: query.ticketId,

    title: query.title,

    description: query.description,

    category: query.category,

    priority: query.priority,

    status: query.status,

    createdBy: query.createdBy,

    assignedTo: query.assignedTo,

    attachments: query.attachments,

    createdAt: query.createdAt,

    updatedAt: query.updatedAt,
  };
};

module.exports = QueryResponseDTO;