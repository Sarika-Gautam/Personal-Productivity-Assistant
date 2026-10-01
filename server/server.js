require('dotenv').config()

const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const authRoutes = require('./routes/authRoutes')
const taskRoutes = require('./routes/taskRoutes')
const noteRoutes = require('./routes/noteRoutes')
const studyRoutes = require('./routes/studyRoutes')
const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use('/api/study', studyRoutes)
// Routes
app.use('/api/tasks', taskRoutes)
app.use('/api/notes', noteRoutes)
app.use('/api/auth', authRoutes)
// Test route
app.get('/', (req, res) => {
  res.json({
    message: 'Productivity Assistant API is running',
  })
})

// MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully')
  })
  .catch((error) => {
    console.log(
      'MongoDB connection failed:',
      error.message
    )
  })

// Server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})