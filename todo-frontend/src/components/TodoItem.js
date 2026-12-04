import React from "react";

function TodoItem({ todo, onDelete, onUpdate }) {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      
      {/* ✅ Only show task (no ID) */}
      <span>
        {todo.task}
      </span>

      <div>
        <button
          className="btn btn-warning btn-sm me-2"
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
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(todo.id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;