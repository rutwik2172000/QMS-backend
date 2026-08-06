const CommentDTO = (body) => {
  return {
    comment: body.comment?.trim(),
  };
};

module.exports = CommentDTO;