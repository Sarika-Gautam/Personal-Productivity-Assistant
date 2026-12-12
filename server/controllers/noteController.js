const Note = require('../models/Note')

const fail = (res, error, message) => {
  console.error(error)
  res.status(500).json({ message })
}

const getNotes = async (req, res) => {
  try {
    res.json(await Note.find({ user: req.user.id }).sort({ createdAt: -1 }))
  } catch (error) {
    fail(res, error, 'Failed to fetch notes')
  }
}

const createNote = async (req, res) => {
  try {
    const { title, content } = req.body
    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' })
    }
    const note = await Note.create({ title, content, user: req.user.id })
    res.status(201).json({ note })
  } catch (error) {
    fail(res, error, 'Failed to create note')
  }
}

const updateNote = async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.user.id })
    if (!note) return res.status(404).json({ message: 'Note not found' })
    if (req.body.title) note.title = req.body.title
    if (req.body.content) note.content = req.body.content
    await note.save()
    res.json({ note })
  } catch (error) {
    fail(res, error, 'Failed to update note')
  }
}

const deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, user: req.user.id })
    if (!note) return res.status(404).json({ message: 'Note not found' })
    res.json({ message: 'Note deleted' })
  } catch (error) {
    fail(res, error, 'Failed to delete note')
  }
}

module.exports = { getNotes, createNote, updateNote, deleteNote }
