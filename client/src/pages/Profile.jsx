import { useEffect, useState } from 'react'
import {
  getProfile,
  updateProfile,
} from '../api'

function Profile() {
  const [profile, setProfile] = useState(null)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')


  // ================================
  // LOAD PROFILE
  // ================================

  useEffect(() => {

    const loadProfile = async () => {

      try {

        setLoading(true)
        setError('')

        const data = await getProfile()

        setProfile(data.user)

        setName(data.user.name || '')
        setEmail(data.user.email || '')

      } catch (error) {

        console.error(
          'Profile error:',
          error
        )

        setError(
          error.message ||
          'Unable to load profile.'
        )

      } finally {

        setLoading(false)

      }

    }

    loadProfile()

  }, [])


  // ================================
  // UPDATE PROFILE
  // ================================

  const handleSubmit = async (e) => {

    e.preventDefault()

    setMessage('')
    setError('')

    if (!name.trim()) {

      setError(
        'Name cannot be empty.'
      )

      return
    }


    try {

      setSaving(true)

      const data =
        await updateProfile({
          name: name.trim(),
          email: email.trim(),
        })


      setProfile(data.user)

      setName(data.user.name)
      setEmail(data.user.email)

      setMessage(
        'Profile updated successfully!'
      )

    } catch (error) {

      console.error(
        'Update profile error:',
        error
      )

      setError(
        error.message ||
        'Unable to update profile.'
      )

    } finally {

      setSaving(false)

    }

  }


  // ================================
  // LOADING
  // ================================

  if (loading) {

    return (

      <main className="profile-page">

        <div className="page-header">

          <div>

            <h1>
              My Profile
            </h1>

            <p>
              Manage your account information.
            </p>

          </div>

        </div>


        <div className="profile-card">

          <p>
            Loading profile...
          </p>

        </div>

      </main>

    )

  }


  // ================================
  // ERROR
  // ================================

  if (!profile) {

    return (

      <main className="profile-page">

        <div className="error-message">
          {error ||
            'Unable to load profile.'}
        </div>

      </main>

    )

  }


  // ================================
  // UI
  // ================================

  return (

    <main className="profile-page">

      {/* HEADER */}

      <div className="page-header">

        <div>

          <h1>
            My Profile
          </h1>

          <p>
            Manage your account information.
          </p>

        </div>

      </div>


      {/* MESSAGES */}

      {message && (

        <div className="success-message">
          {message}
        </div>

      )}


      {error && (

        <div className="error-message">
          {error}
        </div>

      )}


      {/* PROFILE */}

      <section className="profile-card">

        {/* PROFILE HEADER */}

        <div className="profile-header">

          <div className="profile-avatar">

            {profile.name
              ?.charAt(0)
              .toUpperCase()}

          </div>


          <div>

            <h2>
              {profile.name}
            </h2>

            <p>
              {profile.email}
            </p>

          </div>

        </div>


        {/* FORM */}

        <form
          className="profile-form"
          onSubmit={handleSubmit}
        >

          <div className="form-group">

            <label>
              Full Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              placeholder="Enter your name"
            />

          </div>


          <div className="form-group">

            <label>
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="Enter your email"
            />

          </div>


          <button
            type="submit"
            className="profile-save-btn"
            disabled={saving}
          >

            {saving
              ? 'Saving...'
              : 'Save Changes'}

          </button>

        </form>

      </section>

    </main>

  )
}

export default Profile