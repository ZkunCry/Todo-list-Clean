import { type Todo } from "../../domain/entities/Todo";
import TodoItem from "./TodoItem";
interface TodoListProps {
  todos: Todo[];
  onToggleComplete: (id: number) => void;
  onRemove: (id: number) => void;
}
const TodoList: React.FC<TodoListProps> = ({
  todos,
  onToggleComplete,
  onRemove,
}) => {
  return (
    <ul className="w-full flex flex-col gap-[1rem] ">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleComplete={onToggleComplete}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
};

export default TodoList;
