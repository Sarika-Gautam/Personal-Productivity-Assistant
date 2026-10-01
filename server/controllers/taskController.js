const Task = require('../models/Task')


// =========================
// GET TASKS
// =========================

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      user: req.user.id,
    }).sort({ createdAt: -1 })

    res.status(200).json(tasks)

  } catch (error) {
    console.error(
      'Error fetching tasks:',
      error
    )

    res.status(500).json({
      message: 'Failed to fetch tasks',
    })
  }
}


// =========================
// CREATE TASK
// =========================

const createTask = async (req, res) => {
  try {
    const { title } = req.body

    if (!title || !title.trim()) {
      return res.status(400).json({
        message: 'Task title is required',
      })
    }

    const task = await Task.create({
      title: title.trim(),
      user: req.user.id,
    })

    res.status(201).json({
      message: 'Task created successfully',
      task,
    })

  } catch (error) {
    console.error(
      'Error creating task:',
      error
    )

    res.status(500).json({
      message: 'Failed to create task',
    })
  }
}


// =========================
// UPDATE TASK
// =========================

const updateTask = async (req, res) => {
  try {
    const { id } = req.params

    const task = await Task.findOne({
      _id: id,
      user: req.user.id,
    })

    if (!task) {
      return res.status(404).json({
        message: 'Task not found',
      })
    }

    if (
      typeof req.body.completed !==
      'undefined'
    ) {
      task.completed = req.body.completed
    }

    if (req.body.title) {
      task.title = req.body.title.trim()
    }

    await task.save()

    res.status(200).json({
      message: 'Task updated successfully',
      task,
    })

  } catch (error) {
    console.error(
      'Error updating task:',
      error
    )

    res.status(500).json({
      message: 'Failed to update task',
    })
  }
}


// =========================
// DELETE TASK
// =========================

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params

    const task =
      await Task.findOneAndDelete({
        _id: id,
        user: req.user.id,
      })

    if (!task) {
      return res.status(404).json({
        message: 'Task not found',
      })
    }

    res.status(200).json({
      message: 'Task deleted successfully',
    })

  } catch (error) {
    console.error(
      'Error deleting task:',
      error
    )

    res.status(500).json({
      message: 'Failed to delete task',
    })
  }
}


module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
}