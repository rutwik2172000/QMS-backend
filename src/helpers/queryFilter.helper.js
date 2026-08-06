const buildQueryFilter = (query = {}) => {
  const filter = {}

  if (query.status) {
    filter.status = query.status
  }

  if (query.priority) {
    filter.priority = query.priority
  }

  if (query.category) {
    filter.category = query.category
  }

  if (query.createdBy) {
    filter.createdBy = query.createdBy
  }

  return filter
}

module.exports = {
  buildQueryFilter
}
