import { type TodoRepository } from "../repositories/TodoRepository";

export class RemoveTodo {
  constructor(private todoRepository: TodoRepository) {}

  execute(id: number): void {
    this.todoRepository.remove(id);
  }
}
