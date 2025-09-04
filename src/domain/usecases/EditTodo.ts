import { type TodoRepository } from "../repositories/TodoRepository";

export class EditTodo {
  constructor(private todoRepository: TodoRepository) {}

  execute(id: number, text: string): void {
    this.todoRepository.edit(id, text);
  }
}
