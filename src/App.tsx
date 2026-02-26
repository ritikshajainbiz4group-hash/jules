import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import './App.css'

interface Task {
  id: number
  title: string
  is_completed: boolean
  created_at: string
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (supabase) {
      fetchTasks()
    } else {
      setLoading(false)
      setError('Supabase configuration is missing. Please check your .env file.')
    }
  }, [])

  async function fetchTasks() {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      if (data) setTasks(data)
    } catch (error) {
      console.error('Error fetching tasks:', error)
      setError('Failed to fetch tasks. Make sure your database is set up correctly.')
    } finally {
      setLoading(false)
    }
  }

  async function addTask(e: React.FormEvent) {
    e.preventDefault()
    if (!newTaskTitle.trim() || !supabase) return

    try {
      const { data, error } = await supabase
        .from('tasks')
        .insert([{ title: newTaskTitle, is_completed: false }])
        .select()

      if (error) throw error
      if (data) {
        setTasks([data[0], ...tasks])
        setNewTaskTitle('')
      }
    } catch (error) {
      console.error('Error adding task:', error)
      alert('Error adding task. See console for details.')
    }
  }

  async function toggleTask(task: Task) {
    if (!supabase) return
    try {
      const { error } = await supabase
        .from('tasks')
        .update({ is_completed: !task.is_completed })
        .eq('id', task.id)

      if (error) throw error

      setTasks(tasks.map((t) =>
        t.id === task.id ? { ...t, is_completed: !t.is_completed } : t
      ))
    } catch (error) {
      console.error('Error updating task:', error)
    }
  }

  async function deleteTask(id: number) {
    if (!supabase) return
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id)

      if (error) throw error

      setTasks(tasks.filter((t) => t.id !== id))
    } catch (error) {
      console.error('Error deleting task:', error)
    }
  }

  return (
    <div className="container">
      <h1>Supabase Task Manager</h1>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={addTask} className="add-task">
         <input
           type="text"
           placeholder="Add a new task..."
           value={newTaskTitle}
           onChange={(e) => setNewTaskTitle(e.target.value)}
           disabled={!supabase}
         />
         <button type="submit" disabled={!supabase}>Add</button>
      </form>

      {loading ? (
        <p>Loading tasks...</p>
      ) : (
        <ul className="task-list">
          {!supabase ? (
             <p className="empty-state">Please configure Supabase to start managing tasks.</p>
          ) : tasks.length === 0 ? (
            <p className="empty-state">No tasks found. Add one above!</p>
          ) : (
            tasks.map((task) => (
              <li key={task.id} className="task-item">
                <span
                  className={task.is_completed ? 'completed' : ''}
                  onClick={() => toggleTask(task)}
                >
                  {task.title}
                </span>
                <div className="actions">
                  <button onClick={() => toggleTask(task)} className="toggle-btn">
                    {task.is_completed ? 'Undo' : 'Done'}
                  </button>
                  <button onClick={() => deleteTask(task.id)} className="delete-btn">
                    Delete
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  )
}

export default App
