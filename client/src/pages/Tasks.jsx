import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");

  // =====================================================
  // GET TASKS
  // =====================================================

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await axios.get(`${API_URL}/tasks`, {
        headers: token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {},
      });

      setTasks(response.data);
    } catch (err) {
      console.error("Fetch tasks error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load tasks."
      );
    } finally {
      setLoading(false);
    }
  };


  // =====================================================
  // LOAD TASKS
  // =====================================================

  useEffect(() => {
    fetchTasks();
  }, []);


  // =====================================================
  // ADD TASK
  // =====================================================

  const handleAddTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      return;
    }

    try {
      setAdding(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await axios.post(
        `${API_URL}/tasks`,
        {
          title: title.trim(),
        },
        {
          headers: token
            ? {
                Authorization: `Bearer ${token}`,
              }
            : {},
        }
      );

      setTasks((previousTasks) => [
        response.data,
        ...previousTasks,
      ]);

      setTitle("");
    } catch (err) {
      console.error("Add task error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to create task."
      );
    } finally {
      setAdding(false);
    }
  };


  // =====================================================
  // COMPLETE / UNCOMPLETE TASK
  // =====================================================

  const handleToggle = async (task) => {
    try {
      setError("");

      const token = localStorage.getItem("token");

      const response = await axios.put(
        `${API_URL}/tasks/${task._id}`,
        {
          completed: !task.completed,
        },
        {
          headers: token
            ? {
                Authorization: `Bearer ${token}`,
              }
            : {},
        }
      );

      setTasks((previousTasks) =>
        previousTasks.map((item) =>
          item._id === task._id
            ? response.data
            : item
        )
      );
    } catch (err) {
      console.error("Update task error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to update task."
      );
    }
  };


  // =====================================================
  // DELETE TASK
  // =====================================================

  const handleDelete = async (id) => {
    try {
      setError("");

      const token = localStorage.getItem("token");

      await axios.delete(`${API_URL}/tasks/${id}`, {
        headers: token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {},
      });

      setTasks((previousTasks) =>
        previousTasks.filter(
          (task) => task._id !== id
        )
      );
    } catch (err) {
      console.error("Delete task error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to delete task."
      );
    }
  };


  // =====================================================
  // COUNTS
  // =====================================================

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingCount =
    tasks.length - completedCount;


  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="tasks-page">

      {/* ================================================
          HEADER
      ================================================= */}

      <div className="tasks-header">

        <div>
          <span className="tasks-eyebrow">
            TASK MANAGEMENT
          </span>

          <h1>My Tasks</h1>

          <p>
            Organize your preparation and keep track
            of what needs to be done.
          </p>
        </div>


        {/* Summary */}

        <div className="tasks-summary">

          <div>
            <strong>
              {tasks.length}
            </strong>

            <span>
              Total
            </span>
          </div>


          <div>
            <strong>
              {completedCount}
            </strong>

            <span>
              Done
            </span>
          </div>


          <div>
            <strong>
              {pendingCount}
            </strong>

            <span>
              Pending
            </span>
          </div>

        </div>

      </div>


      {/* ================================================
          ERROR
      ================================================= */}

      {error && (
        <div className="tasks-error">
          {error}
        </div>
      )}


      {/* ================================================
          CREATE TASK
      ================================================= */}

      <div className="task-create-card">

        <div className="task-create-title">

          <span>
            CREATE TASK
          </span>

          <h2>
            Add a new task
          </h2>

          <p>
            Add something you want to complete.
          </p>

        </div>


        <form
          className="task-create-form"
          onSubmit={handleAddTask}
        >

          <input
            type="text"
            placeholder="e.g. Practice binary search"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />


          <button
            type="submit"
            className="btn btn-primary"
            disabled={adding}
          >
            {adding
              ? "Adding..."
              : "+ Add Task"}
          </button>

        </form>

      </div>


      {/* ================================================
          TASK LIST
      ================================================= */}

      <div className="tasks-list-card">

        {/* List Header */}

        <div className="tasks-list-header">

          <div>

            <span>
              YOUR WORK
            </span>

            <h2>
              All Tasks
            </h2>

          </div>


          <span className="task-count">
            {tasks.length}{" "}
            {tasks.length === 1
              ? "task"
              : "tasks"}
          </span>

        </div>


        {/* ============================================
            LOADING
        ============================================= */}

        {loading && (

          <div className="tasks-empty">

            <div className="loader-circle"></div>

            <p>
              Loading tasks...
            </p>

          </div>

        )}


        {/* ============================================
            EMPTY
        ============================================= */}

        {!loading &&
          tasks.length === 0 && (

            <div className="tasks-empty">

              <div className="empty-icon">
                +
              </div>

              <strong>
                No tasks yet
              </strong>

              <p>
                Create your first task above
                to start organizing your
                preparation.
              </p>

            </div>

          )}


        {/* ============================================
            TASKS
        ============================================= */}

        {!loading &&
          tasks.length > 0 && (

            <div className="tasks-list">

              {tasks.map((task) => (

                <div
                  className={`task-row ${
                    task.completed
                      ? "task-row-completed"
                      : ""
                  }`}
                  key={task._id}
                >

                  {/* Checkbox */}

                  <button
                    type="button"
                    className={`task-checkbox ${
                      task.completed
                        ? "checked"
                        : ""
                    }`}
                    onClick={() =>
                      handleToggle(task)
                    }
                    title={
                      task.completed
                        ? "Mark as pending"
                        : "Mark as completed"
                    }
                  >
                    {task.completed
                      ? "✓"
                      : ""}
                  </button>


                  {/* Content */}

                  <div className="task-content">

                    <strong>
                      {task.title}
                    </strong>

                    <span>
                      {task.completed
                        ? "Completed"
                        : "Pending"}
                    </span>

                  </div>


                  {/* Status */}

                  <span
                    className={`task-status ${
                      task.completed
                        ? "status-completed"
                        : "status-pending"
                    }`}
                  >
                    {task.completed
                      ? "Completed"
                      : "Pending"}
                  </span>


                  {/* Delete */}

                  <button
                    type="button"
                    className="task-delete"
                    onClick={() =>
                      handleDelete(task._id)
                    }
                  >
                    Delete
                  </button>

                </div>

              ))}

            </div>

          )}

      </div>

    </div>
  );
}

export default Tasks;