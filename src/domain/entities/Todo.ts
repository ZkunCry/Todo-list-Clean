export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export class TodoEntity implements Todo {
  id: number;
  text: string;
  completed: boolean;

  constructor(id: number, text: string, completed: boolean = false) {
    this.id = id;
    this.text = text;
    this.completed = completed;
  }
}
