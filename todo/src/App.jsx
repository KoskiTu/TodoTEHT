import { useState, useEffect } from 'react'
import { useUser } from './context/useUser.js'
import axios from 'axios'
import Row from './components/Row'
import './App.css'

const apiUrl = 'http://localhost:3001'

function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])
  const { user } = useUser()

  useEffect(() => {
    axios.get(`${apiUrl}/tasks`)
      .then(response => {
        setTasks(response.data)
      })
      .catch(error => {
        alert(error.response?.data?.error || error.message)
      })
  }, [])

  const addTask = (e) => {
    e.preventDefault()
    if (!user?.token) {
      alert('You must be logged in to add tasks.')
      return
    }

    const headers = { headers: { Authorization: `Bearer ${user.token}` } }
    const newTask = { description: task }

    axios.post(`${apiUrl}/tasks`, { task: newTask }, headers)
      .then(response => {
        setTasks(currentTasks => [...currentTasks, response.data])
        setTask('')
      })
      .catch(error => {
        alert(error.response?.data?.error || error.message)
      })
  }

  const deleteTask = (deleted) => {
    if (!user?.token) {
      alert('You must be logged in to delete tasks.')
      return
    }

    const headers = { headers: { Authorization: `Bearer ${user.token}` } }

    axios.delete(`${apiUrl}/tasks/${deleted}`, headers)
      .then(() => {
        setTasks(currentTasks => currentTasks.filter(item => item.id !== deleted))
      })
      .catch(error => {
        alert(error.response?.data?.error || error.message)
      })
  }

  return (
    <div id="container">
      <h3>Todos</h3>
      <form onSubmit={addTask}>
        <input 
          placeholder='Add new task' 
          value={task}
          onChange={e => setTask(e.target.value)}
        />
      </form>
      <ul>
        {tasks.map(task => (
          <Row key={task.id} task={task} onDelete={deleteTask} />
        ))}
      </ul>
    </div>
  )
}

export default App