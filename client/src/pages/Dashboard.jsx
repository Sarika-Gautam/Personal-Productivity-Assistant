import { useEffect, useState } from 'react'
import {
  getTasks,
  getNotes,
  getStudySessions,
} from '../api'

function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [notes, setNotes] = useState([])
  const [studySessions, setStudySessions] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true)
        setError('')

        const [taskData, noteData, studyData] =
          await Promise.all([
            getTasks(),
            getNotes(),
            getStudySessions(),
          ])

        setTasks(taskData || [])
        setNotes(noteData || [])
        setStudySessions(studyData || [])
      } catch (err) {
        console.error(err)
        setError(
          err.message || 'Unable to load dashboard.'
        )
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [])

  const totalTasks = tasks.length

  const completedTasks = tasks.filter(
    task => task.completed
  ).length

  const pendingTasks =
    totalTasks - completedTasks

  const completionPercentage =
    totalTasks === 0
      ? 0
      : Math.round(
          (completedTasks / totalTasks) * 100
        )

  const totalStudySeconds =
    studySessions.reduce(
      (total, session) =>
        total + Number(session.duration || 0),
      0
    )

  const totalStudyHours = (
    totalStudySeconds / 3600
  ).toFixed(1)

  if (loading) {
    return (
      <main className="saas-dashboard">
        <div className="dashboard-loader">
          <div className="loader-circle"></div>
          <p>Loading your workspace...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="saas-dashboard">

      {/* ================= HEADER ================= */}

      <section className="dashboard-hero">

        <div>
          <span className="dashboard-eyebrow">
            PERSONAL WORKSPACE
          </span>

          <h1>
            Good to see you 👋
          </h1>

          <p>
            Stay consistent and keep moving
            towards your placement goals.
          </p>
        </div>

        <div className="dashboard-date">
          <span>Today</span>
          <strong>
            {new Date().toLocaleDateString(
              'en-IN',
              {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              }
            )}
          </strong>
        </div>

      </section>


      {/* ================= ERROR ================= */}

      {error && (
        <div className="dashboard-error">
          {error}
        </div>
      )}


      {/* ================= STATS ================= */}

      <section className="saas-stats">

        <div className="saas-stat-card">

          <div className="stat-top">
            <span>Total Tasks</span>

            <div className="stat-icon">
              ✓
            </div>
          </div>

          <strong>{totalTasks}</strong>

          <p>
            Tasks in your workspace
          </p>

        </div>


        <div className="saas-stat-card">

          <div className="stat-top">
            <span>Completed</span>

            <div className="stat-icon">
              ✓
            </div>
          </div>

          <strong>{completedTasks}</strong>

          <p>
            Tasks completed
          </p>

        </div>


        <div className="saas-stat-card">

          <div className="stat-top">
            <span>Pending</span>

            <div className="stat-icon">
              ○
            </div>
          </div>

          <strong>{pendingTasks}</strong>

          <p>
            Tasks remaining
          </p>

        </div>


        <div className="saas-stat-card">

          <div className="stat-top">
            <span>Study Time</span>

            <div className="stat-icon">
              ◷
            </div>
          </div>

          <strong>{totalStudyHours}h</strong>

          <p>
            Total tracked time
          </p>

        </div>

      </section>


      {/* ================= MAIN GRID ================= */}

      <section className="dashboard-main-grid">


        {/* ===== PROGRESS ===== */}

        <div className="saas-card progress-card">

          <div className="card-heading">

            <div>
              <span className="card-label">
                OVERVIEW
              </span>

              <h2>
                Preparation progress
              </h2>

              <p>
                Your current task completion rate.
              </p>
            </div>

            <div className="progress-number">
              {completionPercentage}%
            </div>

          </div>


          <div className="large-progress">

            <div
              className="large-progress-fill"
              style={{
                width: `${completionPercentage}%`,
              }}
            />

          </div>


          <div className="progress-footer">
            <span>
              {completedTasks} of {totalTasks} tasks
              completed
            </span>

            <span>
              {pendingTasks} remaining
            </span>
          </div>

        </div>


        {/* ===== QUICK ACTIONS ===== */}

        <div className="saas-card quick-actions-card">

          <div className="card-heading">

            <div>
              <span className="card-label">
                SHORTCUTS
              </span>

              <h2>
                Quick actions
              </h2>
            </div>

          </div>


          <div className="quick-actions">

            <a href="/tasks">
              <span className="action-symbol">
                +
              </span>

              <div>
                <strong>
                  Manage tasks
                </strong>

                <small>
                  Add or update tasks
                </small>
              </div>

              <span className="action-arrow">
                →
              </span>
            </a>


            <a href="/notes">
              <span className="action-symbol">
                +
              </span>

              <div>
                <strong>
                  Create note
                </strong>

                <small>
                  Save important knowledge
                </small>
              </div>

              <span className="action-arrow">
                →
              </span>
            </a>


            <a href="/study">
              <span className="action-symbol">
                ▶
              </span>

              <div>
                <strong>
                  Start studying
                </strong>

                <small>
                  Track your study session
                </small>
              </div>

              <span className="action-arrow">
                →
              </span>
            </a>

          </div>

        </div>

      </section>


      {/* ================= ACTIVITY GRID ================= */}

      <section className="dashboard-bottom-grid">


        {/* ===== TASKS ===== */}

        <div className="saas-card">

          <div className="card-heading">

            <div>
              <span className="card-label">
                ACTIVITY
              </span>

              <h2>
                Recent tasks
              </h2>
            </div>

            <a
              href="/tasks"
              className="view-link"
            >
              View all →
            </a>

          </div>


          {tasks.length === 0 ? (

            <div className="saas-empty">
              <strong>
                No tasks yet
              </strong>

              <span>
                Start by creating your first
                preparation task.
              </span>
            </div>

          ) : (

            <div className="saas-list">

              {tasks
                .slice(-5)
                .reverse()
                .map(task => (

                  <div
                    className="saas-list-item"
                    key={task._id}
                  >

                    <div className="list-left">

                      <span
                        className={
                          task.completed
                            ? 'task-check completed'
                            : 'task-check'
                        }
                      >
                        {task.completed
                          ? '✓'
                          : ''}
                      </span>

                      <strong>
                        {task.title}
                      </strong>

                    </div>


                    <span
                      className={
                        task.completed
                          ? 'pill completed-pill'
                          : 'pill pending-pill'
                      }
                    >
                      {task.completed
                        ? 'Completed'
                        : 'Pending'}
                    </span>

                  </div>

                ))}

            </div>

          )}

        </div>


        {/* ===== NOTES ===== */}

        <div className="saas-card">

          <div className="card-heading">

            <div>
              <span className="card-label">
                KNOWLEDGE
              </span>

              <h2>
                Recent notes
              </h2>
            </div>

            <a
              href="/notes"
              className="view-link"
            >
              View all →
            </a>

          </div>


          {notes.length === 0 ? (

            <div className="saas-empty">

              <strong>
                No notes yet
              </strong>

              <span>
                Save your important study
                knowledge here.
              </span>

            </div>

          ) : (

            <div className="saas-list">

              {notes
                .slice(-5)
                .reverse()
                .map(note => (

                  <div
                    className="saas-list-item"
                    key={note._id}
                  >

                    <div className="list-left">

                      <span className="note-symbol">
                        N
                      </span>

                      <strong>
                        {note.title}
                      </strong>

                    </div>

                    <span className="note-arrow">
                      →
                    </span>

                  </div>

                ))}

            </div>

          )}

        </div>

      </section>


      {/* ================= STUDY SUMMARY ================= */}

      <section className="saas-card study-summary">

        <div className="card-heading">

          <div>

            <span className="card-label">
              STUDY ACTIVITY
            </span>

            <h2>
              Recent study sessions
            </h2>

            <p>
              Keep an eye on your learning consistency.
            </p>

          </div>

          <a
            href="/study"
            className="view-link"
          >
            Open timer →
          </a>

        </div>


        {studySessions.length === 0 ? (

          <div className="saas-empty">

            <strong>
              No study sessions yet
            </strong>

            <span>
              Start the timer to begin tracking
              your preparation.
            </span>

          </div>

        ) : (

          <div className="study-session-list">

            {studySessions
              .slice(-5)
              .reverse()
              .map((session, index) => {

                const minutes = Math.floor(
                  Number(
                    session.duration || 0
                  ) / 60
                )

                return (

                  <div
                    className="study-session"
                    key={
                      session._id || index
                    }
                  >

                    <div className="session-icon">
                      ◷
                    </div>

                    <div className="session-info">

                      <strong>
                        {session.topic ||
                          'Study Session'}
                      </strong>

                      <span>
                        Study session
                      </span>

                    </div>

                    <strong className="session-duration">
                      {minutes} min
                    </strong>

                  </div>

                )
              })}

          </div>

        )}

      </section>

    </main>
  )
}

export default Dashboard