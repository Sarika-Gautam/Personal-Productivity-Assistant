
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'

const links = [
  { path: '/dashboard', label: 'Overview', icon: '⌂' },
  { path: '/tasks', label: 'My Tasks', icon: '▤' },
  { path: '/notes', label: 'My Notes', icon: '▧' },
  { path: '/study', label: 'Study Timer', icon: '◷' },
  { path: '/profile', label: 'My Profile', icon: '◎' },
  { path: '/analytics', label: 'Analytics', icon: '▥' },
]

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const isLoggedIn = !!localStorage.getItem('token')

  const isAuthPage = ['/login', '/register'].includes(location.pathname)

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  if (isAuthPage || !isLoggedIn) {
    return (
      <nav className="navbar auth-navbar">
        <Link to="/login" className="navbar-logo">
          <span className="brand-icon">P</span>
          PrepTrack
        </Link>

        <div className="navbar-actions">
          <Link to="/login" className="nav-login">Login</Link>
          <Link to="/register" className="nav-register">Get Started</Link>
        </div>
      </nav>
    )
  }

  return (
    <aside className="navbar app-sidebar">
      <Link to="/dashboard" className="navbar-logo">
        <span className="brand-icon">P</span>
        <span>PrepTrack</span>
      </Link>

      <div className="nav-section-title">WORKSPACE</div>

      <nav className="navbar-links">
        {links.map(({ path, label, icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              isActive ? 'nav-item active' : 'nav-item'
            }
          >
            <span className="nav-icon">{icon}</span>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="nav-bottom">
        <div className="nav-message">
          <span className="nav-message-icon">✦</span>
          <strong>Stay consistent!</strong>
          <p>Small steps lead to big results.</p>
        </div>

        <button className="logout-btn" onClick={logout}>
          <span>↪</span>
          Logout
        </button>
      </div>
    </aside>
  )
}

export default Navbar
