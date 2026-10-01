import { useEffect, useState } from 'react'

import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
} from '../api'


function Notes() {

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const [notes, setNotes] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [editingId, setEditingId] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')


  // =========================
  // GET NOTES
  // =========================

  useEffect(() => {

    const fetchNotes = async () => {

      try {

        setLoading(true)
        setError('')

        const data = await getNotes()

        setNotes(data)

      } catch (error) {

        console.error(
          'Error fetching notes:',
          error
        )

        setError(
          error.message ||
          'Unable to load notes.'
        )

      } finally {

        setLoading(false)

      }

    }

    fetchNotes()

  }, [])


  // =========================
  // CREATE NOTE
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault()

    if (
      !title.trim() ||
      !content.trim()
    ) {
      return
    }

    try {

      setError('')

      const data = await createNote({
        title: title.trim(),
        content: content.trim(),
      })

      setNotes((prevNotes) => [
        data.note,
        ...prevNotes,
      ])

      setTitle('')
      setContent('')

    } catch (error) {

      console.error(
        'Error creating note:',
        error
      )

      setError(
        error.message ||
        'Failed to create note.'
      )

    }

  }


  // =========================
  // START EDIT
  // =========================

  const handleEdit = (note) => {

    setEditingId(note._id)

    setEditTitle(note.title)

    setEditContent(note.content)

  }


  // =========================
  // CANCEL EDIT
  // =========================

  const cancelEdit = () => {

    setEditingId(null)

    setEditTitle('')

    setEditContent('')

  }


  // =========================
  // UPDATE NOTE
  // =========================

  const handleUpdate = async (id) => {

    if (
      !editTitle.trim() ||
      !editContent.trim()
    ) {
      return
    }

    try {

      setError('')

      const data = await updateNote(
        id,
        {
          title: editTitle.trim(),
          content: editContent.trim(),
        }
      )

      setNotes((prevNotes) =>
        prevNotes.map((note) =>
          note._id === id
            ? data.note
            : note
        )
      )

      cancelEdit()

    } catch (error) {

      console.error(
        'Error updating note:',
        error
      )

      setError(
        error.message ||
        'Failed to update note.'
      )

    }

  }


  // =========================
  // DELETE NOTE
  // =========================

  const handleDelete = async (id) => {

    try {

      setError('')

      await deleteNote(id)

      setNotes((prevNotes) =>
        prevNotes.filter(
          (note) => note._id !== id
        )
      )

    } catch (error) {

      console.error(
        'Error deleting note:',
        error
      )

      setError(
        error.message ||
        'Failed to delete note.'
      )

    }

  }


  return (

    <main className="notes-page">

      {/* HEADER */}

      <div className="page-header">

        <div>

          <h1>My Notes</h1>

          <p>
            Save important notes for your
            placement preparation.
          </p>

        </div>

      </div>


      {/* ERROR */}

      {error && (

        <div className="error-message">
          {error}
        </div>

      )}


      {/* ADD NOTE */}

      <form
        className="note-form"
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          placeholder="Note title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />


        <textarea
          placeholder="Write your note..."
          value={content}
          onChange={(e) =>
            setContent(e.target.value)
          }
          rows="5"
        />


        <button type="submit">
          Add Note
        </button>

      </form>


      {/* NOTES */}

      <div className="notes-list">

        {loading ? (

          <div className="empty-state">

            <p>
              Loading notes...
            </p>

          </div>

        ) : notes.length === 0 ? (

          <div className="empty-state">

            <h3>
              No notes yet
            </h3>

            <p>
              Add your first note to get
              started.
            </p>

          </div>

        ) : (

          notes.map((note) => (

            <div
              className="note-card"
              key={note._id}
            >

              {editingId === note._id ? (

                /* EDIT MODE */

                <div className="note-edit-form">

                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) =>
                      setEditTitle(
                        e.target.value
                      )
                    }
                  />

                  <textarea
                    rows="5"
                    value={editContent}
                    onChange={(e) =>
                      setEditContent(
                        e.target.value
                      )
                    }
                  />

                  <div className="note-actions">

                    <button
                      type="button"
                      onClick={() =>
                        handleUpdate(
                          note._id
                        )
                      }
                    >
                      Save
                    </button>

                    <button
                      type="button"
                      onClick={cancelEdit}
                    >
                      Cancel
                    </button>

                  </div>

                </div>

              ) : (

                /* VIEW MODE */

                <>

                  <div className="note-content">

                    <h3>
                      {note.title}
                    </h3>

                    <p>
                      {note.content}
                    </p>

                  </div>


                  <div className="note-actions">

                    <button
                      type="button"
                      onClick={() =>
                        handleEdit(note)
                      }
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="delete-button"
                      onClick={() =>
                        handleDelete(
                          note._id
                        )
                      }
                    >
                      Delete
                    </button>

                  </div>

                </>

              )}

            </div>

          ))

        )}

      </div>

    </main>

  )

}


export default Notes