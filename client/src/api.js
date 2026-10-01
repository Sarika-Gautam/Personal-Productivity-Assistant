const API_URL = 'http://localhost:5000/api'


// ========================================
// AUTH HEADERS
// ========================================

const getAuthHeaders = () => {

  const token =
    localStorage.getItem('token')

  return {
    'Content-Type': 'application/json',

    Authorization:
      `Bearer ${token}`,
  }
}


// ========================================
// AUTH
// ========================================

// REGISTER

export const registerUser = async (
  userData
) => {

  const response = await fetch(
    `${API_URL}/auth/register`,
    {
      method: 'POST',

      headers: {
        'Content-Type':
          'application/json',
      },

      body: JSON.stringify(
        userData
      ),
    }
  )


  const data =
    await response.json()


  if (!response.ok) {

    throw new Error(
      data.message ||
      'Registration failed'
    )

  }


  return data
}


// LOGIN

export const loginUser = async (
  userData
) => {

  const response = await fetch(
    `${API_URL}/auth/login`,
    {
      method: 'POST',

      headers: {
        'Content-Type':
          'application/json',
      },

      body: JSON.stringify(
        userData
      ),
    }
  )


  const data =
    await response.json()


  if (!response.ok) {

    throw new Error(
      data.message ||
      'Login failed'
    )

  }


  return data
}


// ========================================
// PROFILE
// ========================================

// GET PROFILE

export const getProfile = async () => {

  const response = await fetch(
    `${API_URL}/auth/profile`,
    {
      method: 'GET',

      headers:
        getAuthHeaders(),
    }
  )


  const data =
    await response.json()


  if (!response.ok) {

    throw new Error(
      data.message ||
      'Failed to fetch profile'
    )

  }


  return data
}


// UPDATE PROFILE

export const updateProfile = async (
  profileData
) => {

  const response = await fetch(
    `${API_URL}/auth/profile`,
    {
      method: 'PUT',

      headers:
        getAuthHeaders(),

      body: JSON.stringify(
        profileData
      ),
    }
  )


  const data =
    await response.json()


  if (!response.ok) {

    throw new Error(
      data.message ||
      'Failed to update profile'
    )

  }


  return data
}


// ========================================
// TASKS
// ========================================

// GET TASKS

export const getTasks = async () => {

  const response = await fetch(
    `${API_URL}/tasks`,
    {
      method: 'GET',

      headers:
        getAuthHeaders(),
    }
  )


  const data =
    await response.json()


  if (!response.ok) {

    throw new Error(
      data.message ||
      'Failed to fetch tasks'
    )

  }


  return data
}


// CREATE TASK

export const createTask = async (
  task
) => {

  const response = await fetch(
    `${API_URL}/tasks`,
    {
      method: 'POST',

      headers:
        getAuthHeaders(),

      body: JSON.stringify(task),
    }
  )


  const data =
    await response.json()


  if (!response.ok) {

    throw new Error(
      data.message ||
      'Failed to create task'
    )

  }


  return data
}


// UPDATE TASK

export const updateTask = async (
  id,
  task
) => {

  const response = await fetch(
    `${API_URL}/tasks/${id}`,
    {
      method: 'PUT',

      headers:
        getAuthHeaders(),

      body: JSON.stringify(task),
    }
  )


  const data =
    await response.json()


  if (!response.ok) {

    throw new Error(
      data.message ||
      'Failed to update task'
    )

  }


  return data
}


// DELETE TASK

export const deleteTask = async (
  id
) => {

  const response = await fetch(
    `${API_URL}/tasks/${id}`,
    {
      method: 'DELETE',

      headers:
        getAuthHeaders(),
    }
  )


  const data =
    await response.json()


  if (!response.ok) {

    throw new Error(
      data.message ||
      'Failed to delete task'
    )

  }


  return data
}


// ========================================
// NOTES
// ========================================

// GET NOTES

export const getNotes = async () => {

  const response = await fetch(
    `${API_URL}/notes`,
    {
      method: 'GET',

      headers:
        getAuthHeaders(),
    }
  )


  const data =
    await response.json()


  if (!response.ok) {

    throw new Error(
      data.message ||
      'Failed to fetch notes'
    )

  }


  return data
}


// CREATE NOTE

export const createNote = async (
  note
) => {

  const response = await fetch(
    `${API_URL}/notes`,
    {
      method: 'POST',

      headers:
        getAuthHeaders(),

      body: JSON.stringify(note),
    }
  )


  const data =
    await response.json()


  if (!response.ok) {

    throw new Error(
      data.message ||
      'Failed to create note'
    )

  }


  return data
}


// UPDATE NOTE

export const updateNote = async (
  id,
  note
) => {

  const response = await fetch(
    `${API_URL}/notes/${id}`,
    {
      method: 'PUT',

      headers:
        getAuthHeaders(),

      body: JSON.stringify(note),
    }
  )


  const data =
    await response.json()


  if (!response.ok) {

    throw new Error(
      data.message ||
      'Failed to update note'
    )

  }


  return data
}


// DELETE NOTE

export const deleteNote = async (
  id
) => {

  const response = await fetch(
    `${API_URL}/notes/${id}`,
    {
      method: 'DELETE',

      headers:
        getAuthHeaders(),
    }
  )


  const data =
    await response.json()


  if (!response.ok) {

    throw new Error(
      data.message ||
      'Failed to delete note'
    )

  }


  return data
}


// ========================================
// STUDY SESSIONS
// ========================================

// GET STUDY SESSIONS

export const getStudySessions =
  async () => {

    const response =
      await fetch(
        `${API_URL}/study`,
        {
          method: 'GET',

          headers:
            getAuthHeaders(),
        }
      )


    const data =
      await response.json()


    if (!response.ok) {

      throw new Error(
        data.message ||
        'Failed to fetch study sessions'
      )

    }


    return data
  }


// CREATE STUDY SESSION

export const createStudySession =
  async (session) => {

    const response =
      await fetch(
        `${API_URL}/study`,
        {
          method: 'POST',

          headers:
            getAuthHeaders(),

          body: JSON.stringify(
            session
          ),
        }
      )


    const data =
      await response.json()


    if (!response.ok) {

      throw new Error(
        data.message ||
        'Failed to save study session'
      )

    }


    return data
  }