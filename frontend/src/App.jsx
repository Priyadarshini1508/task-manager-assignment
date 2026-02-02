import { useState, useEffect } from 'react'
import axios from 'axios'
import './index.css' // Import our styling

function App() {
  // State variables
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const API_URL = 'http://localhost:5000/tasks'

  // 1. Fetch Tasks on Load
  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL)
      setTasks(response.data)
      setIsLoading(false)
    } catch (err) {
      setError('Failed to connect to the server.')
      setIsLoading(false)
    }
  }

  // 2. Add a New Task
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim()) return

    try {
      const response = await axios.post(API_URL, {
        title: title,
        description: desc
      })
      // Add the new task to the list immediately
      setTasks([...tasks, response.data])
      // Clear inputs
      setTitle('')
      setDesc('')
      setError(null)
    } catch (err) {
      setError('Error adding task.')
    }
  }

  // 3. Toggle Task Completion
  const toggleTask = async (id, currentStatus) => {
    const newStatus = currentStatus === 'completed' ? 'pending' : 'completed'

    try {
      // Optimistic UI Update (Update screen instantly before server replies)
      setTasks(tasks.map(task =>
        task.id === id ? { ...task, status: newStatus } : task
      ))

      await axios.put(`${API_URL}/${id}`, { status: newStatus })
    } catch (err) {
      setError('Error updating task.')
      fetchTasks() // Revert changes if server fails
    }
  }

  // 4. Delete a Task
  const deleteTask = async (id) => {
    try {
      // Remove from screen instantly
      setTasks(tasks.filter(task => task.id !== id))
      await axios.delete(`${API_URL}/${id}`)
    } catch (err) {
      setError('Error deleting task.')
      fetchTasks() // Revert if fails
    }
  }

  return (
    <div className="app-container">
      <h1>Task Manager</h1>

      {/* Input Form */}
      <form className="task-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <input
            type="text"
            placeholder="Task Title (Required)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="input-group">
          <input
            type="text"
            placeholder="Description (Optional)"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
        </div>
        <button type="submit" className="btn-add">Add Task</button>
      </form>

      {/* Error Message */}
      {error && <p style={{color: 'red', textAlign: 'center'}}>{error}</p>}

      {/* Loading State */}
      {isLoading ? (
        <p className="loading">Loading tasks...</p>
      ) : (
        <div className="task-list">
          {tasks.length === 0 ? (
            <p className="empty-state">No tasks yet. Add one above!</p>
          ) : (
            tasks.map(task => (
              <div key={task.id} className={`task-card ${task.status}`}>
                <div className="task-info">
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>
                </div>
                <div className="actions">
                  <button
                    className="btn-check"
                    onClick={() => toggleTask(task.id, task.status)}
                  >
                    {task.status === 'completed' ? 'Undo' : 'Done'}
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}

export default App