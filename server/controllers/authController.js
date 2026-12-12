const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

const generateToken = (userId) =>
  jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' })

// Never send the password back to the browser
const publicUser = (user) => ({ id: user._id, name: user.name, email: user.email })

const fail = (res, error, message) => {
  console.error(error)
  res.status(500).json({ message })
}

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required.' })
    }
    if (await User.findOne({ email })) {
      return res.status(400).json({ message: 'User already exists.' })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await User.create({ name, email, password: hashedPassword })

    res.status(201).json({
      message: 'Registration successful.',
      token: generateToken(user._id),
      user: publicUser(user),
    })
  } catch (error) {
    fail(res, error, 'Server error during registration.')
  }
}

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' })
    }

    const user = await User.findOne({ email })
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password.' })
    }

    res.json({
      message: 'Login successful.',
      token: generateToken(user._id),
      user: publicUser(user),
    })
  } catch (error) {
    fail(res, error, 'Server error during login.')
  }
}

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password')
    if (!user) return res.status(404).json({ message: 'User not found.' })
    res.json({ user })
  } catch (error) {
    fail(res, error, 'Unable to fetch profile.')
  }
}

const updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body
    const user = await User.findById(req.user.userId)
    if (!user) return res.status(404).json({ message: 'User not found.' })

    if (name) user.name = name
    if (email) {
      if (await User.findOne({ email, _id: { $ne: user._id } })) {
        return res.status(400).json({ message: 'Email is already in use.' })
      }
      user.email = email
    }

    await user.save()
    res.json({ message: 'Profile updated successfully.', user: publicUser(user) })
  } catch (error) {
    fail(res, error, 'Unable to update profile.')
  }
}

module.exports = { registerUser, loginUser, getProfile, updateProfile }
