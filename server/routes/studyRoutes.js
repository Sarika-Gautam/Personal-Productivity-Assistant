const router = require('express').Router()
const auth = require('../middleware/authMiddleware')
const c = require('../controllers/studyController')

router.use(auth)
router.get('/', c.getStudySessions)
router.post('/', c.createStudySession)

module.exports = router
