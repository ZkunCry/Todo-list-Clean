import { type TodoRepository } from "../repositories/TodoRepository";

export class ToggleComplete {
  constructor(private todoRepository: TodoRepository) {}

  execute(id: number): void {
    this.todoRepository.toggleComplete(id);
  }
}
