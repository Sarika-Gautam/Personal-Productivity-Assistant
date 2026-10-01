import { useEffect, useState } from 'react'
import {
  createStudySession,
} from '../api'

function StudyTimer() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [topic, setTopic] = useState('DSA')
  const [startTime, setStartTime] = useState(null)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // =========================
  // TIMER
  // =========================

  useEffect(() => {
    let interval

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1)
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [isRunning])


  // =========================
  // FORMAT TIME
  // =========================

  const formatTime = () => {
    const hours = Math.floor(seconds / 3600)

    const minutes = Math.floor(
      (seconds % 3600) / 60
    )

    const secs = seconds % 60

    return `${String(hours).padStart(2, '0')}:${String(
      minutes
    ).padStart(2, '0')}:${String(secs).padStart(
      2,
      '0'
    )}`
  }


  // =========================
  // START
  // =========================

  const handleStart = () => {
    setError('')
    setMessage('')

    setStartTime(new Date())
    setIsRunning(true)
  }


  // =========================
  // STOP + SAVE
  // =========================

  const handleStop = async () => {
    if (!isRunning || seconds === 0) {
      setIsRunning(false)
      return
    }

    setIsRunning(false)
    setSaving(true)
    setError('')
    setMessage('')

    const endTime = new Date()

    try {
      await createStudySession({
        topic,
        duration: seconds,
        startTime,
        endTime,
      })

      setMessage(
        'Study session saved successfully!'
      )

      setSeconds(0)
      setStartTime(null)

    } catch (error) {
      console.error(
        'Error saving study session:',
        error
      )

      setError(
        error.message ||
        'Failed to save study session.'
      )

    } finally {
      setSaving(false)
    }
  }


  // =========================
  // RESET
  // =========================

  const handleReset = () => {
    if (saving) return

    setIsRunning(false)
    setSeconds(0)
    setStartTime(null)
    setMessage('')
    setError('')
  }


  return (
    <main className="timer-page">

      {/* HEADER */}

      <div className="page-header">

        <div>
          <h1>Study Timer</h1>

          <p>
            Track your focused preparation time.
          </p>
        </div>

      </div>


      {/* SUCCESS */}

      {message && (
        <div className="success-message">
          {message}
        </div>
      )}


      {/* ERROR */}

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}


      {/* TIMER CARD */}

      <div className="timer-card">

        {/* TOPIC */}

        <div className="timer-topic">

          <label>
            Study Topic
          </label>

          <select
            value={topic}
            onChange={(e) =>
              setTopic(e.target.value)
            }
            disabled={isRunning || saving}
          >

            <option value="DSA">
              DSA
            </option>

            <option value="MERN">
              MERN
            </option>

            <option value="CS">
              CS Fundamentals
            </option>

            <option value="Aptitude">
              Aptitude
            </option>

            <option value="AI/ML">
              AI/ML
            </option>

            <option value="Project">
              Project
            </option>

          </select>

        </div>


        {/* TIMER */}

        <div className="timer-display">
          {formatTime()}
        </div>


        {/* STATUS */}

        <p className="timer-status">

          {isRunning
            ? `Studying ${topic}...`
            : 'Ready to study'}

        </p>


        {/* BUTTONS */}

        <div className="timer-actions">

          {!isRunning ? (

            <button
              type="button"
              onClick={handleStart}
              disabled={saving}
            >
              Start
            </button>

          ) : (

            <button
              type="button"
              onClick={handleStop}
              disabled={saving}
            >
              {saving
                ? 'Saving...'
                : 'Stop & Save'}
            </button>

          )}


          <button
            type="button"
            onClick={handleReset}
            disabled={saving}
          >
            Reset
          </button>

        </div>

      </div>

    </main>
  )
}

export default StudyTimer