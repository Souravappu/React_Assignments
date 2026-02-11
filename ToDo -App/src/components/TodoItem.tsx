import { useState } from 'react'
import type { Todo } from '../types/todo'

interface TodoItemProps {
  todo: Todo
  toggleTodo: (id: number) => void
  deleteTodo: (id: number) => void
  updateTodo: (id: number, newText: string) => void
}

const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  toggleTodo,
  deleteTodo,
  updateTodo,
}) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleSave = () => {
    const trimmed = editText.trim()
    if (!trimmed) return
    updateTodo(todo.id, trimmed)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditText(todo.text)
    setIsEditing(false)
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-main">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          className="todo-checkbox"
        />

        {isEditing ? (
          <input
            className="todo-edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            autoFocus
          />
        ) : (
          <span className="todo-text">{todo.text}</span>
        )}
      </div>

      <div className="todo-actions">
        {isEditing ? (
          <>
            <button className="btn secondary" onClick={handleCancel}>
              Cancel
            </button>
            <button className="btn primary" onClick={handleSave}>
              Save
            </button>
          </>
        ) : (
          <>
            <button
              className="icon-btn"
              title="Edit task"
              onClick={() => setIsEditing(true)}
            >
              ✏️
            </button>
            <button
              className="icon-btn danger"
              title="Delete task"
              onClick={() => deleteTodo(todo.id)}
            >
              🗑️
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default TodoItem

