const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {
  const [type, token] = (req.headers.authorization || '').split(' ')

  if (type !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Authentication required' })
  }

  try {
    const { userId } = jwt.verify(token, process.env.JWT_SECRET)
    // "id" is used by tasks/notes/study, "userId" by the profile routes
    req.user = { id: userId, userId }
    next()
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' })
  }
}

module.exports = authMiddleware
