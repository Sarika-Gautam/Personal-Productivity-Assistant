import './App.css'

import {
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

import Dashboard from './pages/Dashboard'
import Tasks from './pages/Tasks'
import Notes from './pages/Notes'
import StudyTimer from './pages/StudyTimer'
import Profile from './pages/Profile'

import Login from './pages/Login'
import Register from './pages/Register'


function App() {
  return (
    <div className="app">

      {/* NAVBAR */}
      <Navbar />

      <Routes>

        {/* =================================
            PUBLIC ROUTES
        ================================= */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />


        {/* =================================
            PROTECTED ROUTES
        ================================= */}

        <Route element={<ProtectedRoute />}>

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/tasks"
            element={<Tasks />}
          />

          <Route
            path="/notes"
            element={<Notes />}
          />

          <Route
            path="/study"
            element={<StudyTimer />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

        </Route>


        {/* =================================
            DEFAULT ROUTE
        ================================= */}

        <Route
          path="/"
          element={
            <Navigate
              to="/dashboard"
              replace
            />
          }
        />


        {/* =================================
            INVALID ROUTE
        ================================= */}

        <Route
          path="*"
          element={
            <Navigate
              to="/dashboard"
              replace
            />
          }
        />

      </Routes>

    </div>
  )
}

export default App