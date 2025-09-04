import { create } from "zustand";
import { persist } from "zustand/middleware";
import { type Todo } from "../../domain/entities/Todo";

interface TodoState {
  todos: Todo[];
  addTodo: (todo: Todo) => void;
  editTodo: (id: number, text: string) => void;
  toggleComplete: (id: number) => void;
  removeTodo: (id: number) => void;
}

export const useTodoStore = create<TodoState>()(
  persist(
    (set) => ({
      todos: [],
      addTodo: (todo) =>
        set((prevState) => ({
          todos: [...prevState.todos, todo],
        })),
      editTodo: (id, text) =>
        set((prevState) => ({
          todos: prevState.todos.map((todo) =>
            todo.id === id ? { ...todo, text } : todo
          ),
        })),
      toggleComplete: (id) =>
        set((prevState) => ({
          todos: prevState.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          ),
        })),
      removeTodo: (id) =>
        set((prevState) => ({
          todos: prevState.todos.filter((todo) => todo.id !== id),
        })),
    }),
    {
      name: "todo-storage",
    }
  )
);
