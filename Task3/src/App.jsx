import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [error, setError] = useState(null)

  useEffect(() => {
    // When count is 0, we don't fetch any user
    if (count === 0) {
      setUser(null)
      setStatus('idle')
      setError(null)
      return
    }

    const controller = new AbortController()
    const fetchUser = async () => {
      try {
        setStatus('loading')
        setError(null)

        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${count}`,
          {
            signal: controller.signal,
          }
        )

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const data = await response.json()
        setUser(data)
        setStatus('success')
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(err.message || 'Something went wrong')
        setStatus('error')
        setUser(null)
      }
    }

    fetchUser()

    // Cleanup if the component unmounts or count changes quickly
    return () => controller.abort()
  }, [count])

  const handleIncrement = () => {
    // API has users 1–10 only
    setCount((prev) => (prev < 10 ? prev + 1 : prev))
  }

  const handleDecrement = () => {
    setCount((prev) => (prev > 0 ? prev - 1 : prev))
  }

  return (
    <div className="app">
      <h1>Counter + User Info</h1>

      <div className="counter">
        <button onClick={handleDecrement} disabled={count === 0}>
          -
        </button>
        <span className="count-value">{count}</span>
        <button onClick={handleIncrement} disabled={count === 10}>
          +
        </button>
      </div>
      <p className="hint">
        Change the count to load user&nbsp;
        <code>https://jsonplaceholder.typicode.com/users/{'{count}'}</code>
        &nbsp;(IDs 1–10).
      </p>

      <div className="user-panel">
        {status === 'idle' && <p>Increase the counter to fetch a user.</p>}
        {status === 'loading' && <p className="loading">Loading user...</p>}
        {status === 'error' && <p className="error">Error: {error}</p>}
        {status === 'success' && user && (
          <div className="user-card">
            <h2>{user.name}</h2>
            <p>
              <strong>Username:</strong> {user.username}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Phone:</strong> {user.phone}
            </p>
            <p>
              <strong>Website:</strong> {user.website}
            </p>
            {user.address && (
              <p>
                <strong>City:</strong> {user.address.city}
              </p>
            )}
            {user.company && (
              <p>
                <strong>Company:</strong> {user.company.name}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
