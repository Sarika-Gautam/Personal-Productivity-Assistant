
import { useEffect, useMemo, useState } from 'react'
import { getNotes, createNote, updateNote, deleteNote } from '../api'

const empty = { title: '', content: '' }

function Notes() {
  const [notes, setNotes] = useState([])
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const load = async () => {
    try {
      const data = await getNotes()
      setNotes(data)
      setError('')
    } catch (err) {
      setError(err.message || 'Unable to load notes')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const reset = () => {
    setForm(empty)
    setEditingId(null)
  }

  const save = async (e) => {
    e.preventDefault()

    if (!form.title.trim() || !form.content.trim()) return

    try {
      setSaving(true)
      setError('')

      const noteData = {
        title: form.title.trim(),
        content: form.content.trim(),
      }

      if (editingId) {
        await updateNote(editingId, noteData)
      } else {
        await createNote(noteData)
      }

      reset()
      await load()
    } catch (err) {
      setError(err.message || 'Unable to save note')
    } finally {
      setSaving(false)
    }
  }

  const edit = (note) => {
    setEditingId(note._id)
    setForm({
      title: note.title,
      content: note.content,
    })

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const remove = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this note?'
    )

    if (!confirmed) return

    try {
      setError('')
      await deleteNote(id)

      if (editingId === id) reset()

      await load()
    } catch (err) {
      setError(err.message || 'Unable to delete note')
    }
  }

  const filteredNotes = useMemo(() => {
    const query = search.toLowerCase().trim()

    if (!query) return notes

    return notes.filter((note) =>
      `${note.title} ${note.content}`.toLowerCase().includes(query)
    )
  }, [notes, search])

  const formatDate = (date) => {
    if (!date) return 'Recently added'

    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <main className="page notes-page">

      {/* Header */}

      <section className="notes-header">
        <div>
          <span className="welcome-label">YOUR PERSONAL WORKSPACE</span>
          <h1>My Notes</h1>
          <p>Capture your ideas, save important information and stay organized.</p>
        </div>

        <div className="notes-count-card">
          <span className="notes-count-icon">✎</span>
          <div>
            <strong>{notes.length}</strong>
            <small>Total notes</small>
          </div>
        </div>
      </section>

      {error && (
        <div className="error-message">{error}</div>
      )}

      {/* Editor */}

      <section className="dashboard-card notes-editor">

        <div className="card-heading">
          <div>
            <span className="card-eyebrow">
              {editingId ? 'UPDATE YOUR IDEA' : 'QUICK CAPTURE'}
            </span>

            <h3>{editingId ? 'Edit Note' : 'Create a New Note'}</h3>
          </div>

          {editingId && (
            <span className="editing-label">Editing</span>
          )}
        </div>

        <form className="notes-form" onSubmit={save}>
          <input
            name="title"
            value={form.title}
            onChange={change}
            placeholder="Give your note a title..."
            maxLength={100}
            required
          />

          <textarea
            name="content"
            value={form.content}
            onChange={change}
            rows="5"
            placeholder="Start writing your thoughts here..."
            required
          />

          <div className="notes-form-footer">
            <span>
              {form.content.length} characters
            </span>

            <div className="row">
              {editingId && (
                <button
                  type="button"
                  className="btn"
                  onClick={reset}
                  disabled={saving}
                >
                  Cancel
                </button>
              )}

              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving}
              >
                {saving
                  ? 'Saving...'
                  : editingId
                    ? 'Save Changes'
                    : '+ Create Note'}
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* Notes collection */}

      <section className="notes-collection">

        <div className="notes-toolbar">
          <div>
            <span className="card-eyebrow">YOUR COLLECTION</span>
            <h2>All Notes <span>{notes.length}</span></h2>
          </div>

          <div className="notes-search">
            <span>⌕</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your notes..."
              aria-label="Search notes"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div className="notes-empty-state">
            <p>Loading your notes...</p>
          </div>
        ) : filteredNotes.length === 0 ? (
          <div className="notes-empty-state">
            <span>✎</span>

            <h3>
              {search ? 'No matching notes' : 'Your notebook is empty'}
            </h3>

            <p>
              {search
                ? 'Try searching with another keyword.'
                : 'Create your first note and keep your ideas in one place.'}
            </p>
          </div>
        ) : (
          <div className="notes-grid">
            {filteredNotes.map((note, index) => (
              <article
                className={`note-card note-card-${index % 4}`}
                key={note._id}
              >
                <div className="note-card-top">
                  <span className="note-card-icon">✎</span>

                  <span className="note-date">
                    {formatDate(note.updatedAt || note.createdAt)}
                  </span>
                </div>

                <h3>{note.title}</h3>

                <p className="note-card-content">
                  {note.content}
                </p>

                <div className="note-card-footer">
                  <button
                    type="button"
                    className="note-edit-btn"
                    onClick={() => edit(note)}
                  >
                    <span>✎</span> Edit
                  </button>

                  <button
                    type="button"
                    className="note-delete-btn"
                    onClick={() => remove(note._id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {!loading && search && filteredNotes.length > 0 && (
          <p className="notes-result-count">
            Showing {filteredNotes.length} of {notes.length} notes
          </p>
        )}

      </section>
    </main>
  )
}

export default Notes
