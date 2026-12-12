const Task = require('../models/Task')

const fail = (res, error, message) => {
  console.error(error)
  res.status(500).json({ message })
}

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 })
    res.json(tasks)
  } catch (error) {
    fail(res, error, 'Failed to fetch tasks')
  }
}

const createTask = async (req, res) => {
  try {
    const { title, priority, dueDate } = req.body

    if (!title?.trim()) {
      return res.status(400).json({ message: 'Task title is required' })
    }

    const task = await Task.create({
      title,
      priority,
      dueDate: dueDate || null,
      user: req.user.id,
    })
    res.status(201).json({ task })
  } catch (error) {
    fail(res, error, 'Failed to create task')
  }
}

const updateTask = async (req, res) => {
  try {
    // Matching on user too means nobody can edit another user's task
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id })
    if (!task) return res.status(404).json({ message: 'Task not found' })

    // Only these fields may be changed
    for (const field of ['title', 'completed', 'priority', 'dueDate']) {
      if (req.body[field] !== undefined) task[field] = req.body[field]
    }

    await task.save()
    res.json({ task })
  } catch (error) {
    fail(res, error, 'Failed to update task')
  }
}

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id })
    if (!task) return res.status(404).json({ message: 'Task not found' })
    res.json({ message: 'Task deleted' })
  } catch (error) {
    fail(res, error, 'Failed to delete task')
  }
}

module.exports = { getTasks, createTask, updateTask, deleteTask }
