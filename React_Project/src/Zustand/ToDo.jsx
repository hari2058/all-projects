import { useState } from "react";
import { TodoStore } from "./TodoStore";

function ToDo() {
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const myTodoStore = TodoStore();

  const handleAddTodo = () => {
    if (title.trim() === "") return;
    myTodoStore.addTodo(title);
    setTitle("");
  };

  const handleDeleteTodo = (id) => {
    myTodoStore.deleteTodo(id);
  };

  const handleEditTodo = (id) => {
    if (editTitle.trim() === "") return;
    myTodoStore.editTodo(id, editTitle);
    setEditingId(null);
    setEditTitle("");
  };

  return (
    <>
      <p>todo app</p>

      <form>
        <input
          type="text"
          placeholder="Add a new task..."
          onChange={(event) => {
            setTitle(event.currentTarget.value);
          }}
        />
        <button type="submit" onClick={handleAddTodo}>
          Add
        </button>
      </form>

      <form>
        {/* Todo list */}
        <ul>
          {myTodoStore.todos.map((todo) => (
            <li key={todo.id}>
              {editingId === todo.id ? (
                <>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                  />
                  <button type="button" onClick={() => handleEditTodo(todo.id)}>
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null);
                      setEditTitle("");
                    }}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <label>
                    <input
                      type="checkbox"
                      checked={todo.isCompleted}
                      readOnly
                    />
                    {todo.title}
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(todo.id);
                      setEditTitle(todo.title);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteTodo(todo.id)}
                  >
                    Delete
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      </form>
    </>
  );
}

export default ToDo;
