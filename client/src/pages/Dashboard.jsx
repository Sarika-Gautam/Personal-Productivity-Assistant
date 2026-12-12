
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getTasks, getNotes, getStudySessions } from '../api'

// Date in local YYYY-MM-DD format
const dateKey = (date) => {
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

const formatDate = (date) => {
  if (!date) return ''

  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  })
}

// Same date logic as the Tasks page
const taskDay = (task) =>
  task.dueDate?.slice(0, 10) || dateKey(task.createdAt)

function Dashboard() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  // Load dashboard data
  useEffect(() => {
    let active = true

    const loadDashboard = async () => {
      try {
        setError('')

        const [tasks, notes, sessions] = await Promise.all([
          getTasks(),
          getNotes(),
          getStudySessions(),
        ])

        if (active) {
          setData({ tasks, notes, sessions })
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Unable to load dashboard')
        }
      }
    }

    loadDashboard()

    // Refresh when user returns to the dashboard
    const refresh = () => {
      if (document.visibilityState === 'visible') {
        loadDashboard()
      }
    }

    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)

    return () => {
      active = false
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  if (error && !data) {
    return (
      <main className="page">
        <div className="error-message">{error}</div>
      </main>
    )
  }

  if (!data) {
    return (
      <main className="page">
        <div className="dashboard-loading">
          Loading your dashboard...
        </div>
      </main>
    )
  }

  const { tasks, notes, sessions } = data

  // Overall task statistics
  const completedTasks = tasks.filter((task) => task.completed).length
  const pendingTasks = tasks.length - completedTasks

  const completion = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0

  // Today's tasks
  const today = dateKey(new Date())

  const todayTasks = tasks.filter((task) => taskDay(task) === today)
  const todayCompleted = todayTasks.filter((task) => task.completed).length
  const todayPending = todayTasks.length - todayCompleted

  const todayProgress = todayTasks.length
    ? Math.round((todayCompleted / todayTasks.length) * 100)
    : 0

  // Study time
  const totalMinutes = sessions.reduce(
    (total, session) => total + (Number(session.duration) || 0),
    0
  ) / 60

  const studyHours = (totalMinutes / 60).toFixed(1)

  // Last 7 days study activity
  const weeklyActivity = Array.from({ length: 7 }, (_, index) => {
    const date = new Date()
    date.setHours(0, 0, 0, 0)
    date.setDate(date.getDate() - (6 - index))

    const key = dateKey(date)

    const minutes = sessions
      .filter((session) => {
        return session.createdAt && dateKey(session.createdAt) === key
      })
      .reduce(
        (total, session) => total + (Number(session.duration) || 0),
        0
      ) / 60

    return {
      key,
      day: date.toLocaleDateString('en-IN', { weekday: 'short' }),
      minutes: Math.round(minutes),
    }
  })

  const weeklyMinutes = weeklyActivity.reduce(
    (total, day) => total + day.minutes,
    0
  )

  const maxMinutes = Math.max(
    ...weeklyActivity.map((day) => day.minutes),
    60
  )

  // Statistics cards
  const stats = [
    {
      label: 'Total Tasks',
      value: tasks.length,
      icon: '▤',
      color: 'purple',
      detail: `${pendingTasks} pending`,
    },
    {
      label: 'Completed Tasks',
      value: completedTasks,
      icon: '✓',
      color: 'green',
      detail: `${completion}% completion rate`,
    },
    {
      label: 'My Notes',
      value: notes.length,
      icon: '▧',
      color: 'orange',
      detail: 'Saved notes',
    },
    {
      label: 'Study Hours',
      value: studyHours,
      icon: '◷',
      color: 'blue',
      detail: 'Total focused time',
    },
  ]

  // Recent activity
  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)

  const recentNotes = [...notes]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)

  const recentSessions = [...sessions]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)

  return (
    <main className="page dashboard-page">

      {/* Welcome */}
      <section className="dashboard-welcome">
        <div>
          <span className="welcome-label">YOUR PERSONAL WORKSPACE</span>
          <h1>Welcome back!</h1>
          <p>Stay focused, keep learning and make today productive.</p>
        </div>

        <div className="welcome-date">
          <span>Today</span>
          <strong>
            {new Date().toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </strong>
        </div>
      </section>

      {/* Statistics */}
      <section className="dashboard-stats">
        {stats.map((stat) => (
          <article className="dashboard-stat-card" key={stat.label}>
            <div className={`stat-icon ${stat.color}`}>
              {stat.icon}
            </div>

            <p>{stat.label}</p>
            <h2>{stat.value}</h2>
            <span>{stat.detail}</span>
          </article>
        ))}
      </section>

      {/* Main dashboard */}
      <section className="dashboard-main-grid">

        {/* Overall progress */}
        <article className="dashboard-card progress-card">
          <div className="card-heading">
            <div>
              <span className="card-eyebrow">YOUR PERFORMANCE</span>
              <h3>Task Progress</h3>
            </div>
            <span className="progress-icon">↗</span>
          </div>

          <div className="progress-summary">
            <strong>{completion}%</strong>
            <span>Overall completion</span>
          </div>

          <div className="dashboard-progress-track">
            <div
              className="dashboard-progress-fill"
              style={{ width: `${completion}%` }}
            />
          </div>

          <div className="progress-footer">
            <span>{completedTasks} completed</span>
            <span>{pendingTasks} remaining</span>
          </div>

          <Link to="/tasks" className="text-link">
            View all tasks →
          </Link>
        </article>

        {/* Quick access */}
        <article className="dashboard-card quick-card">
          <span className="card-eyebrow">QUICK ACCESS</span>
          <h3>Continue your work</h3>
          <p>Pick up where you left off.</p>

          <div className="quick-links">
            <Link to="/tasks" className="quick-link">
              <span className="quick-link-icon purple">▤</span>
              <span>
                <strong>Manage Tasks</strong>
                <small>Plan your day</small>
              </span>
              <span className="quick-arrow">→</span>
            </Link>

            <Link to="/study" className="quick-link">
              <span className="quick-link-icon blue">◷</span>
              <span>
                <strong>Start Studying</strong>
                <small>Focus on your goals</small>
              </span>
              <span className="quick-arrow">→</span>
            </Link>

            <Link to="/notes" className="quick-link">
              <span className="quick-link-icon orange">▧</span>
              <span>
                <strong>Open Notes</strong>
                <small>Review your learning</small>
              </span>
              <span className="quick-arrow">→</span>
            </Link>
          </div>
        </article>
      </section>

      {/* New productivity section */}
      <section className="dashboard-insights-grid">

        {/* Weekly study chart */}
        <article className="dashboard-card weekly-card">
          <div className="card-heading">
            <div>
              <span className="card-eyebrow">LAST 7 DAYS</span>
              <h3>Weekly Study Activity</h3>
            </div>
            <span className="weekly-icon">◷</span>
          </div>

          <div className="weekly-total">
            <strong>{(weeklyMinutes / 60).toFixed(1)} hrs</strong>
            <span>Total study time this week</span>
          </div>

          <div className="weekly-chart">
            {weeklyActivity.map((day) => (
              <div className="weekly-chart-column" key={day.key}>
                <div className="weekly-bar-area">
                  <div
                    className={`weekly-bar ${day.minutes > 0 ? 'has-activity' : ''}`}
                    style={{
                      height: `${day.minutes > 0
                        ? Math.max((day.minutes / maxMinutes) * 100, 5)
                        : 0}%`
                    }}
                    title={`${day.minutes} minutes`}
                  />
                </div>

                <span className="weekly-day">{day.day}</span>
                <small>{day.minutes}m</small>
              </div>
            ))}
          </div>

          <Link to="/study" className="text-link">
            View study timer →
          </Link>
        </article>

        {/* Today's productivity */}
        <article className="dashboard-card today-card">
          <div className="card-heading">
            <div>
              <span className="card-eyebrow">DAILY OVERVIEW</span>
              <h3>Today's Tasks</h3>
            </div>
            <span className="today-icon">✓</span>
          </div>

          <div className="today-progress">
            <div className="today-progress-number">
              <strong>{todayCompleted}/{todayTasks.length}</strong>
              <span>Tasks completed</span>
            </div>

            <strong className="today-percent">{todayProgress}%</strong>
          </div>

          <div className="dashboard-progress-track">
            <div
              className="dashboard-progress-fill"
              style={{ width: `${todayProgress}%` }}
            />
          </div>

          <div className="today-task-stats">
            <div>
              <span className="today-dot completed-dot" />
              <strong>{todayCompleted}</strong>
              <small>Completed</small>
            </div>

            <div>
              <span className="today-dot pending-dot" />
              <strong>{todayPending}</strong>
              <small>Pending</small>
            </div>
          </div>

          {todayTasks.length === 0 && (
            <p className="today-empty">
              No tasks scheduled for today. Enjoy your free time or plan ahead!
            </p>
          )}

          <Link to="/tasks" className="text-link">
            Manage today's tasks →
          </Link>
        </article>

      </section>

      {/* Recent activity */}
      <section className="dashboard-recent-grid">

        <article className="dashboard-card recent-card">
          <div className="card-heading">
            <h3>Recent Tasks</h3>
            <Link to="/tasks" className="text-link">View all →</Link>
          </div>

          {recentTasks.length === 0 ? (
            <p className="empty-state">No tasks added yet.</p>
          ) : (
            recentTasks.map((task) => (
              <div className="recent-item" key={task._id}>
                <span className={`recent-status ${task.completed ? 'done' : ''}`}>
                  {task.completed ? '✓' : ''}
                </span>

                <div className="recent-item-content">
                  <strong className={task.completed ? 'completed-text' : ''}>
                    {task.title}
                  </strong>
                  <small>
                    {task.dueDate
                      ? `Due ${formatDate(task.dueDate)}`
                      : 'No due date'}
                  </small>
                </div>

                <span className={`priority priority-${task.priority || 'Medium'}`}>
                  {task.priority || 'Medium'}
                </span>
              </div>
            ))
          )}
        </article>

        <article className="dashboard-card recent-card">
          <div className="card-heading">
            <h3>Recent Notes</h3>
            <Link to="/notes" className="text-link">View all →</Link>
          </div>

          {recentNotes.length === 0 ? (
            <p className="empty-state">No notes created yet.</p>
          ) : (
            recentNotes.map((note) => (
              <div className="recent-item note-item" key={note._id}>
                <span className="recent-note-icon">▧</span>
                <div className="recent-item-content">
                  <strong>{note.title}</strong>
                  <small>{formatDate(note.createdAt)}</small>
                </div>
              </div>
            ))
          )}
        </article>

        <article className="dashboard-card recent-card">
          <div className="card-heading">
            <h3>Recent Study Sessions</h3>
            <Link to="/study" className="text-link">View all →</Link>
          </div>

          {recentSessions.length === 0 ? (
            <p className="empty-state">No study sessions yet.</p>
          ) : (
            recentSessions.map((session) => (
              <div className="recent-item note-item" key={session._id}>
                <span className="recent-study-icon">◷</span>
                <div className="recent-item-content">
                  <strong>{session.topic}</strong>
                  <small>{formatDate(session.createdAt)}</small>
                </div>
                <span className="session-duration">
                  {Math.round(session.duration / 60)} min
                </span>
              </div>
            ))
          )}
        </article>

      </section>
    </main>
  )
}

export default Dashboard
