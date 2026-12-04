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
    <div className="container mt-5">
      <h2 className="text-center">Todo App</h2>

      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      <AddTodo onAdd={handleAdd} />

      <TodoList
        todos={todos}
        onDelete={handleDelete}
        onUpdate={handleUpdate}
      />
    </div>
  );
}

export default App;
