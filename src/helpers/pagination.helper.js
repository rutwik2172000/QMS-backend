const getPagination = (page = 1, limit = 10) => {
  page = Math.max(Number(page), 1)

  limit = Math.max(Number(limit), 1)

  return {
    page,
    limit,
    skip: (page - 1) * limit
  }
}

module.exports = {
  getPagination
}
