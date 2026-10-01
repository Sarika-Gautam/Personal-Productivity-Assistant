const express = require('express')
const router = express.Router()

const authMiddleware = require('../middleware/authMiddleware')

const {
  getStudySessions,
  createStudySession,
} = require('../controllers/studyController')


router.get(
  '/',
  authMiddleware,
  getStudySessions
)

router.post(
  '/',
  authMiddleware,
  createStudySession
)


module.exports = router