import { type Todo } from "../entities/Todo";

export interface TodoRepository {
  getAll(): Todo[];
  add(todo: Todo): void;
  edit(id: number, text: string): void;
  toggleComplete(id: number): void;
  remove(id: number): void;
}
