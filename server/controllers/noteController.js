const Note = require('../models/Note')


// GET NOTES

const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({
      user: req.user.id,
    }).sort({ createdAt: -1 })

    res.status(200).json(notes)

  } catch (error) {
    console.error('Error fetching notes:', error)

    res.status(500).json({
      message: 'Failed to fetch notes',
    })
  }
}


// CREATE NOTE

const createNote = async (req, res) => {
  try {
    const { title, content } = req.body

    if (!title || !content) {
      return res.status(400).json({
        message: 'Title and content are required',
      })
    }

    const note = await Note.create({
      title: title.trim(),
      content: content.trim(),
      user: req.user.id,
    })

    res.status(201).json({
      message: 'Note created successfully',
      note,
    })

  } catch (error) {
    console.error('Error creating note:', error)

    res.status(500).json({
      message: 'Failed to create note',
    })
  }
}


// UPDATE NOTE

const updateNote = async (req, res) => {
  try {
    const { id } = req.params

    const note = await Note.findOne({
      _id: id,
      user: req.user.id,
    })

    if (!note) {
      return res.status(404).json({
        message: 'Note not found',
      })
    }

    if (req.body.title) {
      note.title = req.body.title.trim()
    }

    if (req.body.content) {
      note.content = req.body.content.trim()
    }

    await note.save()

    res.status(200).json({
      message: 'Note updated successfully',
      note,
    })

  } catch (error) {
    console.error('Error updating note:', error)

    res.status(500).json({
      message: 'Failed to update note',
    })
  }
}


// DELETE NOTE

const deleteNote = async (req, res) => {
  try {
    const { id } = req.params

    const note = await Note.findOneAndDelete({
      _id: id,
      user: req.user.id,
    })

    if (!note) {
      return res.status(404).json({
        message: 'Note not found',
      })
    }

    res.status(200).json({
      message: 'Note deleted successfully',
    })

  } catch (error) {
    console.error('Error deleting note:', error)

    res.status(500).json({
      message: 'Failed to delete note',
    })
  }
}


module.exports = {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
}