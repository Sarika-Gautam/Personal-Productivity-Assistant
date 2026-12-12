
import { useEffect, useState } from 'react'
import { getProfile, updateProfile } from '../api'

function Profile() {
  const [form, setForm] = useState({ name: '', email: '' })
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const { user } = await getProfile()
        setForm({
          name: user.name || '',
          email: user.email || ''
        })
      } catch (error) {
        setMessage(error.message || 'Unable to load profile')
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [])

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setMessage('')
  }

  const save = async (e) => {
    e.preventDefault()

    try {
      setSaving(true)
      setMessage('')

      await updateProfile(form)

      setMessage('Profile updated successfully!')
    } catch (error) {
      setMessage(error.message || 'Unable to update profile')
    } finally {
      setSaving(false)
    }
  }

  const initials = form.name
    ? form.name.trim().charAt(0).toUpperCase()
    : 'U'

  if (loading) {
    return (
      <main className="page profile-page">
        <div className="profile-loading">
          Loading your profile...
        </div>
      </main>
    )
  }

  return (
    <main className="page profile-page">

      <div className="profile-header">
        <div>
          <span className="profile-eyebrow">ACCOUNT SETTINGS</span>
          <h1>My Profile</h1>
          <p>Manage your personal information and account details.</p>
        </div>
      </div>

      <div className="profile-layout">

        <section className="profile-overview panel">

          <div className="profile-avatar">
            {initials}
          </div>

          <h2>{form.name || 'Your Name'}</h2>
          <p className="profile-email">{form.email}</p>

          <div className="profile-divider"></div>

          <div className="profile-info">
            <span className="profile-info-icon">✦</span>
            <div>
              <strong>PrepTrack Member</strong>
              <p>Your personal productivity space</p>
            </div>
          </div>

        </section>

        <section className="profile-form-card panel">

          <div className="profile-form-heading">
            <div>
              <h2>Personal Information</h2>
              <p>Update the information associated with your account.</p>
            </div>
            <span className="profile-edit-icon">✎</span>
          </div>

          <form onSubmit={save} className="profile-form">

            <div className="profile-field">
              <label htmlFor="profile-name">Full Name</label>
              <input
                id="profile-name"
                name="name"
                type="text"
                placeholder="Enter your name"
                value={form.name}
                onChange={change}
                required
              />
            </div>

            <div className="profile-field">
              <label htmlFor="profile-email">Email Address</label>
              <input
                id="profile-email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={change}
                required
              />
            </div>

            {message && (
              <div className={`profile-message ${
                message.includes('successfully') ? 'success' : 'error'
              }`}>
                {message}
              </div>
            )}

            <div className="profile-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>

          </form>
        </section>

      </div>
    </main>
  )
}

export default Profile
