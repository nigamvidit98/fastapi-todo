import React, { useState } from "react";

function AddTodo({ onAdd }) {
  const [task, setTask] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedTask = task.trim();
    if (!trimmedTask || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const added = await onAdd(trimmedTask);
      if (added) setTask("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="add-todo-form" onSubmit={handleSubmit}>
      <input
        id="todo-task"
        className="form-control todo-input"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
        aria-label="New task"
      />
      <button
        className="btn add-task-button"
        type="submit"
        disabled={!task.trim() || isSubmitting}
      >
        {isSubmitting ? "Adding..." : "Add task"}
      </button>
    </form>
  );
}

export default AddTodo;