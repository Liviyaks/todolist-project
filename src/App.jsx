import { useReducer, useMemo, useCallback, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";
import "./App.css";

const STORAGE_KEY = "todolist-todos";

const loadTodos = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveTodos = (todos) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};

const todoReducer = (state, action) => {
  let next;

  switch (action.type) {
    case "ADD":
      next = [
        ...state,
        { id: crypto.randomUUID(), text: action.text, completed: false },
      ];
      break;
    case "EDIT":
      next = state.map((todo) =>
        todo.id === action.id ? { ...todo, text: action.text } : todo,
      );
      break;
    case "REMOVE":
      next = state.filter((todo) => todo.id !== action.id);
      break;
    case "TOGGLE":
      next = state.map((todo) =>
        todo.id === action.id ? { ...todo, completed: !todo.completed } : todo,
      );
      break;
    case "CLEAR_COMPLETED":
      next = state.filter((todo) => !todo.completed);
      break;
    default:
      return state;
  }

  saveTodos(next);
  return next;
};

const App = () => {
  const [todos, dispatch] = useReducer(todoReducer, null, loadTodos);
  const [filter, setFilter] = useState("all");

  const handleAdd = useCallback((text) => {
    dispatch({ type: "ADD", text });
  }, []);

  const handleEdit = useCallback((id, text) => {
    dispatch({ type: "EDIT", id, text });
  }, []);

  const handleRemove = useCallback((id) => {
    dispatch({ type: "REMOVE", id });
  }, []);

  const handleToggle = useCallback((id) => {
    dispatch({ type: "TOGGLE", id });
  }, []);

  const handleFilterChange = useCallback((value) => {
    if (value === "clear-completed") {
      dispatch({ type: "CLEAR_COMPLETED" });
      return;
    }
    setFilter(value);
  }, []);

  const filteredTodos = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.completed);
    if (filter === "completed") return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const counts = useMemo(
    () => ({
      active: todos.filter((t) => !t.completed).length,
      completed: todos.filter((t) => t.completed).length,
    }),
    [todos],
  );

  return (
    <div className="app">
      <h1 className="app-title">Todo List</h1>
      <div className="todo-container">
        <TodoForm onAdd={handleAdd} />
        <TodoList
          todos={filteredTodos}
          onEdit={handleEdit}
          onRemove={handleRemove}
          onToggle={handleToggle}
        />
        {todos.length > 0 && (
          <TodoFilter
            filter={filter}
            onFilterChange={handleFilterChange}
            counts={counts}
          />
        )}
      </div>
    </div>
  );
};

export default App;
