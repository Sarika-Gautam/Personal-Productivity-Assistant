const StudySession = require('../models/StudySession')


// =========================
// GET STUDY SESSIONS
// =========================

const getStudySessions = async (req, res) => {
  try {
    const sessions = await StudySession.find({
      user: req.user.id,
    }).sort({ createdAt: -1 })

    res.status(200).json(sessions)

  } catch (error) {
    console.error(
      'Error fetching study sessions:',
      error
    )

    res.status(500).json({
      message: 'Failed to fetch study sessions',
    })
  }
}


// =========================
// CREATE STUDY SESSION
// =========================

const createStudySession = async (req, res) => {
  try {
    const {
      topic,
      duration,
      startTime,
      endTime,
    } = req.body

    if (
      !topic ||
      duration === undefined ||
      !startTime ||
      !endTime
    ) {
      return res.status(400).json({
        message:
          'Topic, duration, start time and end time are required',
      })
    }

    const session = await StudySession.create({
      topic: topic.trim(),
      duration: Number(duration),
      startTime,
      endTime,
      user: req.user.id,
    })

    res.status(201).json({
      message: 'Study session saved successfully',
      session,
    })

  } catch (error) {
    console.error(
      'Error creating study session:',
      error
    )

    res.status(500).json({
      message: 'Failed to save study session',
    })
  }
}


module.exports = {
  getStudySessions,
  createStudySession,
}