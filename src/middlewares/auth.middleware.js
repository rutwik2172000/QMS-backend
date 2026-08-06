const jwt = require('jsonwebtoken')

const { env } = require('../config')

const { HTTP_STATUS, MESSAGE } = require('../constants')

const { ApiError } = require('../utils')

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, MESSAGE.UNAUTHORIZED)
    }

    const token = authHeader.startsWith('Bearer ')
      ? authHeader.split(' ')[1]
      : null

    if (!token) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, MESSAGE.UNAUTHORIZED)
    }

    const decoded = jwt.verify(token, env.jwt.secret)

    req.user = {
      id: decoded.userId || decoded.id,
      role: decoded.role
    }

    next()
  } catch (error) {
    console.error(error)
    next(error)
  }
}

module.exports = authMiddleware
