

import { useState } from 'react'

function App() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [tasks, setTasks] = useState([])
  const [projects, setProjects] = useState([])
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    setError('')
    setLoading(true)

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/login/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: username,
            password: password,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Invalid username or password')
        setLoading(false)
        return
      }

      localStorage.setItem('token', data.token)
      setIsLoggedIn(true)

      const token = data.token

      const taskResponse = await fetch(
        'http://127.0.0.1:8000/api/my-tasks/',
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      )

      if (!taskResponse.ok) {
        setError('Could not load your tasks')
        setLoading(false)
        return
      }

      const taskData = await taskResponse.json()
      setTasks(taskData)
      const projectResponse = await fetch(
  'http://127.0.0.1:8000/api/projects/',
  {
    headers: {
      Authorization: `Token ${token}`,
    },
  }
)

      const projectData = await projectResponse.json()

      setProjects(projectData)

      setLoading(false)
    } catch (error) {
      console.error(error)
      setError('Unable to connect to the server')
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setIsLoggedIn(false)
    setTasks([])
    setUsername('')
    setPassword('')
    setError('')
  }

  return (
    <div>
      <h1>Intelligent Team Management System</h1>

      {!isLoggedIn && (
        <>
          <h2>Login</h2>

          <div>
            <label>Username</label>
            <br />

            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
            />
          </div>

          <br />

          <div>
            <label>Password</label>
            <br />

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>

          <br />

          <button
            type="button"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

          {error && (
            <p>{error}</p>
          )}
        </>
      )}

      {isLoggedIn && (
        <>
          <h2>Dashboard</h2>

          <p>
            Welcome, <strong>{username}</strong>!
          </p>

          <button
            type="button"
            onClick={handleLogout}
          >
            Logout
          </button>

          <hr />
          <h2>Projects</h2>

{projects.length === 0 ? (
  <p>No projects available.</p>
) : (
  projects.map((project) => (
    <div key={project.id}>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <p>Status: {project.status}</p>
    </div>
  ))
)}

          <h2>My Tasks</h2>

          {tasks.length === 0 ? (
            <p>No tasks assigned yet.</p>
          ) : (
            tasks.map((task) => (
              <div key={task.id}>
                <h3>{task.title}</h3>

                <p>
                  {task.description}
                </p>

                <p>
                  <strong>Status:</strong> {task.status}
                </p>

                <p>
                  <strong>Priority:</strong> {task.priority}
                </p>

                {task.deadline && (
                  <p>
                    <strong>Deadline:</strong> {task.deadline}
                  </p>
                )}

                <hr />
              </div>
            ))
          )}
        </>
      )}
    </div>
  )
}

export default App

