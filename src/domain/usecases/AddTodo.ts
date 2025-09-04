import { type Todo, TodoEntity } from "../entities/Todo";
import { type TodoRepository } from "../repositories/TodoRepository";

export class AddTodo {
  constructor(private todoRepository: TodoRepository) {}

  execute(text: string): Todo {
    const todo = new TodoEntity(Date.now(), text);
    this.todoRepository.add(todo);
    return todo;
  }
}
