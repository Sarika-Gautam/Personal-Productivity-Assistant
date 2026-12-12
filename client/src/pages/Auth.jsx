
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser, registerUser } from '../api'

function Auth({ isRegister }) {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: ''
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const data = await (isRegister ? registerUser : loginUser)(form)

      localStorage.setItem('token', data.token)

      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">

      <div className="auth-container">

        {/* Left branding section */}
        <section className="auth-brand">

          <Link to="/login" className="auth-logo">
            <span className="auth-logo-icon">P</span>
            <span>PrepTrack</span>
          </Link>

          <div className="auth-brand-content">
            <span className="auth-tagline">
              YOUR PERSONAL PRODUCTIVITY SPACE
            </span>

            <h1>
              Make every
              <br />
              study session
              <br />
              <span>count.</span>
            </h1>

            <p>
              Organize your tasks, manage your notes,
              and track your study progress — all in
              one focused workspace.
            </p>

            <div className="auth-feature-list">
              <div className="auth-feature">
                <span>✓</span>
                Stay organized and productive
              </div>

              <div className="auth-feature">
                <span>✓</span>
                Track your daily study goals
              </div>

              <div className="auth-feature">
                <span>✓</span>
                Build consistent study habits
              </div>
            </div>
          </div>

          <p className="auth-footer-text">
            Built for your next big achievement.
          </p>

        </section>

        {/* Right form section */}
        <section className="auth-form-section">

          <div className="auth-form-wrapper">

            <div className="auth-mobile-logo">
              <span className="auth-logo-icon">P</span>
              <span>PrepTrack</span>
            </div>

            <div className="auth-heading">
              <span className="auth-welcome">
                {isRegister ? 'GET STARTED' : 'WELCOME BACK'}
              </span>

              <h2>
                {isRegister ? 'Create your account' : 'Welcome back!'}
              </h2>

              <p>
                {isRegister
                  ? 'Start organizing your productivity journey today.'
                  : 'Log in to continue your productivity journey.'}
              </p>
            </div>

            <form onSubmit={submit} className="auth-form">

              {isRegister && (
                <div className="auth-field">
                  <label htmlFor="auth-name">Full Name</label>

                  <input
                    id="auth-name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={change}
                    required
                  />
                </div>
              )}

              <div className="auth-field">
                <label htmlFor="auth-email">Email Address</label>

                <input
                  id="auth-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={change}
                  required
                />
              </div>

              <div className="auth-field">
                <label htmlFor="auth-password">Password</label>

                <div className="auth-password-wrapper">
                  <input
                    id="auth-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={change}
                    required
                  />

                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              {error && (
                <div className="auth-error">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="auth-submit"
                disabled={loading}
              >
                {loading
                  ? 'Please wait...'
                  : isRegister
                    ? 'Create Account'
                    : 'Log In'}
                {!loading && <span>→</span>}
              </button>

            </form>

            <div className="auth-switch">
              {isRegister
                ? 'Already have an account?'
                : "Don't have an account?"}

              <Link to={isRegister ? '/login' : '/register'}>
                {isRegister ? 'Log in' : 'Create account'}
              </Link>
            </div>

          </div>

        </section>

      </div>

    </main>
  )
}

export default Auth
