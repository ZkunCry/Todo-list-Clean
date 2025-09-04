import { type Todo } from "../../domain/entities/Todo";
import { type TodoRepository } from "../../domain/repositories/TodoRepository";
import { useTodoStore } from "../store/todoStore";

export class TodoRepositoryImpl implements TodoRepository {
  getAll(): Todo[] {
    return useTodoStore.getState().todos;
  }
  add(todo: Todo): void {
    useTodoStore.getState().addTodo(todo);
  }

  edit(id: number, text: string): void {
    useTodoStore.getState().editTodo(id, text);
  }

  toggleComplete(id: number): void {
    useTodoStore.getState().toggleComplete(id);
  }

  remove(id: number): void {
    useTodoStore.getState().removeTodo(id);
  }
}
