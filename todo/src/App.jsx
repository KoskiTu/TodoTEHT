import './App.css'
import { useState, useEffect } from 'react' 
import axios from 'axios'
import Row from './Row.jsx'

const apiUrl = 'http://localhost:3001'

function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    axios.get(`${apiUrl}/tasks`)
      .then(response => {
        setTasks(response.data)
      })
      .catch(error => {
        alert(error.response?.data?.error?.message || error.message)
      })
  }, [])

  const addTask = (e) => {
    e.preventDefault()
    if (!task.trim()) return

    axios.post(`${apiUrl}/tasks`, { description: task })
      .then(response => {
        setTasks(currentTasks => [...currentTasks, response.data])
        setTask('')
      })
      .catch(error => {
        alert(error.response?.data?.error?.message || error.message)
      })
  }

  const deleteTask = (id) => {
    axios.delete(`${apiUrl}/tasks/${id}`)
      .then(() => {
        setTasks(currentTasks => currentTasks.filter(item => item.id !== id))
      })
      .catch(error => {
        alert(error.response?.data?.error?.message || error.message)
      })
  }

  return (
    <div id="container">
      <h3>Todos</h3>
      <form onSubmit={addTask}>
        <input 
          placeholder='Add new task'
          value={task}
          onChange={event => setTask(event.target.value)}
        />
      </form>

      <ul>
        {
          tasks.map(item => (
            <Row key={item.id} task={item} onDelete={deleteTask} />
          ))
        }
      </ul>
    </div>
  )
}

export default App