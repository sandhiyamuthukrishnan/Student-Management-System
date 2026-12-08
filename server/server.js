
const express = require('express')
const cors = require('cors')
const db = require('./db')
const studentRoutes = require('./students')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Main backend route
app.get('/', (req, res) => {
  res.send('Student Management System Backend is Running!')
})

// Direct API test route
app.get('/api/check', (req, res) => {
  res.send('API Check Successful!')
})

// Student API routes
app.use('/api/students', studentRoutes)

// Server
const PORT = 5000

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
