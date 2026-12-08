
import { useEffect, useState } from 'react'
import './App.css'

const API = 'http://localhost:5000/api/students'

function App() {
  const [students, setStudents] = useState([])
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
    city: ''
  })
  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // GET - Load students
  const fetchStudents = async () => {
    try {
      const response = await fetch(API)
      if (!response.ok) throw new Error('Unable to load students')
      const data = await response.json()
      setStudents(data)
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // POST / PUT - Save student
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const url = editId ? `${API}/${editId}` : API
      const method = editId ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          age: Number(formData.age)
        })
      })

      const result = await response.json()
      if (!response.ok) throw new Error(result.message || 'Operation failed')

      setFormData({ name: '', age: '', email: '', city: '' })
      setEditId(null)
      await fetchStudents()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Edit student
  const handleEdit = (student) => {
    setEditId(student.id)
    setFormData({
      name: student.name,
      age: student.age,
      email: student.email,
      city: student.city
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // DELETE - Remove student
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) {
      return
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: 'DELETE'
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || 'Delete failed')
      await fetchStudents()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleCancel = () => {
    setEditId(null)
    setFormData({ name: '', age: '', email: '', city: '' })
    setError('')
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Student Management System</h1>
        <p>Manage student records easily</p>
      </header>

      <main className="container">
        <section className="form-card">
          <h2>{editId ? 'Update Student' : 'Add New Student'}</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Student Name :</label>
              <input
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Age :</label>
              <input
                type="number"
                name="age"
                placeholder="Enter your age"
                min="1"
                value={formData.age}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email :</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>City :</label>
              <input
                name="city"
                placeholder="Enter your city"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" disabled={loading}>
                {loading ? 'Saving...' : editId ? 'Update Student' : 'Add Student'}
              </button>

              {editId && (
                <button type="button" className="cancel-btn" onClick={handleCancel}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {error && <p className="error">{error}</p>}

        <section className="table-card">
          <h2>Student Details</h2>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Age</th>
                  <th>Email</th>
                  <th>City</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {students.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty">
                      No student records found
                    </td>
                  </tr>
                ) : (
                  students.map((student) => (
                    <tr key={student.id}>
                      <td>{student.name}</td>
                      <td>{student.age}</td>
                      <td>{student.email}</td>
                      <td>{student.city}</td>
                      <td className="actions">
                        <button onClick={() => handleEdit(student)}>
                          Edit
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(student.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
