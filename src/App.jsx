import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  // Add Todo
  const addTodo = () => {
    if (task.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  };

  // Delete Todo
  const deleteTodo = (id) => {
    const updatedTodos = todos.filter(
      (todo) => todo.id !== id
    );

    setTodos(updatedTodos);
  };

  // Toggle Complete
  const toggleComplete = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id
        ? {
            ...todo,
            completed: !todo.completed,
          }
        : todo
    );

    setTodos(updatedTodos);
  };

  // Clear Completed
  const clearCompleted = () => {
    const activeTodos = todos.filter(
      (todo) => !todo.completed
    );

    setTodos(activeTodos);
  };

  // Filter Logic
  const filteredTodos = todos.filter((todo) => {

    if (filter === "active") {
      return !todo.completed;
    }

    if (filter === "completed") {
      return todo.completed;
    }

    return true;
  });

  // Counts
  const totalTasks = todos.length;

  const activeTasks = todos.filter(
    (todo) => !todo.completed
  ).length;

  const completedTasks = todos.filter(
    (todo) => todo.completed
  ).length;

  return (
    <div className="app">

      <div className="todo-container">

        {/* Title */}
        <h1 className="title">
          ✨ My Todos
        </h1>

        {/* Subtitle */}
        <p className="subtitle">
          Stay focused. Get things done.
        </p>

        {/* Stats */}
        <div className="stats-container">

          <div className="stat-box">
            Total: <span>{totalTasks}</span>
          </div>

          <div className="stat-box">
            Active: <span>{activeTasks}</span>
          </div>

          <div className="stat-box">
            Done: <span>{completedTasks}</span>
          </div>

        </div>

        {/* Form */}
        <div className="todo-form">

          <input
            type="text"
            placeholder="What needs to be done?"
            value={task}
            onChange={(e) =>
              setTask(e.target.value)
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addTodo();
              }
            }}
          />

          <button onClick={addTodo}>
            + Add
          </button>

        </div>

        {/* Filter Buttons */}
        <div className="filter-buttons">

          <button
            className={
              filter === "all"
                ? "active-filter"
                : ""
            }
            onClick={() =>
              setFilter("all")
            }
          >
            All
          </button>

          <button
            className={
              filter === "active"
                ? "active-filter"
                : ""
            }
            onClick={() =>
              setFilter("active")
            }
          >
            Active
          </button>

          <button
            className={
              filter === "completed"
                ? "active-filter"
                : ""
            }
            onClick={() =>
              setFilter("completed")
            }
          >
            Completed
          </button>

        </div>

        {/* Todo List */}
        <div className="todo-list">

          {filteredTodos.length === 0 ? (

            <p className="empty-msg">
              No tasks found
            </p>

          ) : (

            filteredTodos.map((todo) => (

              <div
                className={`todo-item ${
                  todo.completed
                    ? "completed"
                    : ""
                }`}
                key={todo.id}
              >

                {/* Task Text */}
                <span>
                  {todo.text}
                </span>

                {/* Buttons */}
                <div className="task-buttons">

                  <button
                    className="complete-btn"
                    onClick={() =>
                      toggleComplete(todo.id)
                    }
                  >
                    {todo.completed
                      ? "Undo"
                      : "Complete"}
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteTodo(todo.id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>
            ))
          )}

        </div>

        {/* Clear Completed */}
        {completedTasks > 0 && (

          <button
            className="clear-btn"
            onClick={clearCompleted}
          >
            Clear Completed Tasks
          </button>

        )}

      </div>

    </div>
  );
}

export default App;