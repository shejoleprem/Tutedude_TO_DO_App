import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // Add Task
  const handleAddTodo = () => {
    if (task.trim() === "") {
      alert("Please enter a task!");
    } else {
      setTodos([...todos, { title: task, completed: false }]);
      alert("Task added successfully!");
      setTask("");
    }
  };

  // Toggle Complete
  const handleToggleComplete = (index) => {
    const updatedTodos = [...todos];
    updatedTodos[index].completed = !updatedTodos[index].completed;
    setTodos(updatedTodos);
  };

  // Remove Task
  const handleRemoveTodo = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };

  return (
    <div className="app-container">
      <h1>Personal To-Do App</h1>

      <div className="input-container">
        <input
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={handleAddTodo}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo, index) => (
          <li key={index} className={todo.completed ? "completed" : ""}>
            <div className="todo-content">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggleComplete(index)}
              />
              <span>{todo.title}</span>
            </div>
            <button className="delete-btn" onClick={() => handleRemoveTodo(index)}>
              ✖
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
