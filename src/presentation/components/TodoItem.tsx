import React from "react";
import { useNavigate } from "react-router";
import { type Todo } from "../../domain/entities/Todo";
import Arrow from "../../assets/arrow.svg";
import Edit from "../../assets/edit.png";
import Delete from "../../assets/delete.png";

interface TodoItemProps {
  todo: Todo;
  onToggleComplete: (id: number) => void;
  onRemove: (id: number) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggleComplete,
  onRemove,
}) => {
  const navigate = useNavigate();

  return (
    <li className="w-full min-w-[250px] gap-[1rem] flex items-center justify-between bg-gray-50 p-[1rem] rounded-[10px]">
      <button
        onClick={() => onToggleComplete(todo.id)}
        className="cursor-pointer text-blue-500 hover:text-blue-700"
      >
        <div
          className={`p-[0.38rem] rounded-full ${
            todo.completed ? "bg-[#37D7B3]" : "bg-[#F0F0F0]"
          }`}
        >
          <img
            src={Arrow}
            alt="Завершена"
            className={todo.completed ? "visible" : "invisible"}
          />
        </div>
      </button>
      <span
        className={`flex-1 break-words overflow-auto ${
          todo.completed ? "line-through text-gray-500" : ""
        }`}
      >
        {todo.text}
      </span>
      <div className="flex items-center  justify-center gap-[1rem]">
        <button
          onClick={() => navigate(`/edit/${todo.id}`)}
          className="cursor-pointer text-yellow-500 hover:text-yellow-700"
        >
          <img src={Edit} alt="Редактировать" />
        </button>
        <button
          onClick={() => onRemove(todo.id)}
          className="cursor-pointer text-red-500 hover:text-red-700"
        >
          <img src={Delete} alt="Удалить" />
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
