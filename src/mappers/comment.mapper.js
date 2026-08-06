const { CommentResponseDTO } = require("../dto/response");

/* Single Comment Response */
const toCommentResponse = (comment) => {
  if (!comment) return null;

  return CommentResponseDTO(comment);
};

/* Comment List Response */
const toCommentListResponse = (comments = []) => {
  return comments.map((comment) =>
    CommentResponseDTO(comment)
  );
};

module.exports = {
  toCommentResponse,
  toCommentListResponse,
};