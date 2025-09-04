import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { useTodoStore } from "../../data/store/todoStore";
import { AddTodo } from "../../domain/usecases/AddTodo";
import { EditTodo } from "../../domain/usecases/EditTodo";
import { TodoRepositoryImpl } from "../../data/repositories/TodoRepositoryImpl";
import { type Todo } from "../../domain/entities/Todo";

const addTodoUseCase = new AddTodo(new TodoRepositoryImpl());
const editTodoUseCase = new EditTodo(new TodoRepositoryImpl());

const CreateEdit: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const { todos } = useTodoStore();

  const todo = id ? todos.find((t: Todo) => t.id === parseInt(id)) : undefined;
  const [text, setText] = React.useState<string>(todo ? todo.text : "");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    if (id) editTodoUseCase.execute(parseInt(id), text);
    else addTodoUseCase.execute(text);

    navigate("/");
  };
  console.log("tee");
  return (
    <div className="flex-1 flex flex-col justify-center w-full max-w-md  rounded-lg shadow-md p-6">
      <h1 className="text-2xl font-bold mb-4">
        {id ? "Редактировать задачу" : "Создать задачу"}
      </h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setText(e.target.value)
          }
          placeholder="Введите текст задачи"
          className="w-full border border-gray-300 p-2 rounded mb-4"
        />
        <button
          type="submit"
          className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
        >
          {id ? "Сохранить" : "Добавить"}
        </button>
      </form>
      <button
        onClick={() => navigate("/")}
        className="mt-2 w-full bg-gray-500 text-white py-2 rounded hover:bg-gray-600"
      >
        Отмена
      </button>
    </div>
  );
};

export default CreateEdit;
