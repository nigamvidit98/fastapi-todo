import React from "react";

function TodoItem({ todo, onDelete, onUpdate }) {
  return (
    <li className="list-group-item todo-item">
      <span className="todo-task">{todo.task}</span>

      <div className="todo-actions">
        <button
          className="btn btn-sm update-button"
          onClick={() => {
            const newTask = prompt("Update task:", todo.task);
            if (newTask && newTask.trim() !== "") {
              onUpdate(todo.id, newTask);
            }
          }}
        >
          Update
        </button>

        <button
          className="btn btn-sm delete-button"
          onClick={() => onDelete(todo.id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;