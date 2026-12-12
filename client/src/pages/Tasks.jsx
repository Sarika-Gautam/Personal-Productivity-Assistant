
import { useEffect, useState } from 'react'
import { getTasks, createTask, updateTask, deleteTask } from '../api'

const key = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

const dayOf = (task) =>
  task.dueDate?.slice(0, 10) || key(new Date(task.createdAt))

const routines = [
  'Solve 2 DSA problems',
  'Revise class notes',
  'Aptitude practice',
  'Work on project',
]

const getStreak = (tasks) => {
  const allDone = (day) => {
    const list = tasks.filter((task) => dayOf(task) === day)

    return list.length > 0 && list.every((task) => task.completed)
  }

  const date = new Date()
  date.setHours(0, 0, 0, 0)

  if (!allDone(key(date))) {
    date.setDate(date.getDate() - 1)
  }

  let streak = 0

  while (allDone(key(date))) {
    streak++
    date.setDate(date.getDate() - 1)
  }

  return streak
}

function Tasks() {
  const today = key(new Date())

  const [tasks, setTasks] = useState([])
  const [selected, setSelected] = useState(today)
  const [month, setMonth] = useState(
    new Date(new Date().getFullYear(), new Date().getMonth(), 1)
  )

  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const load = async () => {
    try {
      const data = await getTasks()
      setTasks(data)
      setError('')
    } catch (err) {
      setError(err.message || 'Unable to load tasks')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const run = async (action) => {
    try {
      setSaving(true)
      setError('')

      await action()
      await load()
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setSaving(false)
    }
  }

  const add = async (text) => {
    if (!text.trim() || saving) return

    await run(() =>
      createTask({
        title: text.trim(),
        priority,
        dueDate: selected,
      })
    )
  }

  const submit = async (e) => {
    e.preventDefault()

    if (!title.trim()) return

    const taskTitle = title
    setTitle('')

    await add(taskTitle)
  }

  const dayTasks = tasks.filter((task) => dayOf(task) === selected)

  const completed = dayTasks.filter((task) => task.completed).length
  const pending = dayTasks.length - completed

  const percent = dayTasks.length
    ? Math.round((completed / dayTasks.length) * 100)
    : 0

  const missed = tasks.filter(
    (task) => !task.completed && dayOf(task) < today
  )

  const year = month.getFullYear()
  const monthIndex = month.getMonth()

  const cells = [
    ...Array(new Date(year, monthIndex, 1).getDay()).fill(null),
    ...Array.from(
      { length: new Date(year, monthIndex + 1, 0).getDate() },
      (_, i) => key(new Date(year, monthIndex, i + 1))
    ),
  ]

  const selectedDate = new Date(`${selected}T00:00:00`)

  const dateHeading =
    selected === today
      ? 'Today'
      : selectedDate.toLocaleDateString('en-IN', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
        })

  if (loading) {
    return (
      <main className="page">
        <p className="dashboard-loading">Loading your planner...</p>
      </main>
    )
  }

  return (
    <main className="page tasks-page">

      <section className="tasks-heading">
        <div>
          <span className="welcome-label">YOUR DAILY WORKSPACE</span>
          <h1>My Tasks</h1>
          <p>Organize your work, track progress and stay consistent.</p>
        </div>

        <div className="tasks-streak">
          <span>🔥</span>
          <div>
            <strong>{getStreak(tasks)} days</strong>
            <small>Current streak</small>
          </div>
        </div>
      </section>

      {error && (
        <div className="error-message">{error}</div>
      )}

      <section className="tasks-overview">
        <article className="task-overview-card">
          <span>Total tasks today</span>
          <strong>{dayTasks.length}</strong>
        </article>

        <article className="task-overview-card">
          <span>Completed</span>
          <strong className="overview-green">{completed}</strong>
        </article>

        <article className="task-overview-card">
          <span>Remaining</span>
          <strong className="overview-orange">{pending}</strong>
        </article>

        <article className="task-overview-card">
          <span>Progress</span>
          <strong>{percent}%</strong>
        </article>
      </section>

      <section className="tasks-layout">

        {/* Calendar */}

        <div className="dashboard-card calendar-card">

          <div className="card-heading">
            <h3>Study Calendar</h3>

            <div className="calendar-navigation">
              <button
                onClick={() => setMonth(new Date(year, monthIndex - 1, 1))}
                aria-label="Previous month"
              >
                ‹
              </button>

              <button
                onClick={() => setMonth(new Date(year, monthIndex + 1, 1))}
                aria-label="Next month"
              >
                ›
              </button>
            </div>
          </div>

          <h3 className="calendar-month">
            {month.toLocaleDateString('en-IN', {
              month: 'long',
              year: 'numeric',
            })}
          </h3>

          <div className="calendar calendar-premium">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <span key={day}>{day}</span>
            ))}

            {cells.map((day, index) => {
              if (!day) {
                return <span key={`empty-${index}`} />
              }

              const list = tasks.filter((task) => dayOf(task) === day)
              const done = list.filter((task) => task.completed).length

              let status = ''

              if (list.length > 0) {
                status = done === list.length ? 'full' : 'part'
              }

              return (
                <button
                  key={day}
                  onClick={() => setSelected(day)}
                  className={`day ${status} ${
                    day === selected ? 'selected' : ''
                  } ${day === today ? 'today' : ''}`}
                >
                  {Number(day.slice(8))}
                  <small>{list.length ? `${done}/${list.length}` : ''}</small>
                </button>
              )
            })}
          </div>

          <div className="calendar-legend">
            <span><i className="legend-green" /> Completed</span>
            <span><i className="legend-orange" /> Pending</span>
          </div>

          <div className="calendar-tip">
            Select any date to manage your daily tasks.
          </div>

        </div>

        {/* Daily tasks */}

        <div className="dashboard-card daily-task-card">

          <div className="card-heading">
            <div>
              <span className="card-eyebrow">YOUR SCHEDULE</span>
              <h3>{dateHeading}</h3>
            </div>

            <span className="daily-count">
              {completed}/{dayTasks.length}
            </span>
          </div>

          <div className="daily-progress">
            <div className="progress-footer">
              <span>Daily progress</span>
              <strong>{percent}%</strong>
            </div>

            <div className="dashboard-progress-track">
              <div
                className="dashboard-progress-fill"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          <form className="task-add-form" onSubmit={submit}>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What do you want to accomplish?"
              aria-label="Task title"
              maxLength={150}
            />

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              aria-label="Task priority"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            <button className="btn btn-primary" disabled={saving}>
              {saving ? 'Adding...' : '+ Add Task'}
            </button>
          </form>

          <div className="routine-section">
            <span className="routine-label">QUICK ADD</span>

            <div className="routine-list">
              {routines.map((routine) => (
                <button
                  key={routine}
                  className="routine-chip"
                  disabled={saving}
                  onClick={() => add(routine)}
                >
                  + {routine}
                </button>
              ))}
            </div>
          </div>

          {selected === today && missed.length > 0 && (
            <div className="missed-task-banner">
              <div>
                <strong>{missed.length} unfinished tasks</strong>
                <p>You have tasks pending from previous days.</p>
              </div>

              <button
                className="btn btn-primary"
                disabled={saving}
                onClick={() =>
                  run(() =>
                    Promise.all(
                      missed.map((task) =>
                        updateTask(task._id, { dueDate: today })
                      )
                    )
                  )
                }
              >
                Move to today
              </button>
            </div>
          )}

          <div className="daily-task-list">
            <div className="task-list-heading">
              <h3>Task List</h3>
              <span>{dayTasks.length} tasks</span>
            </div>

            {dayTasks.length === 0 ? (
              <div className="task-empty-state">
                <span>✦</span>
                <strong>No tasks planned</strong>
                <p>Add a task and make your day productive.</p>
              </div>
            ) : (
              dayTasks.map((task) => (
                <div
                  key={task._id}
                  className={`premium-task-row ${
                    task.completed ? 'task-row-completed' : ''
                  }`}
                >
                  <button
                    className={`task-checkbox ${
                      task.completed ? 'checked' : ''
                    }`}
                    aria-label={
                      task.completed
                        ? 'Mark task incomplete'
                        : 'Mark task complete'
                    }
                    disabled={saving}
                    onClick={() =>
                      run(() =>
                        updateTask(task._id, {
                          completed: !task.completed,
                        })
                      )
                    }
                  >
                    {task.completed && '✓'}
                  </button>

                  <div className="task-content">
                    <strong>{task.title}</strong>
                    <small>
                      {task.completed ? 'Completed' : 'Pending'}
                    </small>
                  </div>

                  <span
                    className={`priority priority-${task.priority || 'Medium'}`}
                  >
                    {task.priority || 'Medium'}
                  </span>

                  <button
                    className="task-delete-btn"
                    aria-label="Delete task"
                    disabled={saving}
                    onClick={() =>
                      run(() => deleteTask(task._id))
                    }
                  >
                    ×
                  </button>
                </div>
              ))
            )}
          </div>

        </div>
      </section>
    </main>
  )
}

export default Tasks
