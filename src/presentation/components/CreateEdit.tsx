import React from "react";
import { useNavigate, useParams } from "react-router";
import { useTodoStore } from "../../data/store/todoStore";
import { AddTodo } from "../../domain/usecases/AddTodo";
import { EditTodo } from "../../domain/usecases/EditTodo";
import { TodoRepositoryImpl } from "../../data/repositories/TodoRepositoryImpl";
import { type Todo } from "../../domain/entities/Todo";
import BackArrow from "../../assets/back.svg";
import Complete from "../../assets/complete.svg";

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

  return (
    <div className="flex-1  flex flex-col  w-full max-w-md p-6">
      <form className="flex flex-col gap-[1rem]" onSubmit={handleSubmit}>
        <div className="header flex items-center justify-between ">
          <button onClick={() => navigate("/")} className="mt-2 ">
            <img src={BackArrow} alt="Вернуться назад" />
          </button>
          <button type="submit">
            <img src={Complete} alt="Завершить задачу" />
          </button>
        </div>
        <textarea
          value={text}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
            setText(e.target.value)
          }
          placeholder="Add new task..."
          className="w-full border border-gray-300 p-2 rounded mb-4"
        />
      </form>
    </div>
  );
};

export default CreateEdit;
