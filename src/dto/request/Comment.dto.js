export const CommentDTO = (body = {}) => {
  return {
    comment: body.comment?.trim(),
  };
};