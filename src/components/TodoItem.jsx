import { useState, useRef, useEffect } from "react";

const TodoItem = ({ todo, onEdit, onRemove, onToggle }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSave = () => {
    const trimmed = editText.trim();
    if (!trimmed) return;
    onEdit(todo.id, trimmed);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") handleCancel();
  };

  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      {isEditing ? (
        <div className="todo-edit-row">
          <input
            ref={inputRef}
            type="text"
            className="todo-edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button type="button" className="btn btn-save" onClick={handleSave}>
            Save
          </button>
          <button type="button" className="btn btn-cancel" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      ) : (
        <div className="todo-view-row">
          <label className="todo-label">
            <input
              type="checkbox"
              className="todo-checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo.id)}
            />
            <span className="todo-text">{todo.text}</span>
          </label>
          <div className="todo-actions">
            <button
              type="button"
              className="btn btn-edit"
              onClick={() => setIsEditing(true)}
              title="Edit"
            >
              ✎
            </button>
            <button
              type="button"
              className="btn btn-delete"
              onClick={() => onRemove(todo.id)}
              title="Delete"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </li>
  );
};

export default TodoItem;
