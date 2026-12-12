
import { useEffect, useState } from 'react'
import { getStudySessions } from '../api'

const dateKey = (date) => {
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const formatHours = (seconds) => {
  const hours = seconds / 3600
  return hours >= 1
    ? `${hours.toFixed(1)}h`
    : `${Math.round(seconds / 60)}m`
}

const formatDuration = (seconds) => {
  const total = Math.max(0, Math.floor(seconds || 0))
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)

  return hours ? `${hours}h ${minutes}m` : `${minutes}m`
}

function Analytics() {
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [period, setPeriod] = useState('7')

  useEffect(() => {
    const loadSessions = async () => {
      try {
        const data = await getStudySessions()
        setSessions(Array.isArray(data) ? data : [])
      } catch (err) {
        setError(err.message || 'Failed to load analytics')
      } finally {
        setLoading(false)
      }
    }

    loadSessions()
  }, [])

  const today = dateKey(new Date())

  // Filter sessions according to selected period
  const filteredSessions = sessions.filter((session) => {
    if (period === 'all') return true

    const sessionDate = new Date(session.startTime)
    const startDate = new Date()
    startDate.setHours(0, 0, 0, 0)
    startDate.setDate(startDate.getDate() - (Number(period) - 1))

    return sessionDate >= startDate
  })

  const todaySessions = sessions.filter(
    (session) => dateKey(session.startTime) === today
  )

  const totalSeconds = filteredSessions.reduce(
    (total, session) => total + Number(session.duration || 0),
    0
  )

  const todaySeconds = todaySessions.reduce(
    (total, session) => total + Number(session.duration || 0),
    0
  )

  const averageSeconds = filteredSessions.length
    ? totalSeconds / filteredSessions.length
    : 0

  // Study streaks use complete history, not selected period
  const studyDays = [
    ...new Set(sessions.map((session) => dateKey(session.startTime))),
  ].sort()

  const daySet = new Set(studyDays)

  let bestStreak = 0
  let streak = 0
  let previousDate = null

  studyDays.forEach((day) => {
    const currentDate = new Date(`${day}T00:00:00`)

    if (
      previousDate &&
      (currentDate - previousDate) / 86400000 === 1
    ) {
      streak++
    } else {
      streak = 1
    }

    bestStreak = Math.max(bestStreak, streak)
    previousDate = currentDate
  })

  let currentStreak = 0
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)

  const todayOrYesterday = daySet.has(today)
    ? today
    : dateKey(yesterday)

  if (daySet.has(todayOrYesterday)) {
    const checkDate = new Date(`${todayOrYesterday}T00:00:00`)

    while (daySet.has(dateKey(checkDate))) {
      currentStreak++
      checkDate.setDate(checkDate.getDate() - 1)
    }
  }

  // Topic-wise breakdown for selected period
  const topicMap = filteredSessions.reduce((map, session) => {
    const topic = session.topic || 'Other'
    map[topic] = (map[topic] || 0) + Number(session.duration || 0)
    return map
  }, {})

  const topics = Object.entries(topicMap)
    .map(([name, seconds]) => ({ name, seconds }))
    .sort((a, b) => b.seconds - a.seconds)

  // Chart: daily for 7/30 days, monthly for all time
  const chartData = []

  if (period === 'all') {
    for (let i = 5; i >= 0; i--) {
      const date = new Date()
      date.setDate(1)
      date.setHours(0, 0, 0, 0)
      date.setMonth(date.getMonth() - i)

      const key = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, '0')}`

      const seconds = filteredSessions
        .filter((session) => {
          const d = new Date(session.startTime)
          return `${d.getFullYear()}-${String(
            d.getMonth() + 1
          ).padStart(2, '0')}` === key
        })
        .reduce((total, session) => total + Number(session.duration || 0), 0)

      chartData.push({
        key,
        label: date.toLocaleDateString('en-IN', { month: 'short' }),
        seconds,
      })
    }
  } else {
    const days = Number(period)

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date()
      date.setHours(0, 0, 0, 0)
      date.setDate(date.getDate() - i)

      const key = dateKey(date)

      const seconds = filteredSessions
        .filter((session) => dateKey(session.startTime) === key)
        .reduce((total, session) => total + Number(session.duration || 0), 0)

      chartData.push({
        key,
        label: date.toLocaleDateString('en-IN', {
          weekday: days === 7 ? 'short' : undefined,
          day: days === 30 ? 'numeric' : undefined,
        }),
        seconds,
      })
    }
  }

  const maxChartSeconds = Math.max(
    ...chartData.map((day) => day.seconds),
    3600
  )

  if (loading) {
    return <main className="page"><p>Loading analytics...</p></main>
  }

  if (error) {
    return <main className="page"><p className="error-text">{error}</p></main>
  }

  return (
    <main className="page analytics-page">

      <header className="analytics-header">
        <div>
          <span className="eyebrow">YOUR PERFORMANCE</span>
          <h1>Study Analytics</h1>
          <p>Understand your focus habits and track your progress.</p>
        </div>

        <select
          className="analytics-period"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="all">All time</option>
        </select>
      </header>

      <section className="analytics-stats">
        <article className="analytics-stat">
          <span>Total study time</span>
          <strong>{formatHours(totalSeconds)}</strong>
          <small>Selected period</small>
        </article>

        <article className="analytics-stat">
          <span>Today's focus</span>
          <strong>{formatHours(todaySeconds)}</strong>
          <small>{todaySessions.length} sessions today</small>
        </article>

        <article className="analytics-stat">
          <span>Total sessions</span>
          <strong>{filteredSessions.length}</strong>
          <small>Selected period</small>
        </article>

        <article className="analytics-stat">
          <span>Average session</span>
          <strong>{formatHours(averageSeconds)}</strong>
          <small>Selected period</small>
        </article>

        <article className="analytics-stat">
          <span>Current study streak</span>
          <strong>{currentStreak} days 🔥</strong>
          <small>Consecutive active days</small>
        </article>

        <article className="analytics-stat">
          <span>Best study streak</span>
          <strong>{bestStreak} days 🏆</strong>
          <small>All-time personal record</small>
        </article>
      </section>

      <section className="analytics-grid">

        <article className="analytics-card">
          <div className="analytics-card-heading">
            <div>
              <h2>Study activity</h2>
              <p>
                {period === 'all'
                  ? 'Monthly study time over the last 6 months'
                  : `Daily study time over the last ${period} days`}
              </p>
            </div>
          </div>

          <div className={`analytics-chart ${period === '30' ? 'monthly-chart' : ''}`}>
            {chartData.map((day) => (
              <div className="analytics-bar-column" key={day.key}>
                <strong>
                  {day.seconds ? formatHours(day.seconds) : '—'}
                </strong>

                <div className="analytics-bar-track">
                  <div
                    className="analytics-bar"
                    style={{
                      height: `${
                        day.seconds
                          ? Math.max(5, (day.seconds / maxChartSeconds) * 100)
                          : 0
                      }%`,
                    }}
                  />
                </div>

                <span>{day.label}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="analytics-card">
          <h2>Topic breakdown</h2>
          <p>Where your study time goes</p>

          {topics.length ? (
            <div className="topic-list">
              {topics.map((topic) => (
                <div className="topic-item" key={topic.name}>
                  <div className="topic-info">
                    <strong>{topic.name}</strong>
                    <span>{formatDuration(topic.seconds)}</span>
                  </div>

                  <div className="topic-track">
                    <div
                      className="topic-fill"
                      style={{
                        width: `${(topic.seconds / totalSeconds) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="analytics-empty">No topic data available yet.</p>
          )}
        </article>

      </section>

      <section className="analytics-card analytics-history">
        <div className="analytics-card-heading">
          <div>
            <h2>Study session history</h2>
            <p>Sessions from your selected period</p>
          </div>

          <span className="session-count">
            {filteredSessions.length} sessions
          </span>
        </div>

        {filteredSessions.length ? (
          <div className="session-list">
            {filteredSessions.map((session) => (
              <div className="session-row" key={session._id}>
                <div className="session-topic-icon">✦</div>

                <div className="session-details">
                  <strong>{session.topic}</strong>
                  <span>
                    {new Date(session.startTime).toLocaleDateString(
                      'en-IN',
                      {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      }
                    )}
                  </span>
                </div>

                <strong className="session-duration">
                  {formatDuration(session.duration)}
                </strong>
              </div>
            ))}
          </div>
        ) : (
          <div className="analytics-empty">
            <h3>No study sessions in this period</h3>
            <p>Start a study session using your Study Timer.</p>
          </div>
        )}
      </section>

    </main>
  )
}

export default Analytics
