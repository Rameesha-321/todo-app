
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("todos")) || [];
    return saved.map((todo) =>
      typeof todo === "string"
        ? { text: todo, completed: false }
        : todo
    );
  });
  const [editIndex, setEditIndex] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo() {
    if (!task.trim()) return;

    if (editIndex !== null) {
      setTodos(todos.map((todo, index) =>
        index === editIndex ? { ...todo, text: task.trim() } : todo
      ));
      setEditIndex(null);
    } else {
      setTodos([...todos, { text: task.trim(), completed: false }]);
    }

    setTask("");
  }

  function deleteTodo(index) {
    setTodos(todos.filter((_, i) => i !== index));
    if (editIndex === index) {
      setEditIndex(null);
      setTask("");
    }
  }

  function editTodo(index) {
    setTask(todos[index].text);
    setEditIndex(index);
  }

  function toggleTodo(index) {
    setTodos(todos.map((todo, i) =>
      i === index ? { ...todo, completed: !todo.completed } : todo
    ));
  }

  function clearCompleted() {
    setTodos(todos.filter((todo) => !todo.completed));
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const remaining = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="container">
      <h1>My Todo App</h1>
      <p className="subtitle">Organize your day, one task at a time!</p>

      <div className="input-area">
        <input
          type="text"
          placeholder="Enter your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
        />
        <button onClick={addTodo}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <div className="filters">
        {["all", "active", "completed"].map((item) => (
          <button
            key={item}
            className={filter === item ? "selected" : ""}
            onClick={() => setFilter(item)}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>

      <ul>
        {filteredTodos.map((todo) => {
          const index = todos.indexOf(todo);

          return (
            <li key={index} className={todo.completed ? "done" : ""}>
              <span onClick={() => toggleTodo(index)}>
                {todo.completed ? "✅" : "⬜"} {todo.text}
              </span>
              <div className="actions">
                <button className="edit-btn" onClick={() => editTodo(index)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => deleteTodo(index)}>
                  Delete
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {filteredTodos.length === 0 && (
        <p className="empty">No tasks here!</p>
      )}

      <div className="footer">
        <span>{remaining} tasks remaining</span>
        <button className="clear-btn" onClick={clearCompleted}>
          Clear Completed
        </button>
      </div>
    </div>
  );
}

export default App;
