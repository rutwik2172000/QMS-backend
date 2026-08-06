const { QueryResponseDTO } = require("../dto/response");

/* Single Query Response */
const toQueryResponse = (query) => {
  if (!query) return null;

  return QueryResponseDTO(query);
};

/* Multiple Query Response */
const toQueryListResponse = (queries = []) => {
  return queries.map((query) => QueryResponseDTO(query));
};

module.exports = {
  toQueryResponse,
  toQueryListResponse,
};