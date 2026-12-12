
import { useEffect, useState } from 'react'
import { createStudySession } from '../api'

const topics = [
  'DSA',
  'MERN',
  'CS Fundamentals',
  'Aptitude',
  'AI/ML',
  'Project',
]

function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remaining = seconds % 60

  return [hours, minutes, remaining]
    .map((value) => String(value).padStart(2, '0'))
    .join(':')
}

function StudyTimer() {
  const [start, setStart] = useState(
    () => Number(localStorage.getItem('timerStart')) || null
  )

  const [topic, setTopic] = useState(
    () => localStorage.getItem('timerTopic') || 'DSA'
  )

  const [now, setNow] = useState(Date.now())
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!start) return

    const id = setInterval(() => {
      setNow(Date.now())
    }, 1000)

    return () => clearInterval(id)
  }, [start])

  const seconds = start
    ? Math.max(0, Math.floor((now - start) / 1000))
    : 0

  const time = formatTime(seconds)

  const begin = () => {
    const startTime = Date.now()

    localStorage.setItem('timerStart', startTime)
    localStorage.setItem('timerTopic', topic)

    setNow(startTime)
    setStart(startTime)
    setMessage('')
  }

  const stop = async () => {
    if (!start || saving) return

    try {
      setSaving(true)
      setMessage('')

      await createStudySession({
        topic,
        duration: seconds,
        startTime: new Date(start),
        endTime: new Date(),
      })

      localStorage.removeItem('timerStart')
      setStart(null)
      setMessage('Your study session has been saved successfully!')
    } catch (err) {
      setMessage(err.message || 'Unable to save study session')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="page focus-page">

      {/* Header */}

      <section className="focus-header">
        <div>
          <span className="welcome-label">YOUR PRODUCTIVITY SPACE</span>
          <h1>Focus Room</h1>
          <p>Make every study session count. Stay focused and keep improving.</p>
        </div>

        <div className={`focus-status ${start ? 'status-active' : ''}`}>
          <span className="status-dot" />
          {start ? 'Session in progress' : 'Ready to focus'}
        </div>
      </section>

      <section className="focus-layout">

        {/* Main Timer */}

        <div className="dashboard-card focus-main-card">

          <div className="focus-card-heading">
            <span className="card-eyebrow">DEEP WORK SESSION</span>
            <span className="focus-live-label">
              {start ? '● LIVE' : '● READY'}
            </span>
          </div>

          <div className="focus-timer-area">
            <div className={`focus-timer-ring ${start ? 'timer-running' : ''}`}>
              <div className="focus-timer-inner">
                <span className="focus-time-label">
                  {start ? 'TIME ELAPSED' : 'READY WHEN YOU ARE'}
                </span>

                <strong>{time}</strong>

                <span className="focus-time-caption">
                  {start ? 'Keep going!' : 'Your next session starts here'}
                </span>
              </div>
            </div>
          </div>

          <div className="focus-topic-section">
            <label htmlFor="study-topic">What are you studying today?</label>

            <select
              id="study-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              disabled={!!start || saving}
            >
              {topics.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <button
            className="focus-action-btn"
            onClick={start ? stop : begin}
            disabled={saving}
          >
            {saving
              ? 'Saving session...'
              : start
                ? '■  Stop & Save Session'
                : '▶  Start Focusing'}
          </button>

          {message && (
            <div className={`focus-message ${
              message.includes('successfully') ? 'message-success' : 'message-error'
            }`}>
              {message}
            </div>
          )}

          <p className="focus-save-hint">
            Your timer automatically continues if you refresh or change pages.
          </p>

        </div>

        {/* Side Panel */}

        <aside className="focus-side-column">

          <div className="dashboard-card focus-topic-card">
            <span className="card-eyebrow">CURRENT SUBJECT</span>

            <div className="focus-subject-icon">✦</div>

            <h3>{topic}</h3>

            <p>
              {start
                ? 'You are currently working on this subject.'
                : 'Choose your subject and start a focused session.'}
            </p>

            <span className="focus-subject-tag">
              {start ? 'In progress' : 'Not started'}
            </span>
          </div>

          <div className="dashboard-card focus-tips-card">
            <span className="card-eyebrow">FOCUS TIPS</span>

            <h3>Make this session count</h3>

            <div className="focus-tip">
              <span>01</span>
              <p>Keep your phone away while studying.</p>
            </div>

            <div className="focus-tip">
              <span>02</span>
              <p>Focus on one subject at a time.</p>
            </div>

            <div className="focus-tip">
              <span>03</span>
              <p>Take short breaks between sessions.</p>
            </div>
          </div>

          <div className="focus-reminder">
            <span>💡</span>
            <p>Consistency beats motivation. Show up every day!</p>
          </div>

        </aside>
      </section>
    </main>
  )
}

export default StudyTimer
