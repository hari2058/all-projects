import { create } from "zustand";
import { persist } from "zustand/middleware";

export const TodoStore = create()(
  persist(
    (set) => {
      return {
        todos: [],
        addTodo: (title) => {
          set((state) => {
            const newId = state.todos.length + 1;
            return {
              todos: [
                ...state.todos,
                {
                  id: newId,
                  title,
                  isCompleted: false,
                },
              ],
            };
          });
        },
        deleteTodo: (id) => {
          set((state) => {
            return {
              todos: state.todos.filter((todo) => {
                return todo.id !== id;
              }),
            };
          });
        },
        editTodo: (id, newTitle) => {
          set((state) => ({
            todos: state.todos.map((todo) =>
              todo.id === id ? { ...todo, title: newTitle } : todo
            ),
          }));
        },
      };
    },

    {
      name: "my-todos",
    }
  )
);
