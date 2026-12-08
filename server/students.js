
const express = require('express')
const router = express.Router()
const db = require('./db')

// GET - Display all students
router.get('/', (req, res) => {
  db.query('SELECT * FROM students ORDER BY id DESC', (err, result) => {
    if (err) {
      return res.status(500).json({ message: err.message })
    }
    res.json(result)
  })
})

// POST - Add student
router.post('/', (req, res) => {
  const { name, age, email, city } = req.body

  if (!name || !age || !email || !city || Number(age) <= 0) {
    return res.status(400).json({ message: 'Enter valid student details' })
  }

  const sql = 'INSERT INTO students (name, age, email, city) VALUES (?, ?, ?, ?)'

  db.query(sql, [name, age, email, city], (err, result) => {
    if (err) {
      return res.status(500).json({ message: err.message })
    }
    res.status(201).json({
      message: 'Student added successfully',
      id: result.insertId
    })
  })
})

// PUT - Update student
router.put('/:id', (req, res) => {
  const { name, age, email, city } = req.body
  const sql = 'UPDATE students SET name=?, age=?, email=?, city=? WHERE id=?'

  db.query(sql, [name, age, email, city, req.params.id], (err, result) => {
    if (err) {
      return res.status(500).json({ message: err.message })
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Student not found' })
    }
    res.json({ message: 'Student updated successfully' })
  })
})

// DELETE - Delete student
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM students WHERE id=?', [req.params.id], (err, result) => {
    if (err) {
      return res.status(500).json({ message: err.message })
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Student not found' })
    }
    res.json({ message: 'Student deleted successfully' })
  })
})

module.exports = router
