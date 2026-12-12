const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// One helper handles the token, JSON and errors for every call
const request = async (path, method = 'GET', body) => {
  const token = localStorage.getItem('token')

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  })
  const data = await response.json()

  // Expired session: log out. (A wrong password on login is not an expired session.)
  if (response.status === 401 && token && path !== '/auth/login') {
    localStorage.removeItem('token')
    window.location.assign('/login')
  }
  if (!response.ok) throw new Error(data.message || 'Request failed')
  return data
}

export const registerUser = (user) => request('/auth/register', 'POST', user)
export const loginUser = (user) => request('/auth/login', 'POST', user)
export const getProfile = () => request('/auth/profile')
export const updateProfile = (profile) => request('/auth/profile', 'PUT', profile)

export const getTasks = () => request('/tasks')
export const createTask = (task) => request('/tasks', 'POST', task)
export const updateTask = (id, task) => request(`/tasks/${id}`, 'PUT', task)
export const deleteTask = (id) => request(`/tasks/${id}`, 'DELETE')

export const getNotes = () => request('/notes')
export const createNote = (note) => request('/notes', 'POST', note)
export const updateNote = (id, note) => request(`/notes/${id}`, 'PUT', note)
export const deleteNote = (id) => request(`/notes/${id}`, 'DELETE')

export const getStudySessions = () => request('/study')
export const createStudySession = (session) => request('/study', 'POST', session)
