import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

function Navbar() {

  const navigate = useNavigate()

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem('token')
  )


  // ================================
  // LOGOUT
  // ================================

  const handleLogout = () => {

    localStorage.removeItem('token')

    setIsLoggedIn(false)

    navigate('/login')

  }


  return (

    <nav className="navbar">


      {/* =================================
          LOGO
      ================================= */}

      <Link
        to="/dashboard"
        className="navbar-logo"
      >
        PrepTrack
      </Link>


      {/* =================================
          NAVIGATION LINKS
      ================================= */}

      <div className="navbar-links">

        {isLoggedIn && (

          <>

            <Link to="/dashboard">
              Dashboard
            </Link>


            <Link to="/tasks">
              Tasks
            </Link>


            <Link to="/notes">
              Notes
            </Link>


            <Link to="/study">
              Study Timer
            </Link>


            <Link to="/profile">
              Profile
            </Link>

          </>

        )}

      </div>


      {/* =================================
          RIGHT SIDE
      ================================= */}

      <div className="navbar-actions">

        {isLoggedIn ? (

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>

        ) : (

          <>

            <Link
              to="/login"
              className="nav-login"
            >
              Login
            </Link>


            <Link
              to="/register"
              className="nav-register"
            >
              Register
            </Link>

          </>

        )}

      </div>


    </nav>

  )
}

export default Navbar