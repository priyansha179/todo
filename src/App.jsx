import { useState } from "react";
import "./App.css";

// ─── TaskInput ────────────────────────────────────────────────────────────────
// Controlled input + Add button. Calls onAdd when the user submits a non-empty task.
function TaskInput({ onAdd }) {
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (!trimmed) return; // Ignore empty submissions
    onAdd(trimmed);
    setValue(""); // Clear the field after adding
  };

  // Allow Enter key to submit
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="task-input-row">
      <input
        className="task-input"
        type="text"
        placeholder="What needs to be done?"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        aria-label="New task"
        maxLength={120}
      />
      <button className="add-btn" onClick={handleSubmit} aria-label="Add task">
        <span className="add-btn-icon">+</span>
        <span className="add-btn-label">Add</span>
      </button>
    </div>
  );
}

// ─── TaskItem ─────────────────────────────────────────────────────────────────
// Renders a single task row with a checkbox, label, and delete button.
function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      {/* Custom checkbox */}
      <button
        className="check-btn"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
      >
        {task.completed && (
          // Simple SVG checkmark inside the circle
          <svg
            viewBox="0 0 12 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 5L4.5 8.5L11 1"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      {/* Task label */}
      <span className="task-label">{task.text}</span>

      {/* Delete button */}
      <button
        className="delete-btn"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
      >
        ×
      </button>
    </li>
  );
}

// ─── TaskStats ────────────────────────────────────────────────────────────────
// Displays a summary pill row: total, completed, remaining.
function TaskStats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const remaining = total - completed;

  return (
    <div className="stats-row">
      <span className="stat-pill stat-total">
        <strong>{total}</strong> task{total !== 1 ? "s" : ""}
      </span>
      <span className="stat-pill stat-done">
        <strong>{completed}</strong> done
      </span>
      <span className="stat-pill stat-left">
        <strong>{remaining}</strong> left
      </span>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
// Root component. Owns the tasks state and passes handlers down to children.
function App() {
  // Each task: { id: number, text: string, completed: boolean }
  const [tasks, setTasks] = useState([
    { id: 1, text: "Build something awesome 🚀", completed: false },
    { id: 2, text: "Review pull requests", completed: true },
  ]);

  // Unique ID counter — simple and stable for a local app
  const [nextId, setNextId] = useState(3);

  // ── Handlers ──────────────────────────────────────────────────────────────

  const handleAdd = (text) => {
    setTasks((prev) => [...prev, { id: nextId, text, completed: false }]);
    setNextId((n) => n + 1);
  };

  const handleToggle = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    // Full-screen gradient background
    <div className="app-bg">
      {/* Decorative blurred blobs for depth */}
      <div className="blob blob-1" aria-hidden="true" />
      <div className="blob blob-2" aria-hidden="true" />
      <div className="blob blob-3" aria-hidden="true" />

      {/* Main glass card */}
      <main className="glass-card">
        {/* Header */}
        <header className="card-header">
          <div className="header-icon" aria-hidden="true">
            ✦
          </div>
          <h1 className="card-title">My Tasks</h1>
          <p className="card-subtitle">Stay focused, get things done.</p>
        </header>

        {/* Input row */}
        <TaskInput onAdd={handleAdd} />

        {/* Stats summary */}
        {tasks.length > 0 && <TaskStats tasks={tasks} />}

        {/* Task list */}
        {tasks.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">🎉</span>
            <p>All clear! Add a task above to get started.</p>
          </div>
        ) : (
          <ul className="task-list" aria-label="Task list">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

export default App;
