import { useState } from 'react'

function Counter() {
  // State variable "count" with initial value 0
  const [count, setCount] = useState(0)

  // Increase the count by 1
  const handleIncrement = () => {
    setCount(count + 1)
  }

  // Decrease the count by 1 but don't go below 0
  const handleDecrement = () => {
    if (count > 0) {
      setCount(count - 1)
    }
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
      <h2>Simple Counter</h2>
      <p style={{ fontSize: '2rem', margin: '1rem 0' }}>{count}</p>
      <button onClick={handleIncrement} style={{ marginRight: '1rem' }}>
        Increment
      </button>
      <button onClick={handleDecrement} disabled={count === 0}>
        Decrement
      </button>
    </div>
  )
}

export default Counter

