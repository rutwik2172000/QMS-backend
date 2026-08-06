const CommentResponseDTO = (comment) => {
  if (!comment) return null;

  return {
    id: comment._id || comment.id,

    query: comment.query,

    comment: comment.comment,

    createdBy: comment.createdBy,

    isEdited: comment.isEdited,

    createdAt: comment.createdAt,

    updatedAt: comment.updatedAt,
  };
};

module.exports = CommentResponseDTO;