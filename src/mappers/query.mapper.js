import { QueryResponseDTO } from "../dto/response/index.js";

/* Single Query Response */
export const toQueryResponse = (query) => {
  if (!query) return null;

  return QueryResponseDTO(query);
};

/* Multiple Query Response */
export const toQueryListResponse = (queries = []) => {
  return queries.map((query) => QueryResponseDTO(query));
};