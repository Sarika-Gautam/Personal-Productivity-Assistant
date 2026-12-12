const StudySession = require('../models/StudySession')

const fail = (res, error, message) => {
  console.error(error)
  res.status(500).json({ message })
}

const getStudySessions = async (req, res) => {
  try {
    res.json(await StudySession.find({ user: req.user.id }).sort({ createdAt: -1 }))
  } catch (error) {
    fail(res, error, 'Failed to fetch study sessions')
  }
}

const createStudySession = async (req, res) => {
  try {
    const { topic, duration, startTime, endTime } = req.body
    if (!topic || duration === undefined || !startTime || !endTime) {
      return res.status(400).json({ message: 'All session details are required' })
    }
    const session = await StudySession.create({
      topic, duration, startTime, endTime, user: req.user.id,
    })
    res.status(201).json({ session })
  } catch (error) {
    fail(res, error, 'Failed to save study session')
  }
}

module.exports = { getStudySessions, createStudySession }
