import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import App from "./App";
import { addTodo, deleteTodo, getTodos } from "./Services/api";

jest.mock("./Services/api");

beforeEach(() => {
  jest.resetAllMocks();
});

test("shows a newly added todo after one successful request", async () => {
  getTodos.mockResolvedValue([]);
  addTodo.mockResolvedValue({ id: "new-id", task: "Buy milk" });

  render(<App />);
  await screen.findByText("Nothing on the list yet. Add your first task above.");
  fireEvent.change(screen.getByPlaceholderText("Enter task"), {
    target: { value: "Buy milk" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Add task" }));

  expect(await screen.findByText("Buy milk")).toBeInTheDocument();
  expect(addTodo).toHaveBeenCalledTimes(1);
});

test("removes a todo after one successful delete request", async () => {
  getTodos.mockResolvedValue([{ id: "todo-id", task: "Clean desk" }]);
  deleteTodo.mockResolvedValue({ message: "Deleted successfully" });

  render(<App />);
  fireEvent.click(await screen.findByRole("button", { name: "Delete" }));

  await waitFor(() => {
    expect(screen.queryByText("Clean desk")).not.toBeInTheDocument();
  });
  expect(deleteTodo).toHaveBeenCalledTimes(1);
});
