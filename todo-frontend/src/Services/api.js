const API_URL = "/api";

const readResponse = async (res) => {
  if (!res.ok) {
    const body = await res.text();
    throw new Error(body || `Request failed with status ${res.status}`);
  }

  return res.json();
};

export const getTodos = async () => {
  const res = await fetch(`${API_URL}/todos`);
  const data = await readResponse(res);

  if (!Array.isArray(data)) {
    throw new Error("Invalid response while loading todos");
  }

  return data;
};

export const addTodo = async (task) => {
  const res = await fetch(`${API_URL}/todos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ task }),
  });
  return readResponse(res);
};

export const deleteTodo = async (id) => {
  const res = await fetch(`${API_URL}/todos/${id}`, {
    method: "DELETE",
  });
  return readResponse(res);
};

export const updateTodo = async (id, task) => {
  const res = await fetch(`${API_URL}/todos/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ task }),
  });
  return readResponse(res);
};