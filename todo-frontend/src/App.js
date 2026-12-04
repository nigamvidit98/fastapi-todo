import React, { useEffect, useState } from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import {
  getTodos,
  addTodo,
  deleteTodo,
  updateTodo,
} from "./Services/api";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      const data = await getTodos();
      setTodos(data);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load todos");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = async (task) => {
    try {
      const todo = await addTodo(task);
      setTodos((currentTodos) => [...currentTodos, todo]);
      setError("");
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add todo");
      return false;
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete todo");
    }
  };

  const handleUpdate = async (id, task) => {
    try {
      const updatedTodo = await updateTodo(id, task);
      setTodos((currentTodos) =>
        currentTodos.map((todo) => (todo.id === id ? updatedTodo : todo))
      );
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update todo");
    }
  };

  return (
    <div className="app-background">
      <main className="app-container">
        <header className="app-header">
          <span className="app-eyebrow">A little progress adds up</span>
          <h1>Make room for what matters.</h1>
          <p>Capture a task, take it one step at a time, and celebrate the progress.</p>
        </header>

        <section className="todo-card" aria-label="Todo list">
          {error && <div className="alert alert-danger" role="alert">{error}</div>}

          <AddTodo onAdd={handleAdd} />

          <div className="todo-list-heading">
            <h2>Your tasks</h2>
            <span className="todo-count">
              {todos.length} {todos.length === 1 ? "task" : "tasks"}
            </span>
          </div>

          {todos.length > 0 ? (
            <TodoList
              todos={todos}
              onDelete={handleDelete}
              onUpdate={handleUpdate}
            />
          ) : (
            <p className="empty-state">Nothing on the list yet. Add your first task above.</p>
          )}
        </section>

        <p className="app-footer">One task at a time is still moving forward.</p>
      </main>
    </div>
  );
}

export default App;
