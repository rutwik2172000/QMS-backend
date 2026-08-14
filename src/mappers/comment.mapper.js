import { CommentResponseDTO } from "../dto/response/index.js";

/* Single Comment Response */
export const toCommentResponse = (comment) => {
  if (!comment) return null;

  return CommentResponseDTO(comment);
};

/* Comment List Response */
export const toCommentListResponse = (comments = []) => {
  return comments.map((comment) =>
    CommentResponseDTO(comment)
  );
};