import { useRef, useState } from 'react'

function Component() {
  // Controlled input state
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  // Uncontrolled input using ref
  const emailRef = useRef(null)

  // Used to focus the first input
  const nameInputRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()

    // Simple validation: name must not be empty
    if (!name.trim()) {
      setError('Name is required')
      // Focus the name input when validation fails
      nameInputRef.current?.focus()
      return
    }
    setError('')

    // Read uncontrolled value from ref
    const emailValue = emailRef.current ? emailRef.current.value : ''

    // Print both values to console
    console.log('Submitted values:')
    console.log('Name (controlled):', name)
    console.log('Email (uncontrolled):', emailValue)

    // Optional: clear controlled input
    setName('')
    // Optional: clear uncontrolled input
    if (emailRef.current) {
      emailRef.current.value = ''
    }
  }

  const focusNameInput = () => {
    nameInputRef.current?.focus()
  }

  return (
    <div style={{ maxWidth: 400, margin: '2rem auto', textAlign: 'left' }}>
      <h2>Forms Task</h2>

      <p>This example shows:</p>
      <ul>
        <li>Controlled component (`name` input)</li>
        <li>Uncontrolled component (`email` input with <code>useRef</code>)</li>
        <li>Form validation and focusing with <code>useRef</code></li>
      </ul>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '.25rem' }}>
            Name (controlled):
          </label>
          <input
            ref={nameInputRef}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            style={{ width: '100%', padding: '.5rem' }}
          />
          {error && (
            <span style={{ color: 'red', fontSize: '.875rem' }}>{error}</span>
          )}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '.25rem' }}>
            Email (uncontrolled with useRef):
          </label>
          <input
            ref={emailRef}
            type="email"
            placeholder="Enter your email"
            style={{ width: '100%', padding: '.5rem' }}
          />
        </div>

        <button type="submit" style={{ marginRight: '0.5rem' }}>
          Submit
        </button>
        <button type="button" onClick={focusNameInput}>
          Focus Name Input
        </button>
      </form>
    </div>
  )
}

export default Component

