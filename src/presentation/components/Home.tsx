import React from "react";
import { useTodoStore } from "../../data/store/todoStore";
import { Link, useNavigate } from "react-router";
import { ToggleComplete } from "../../domain/usecases/ToggleComplete";
import { RemoveTodo } from "../../domain/usecases/RemoveTodo";
import { TodoRepositoryImpl } from "../../data/repositories/TodoRepositoryImpl";
import PlusIcom from "../../assets/plus.svg";
import Substract from "../../assets/Subtract.png";

import TodoList from "./TodoList";

const toggleCompleteUseCase = new ToggleComplete(new TodoRepositoryImpl());
const removeTodoUseCase = new RemoveTodo(new TodoRepositoryImpl());

const Home: React.FC = () => {
  const { todos } = useTodoStore();
  const handleToggleComplete = (id: number) => {
    toggleCompleteUseCase.execute(id);
  };

  const handleRemove = (id: number) => {
    removeTodoUseCase.execute(id);
  };

  return (
    <div className="flex flex-col justify-start gap-[1rem] items-center w-full max-w-md ">
      <h1 className="text-[1.5rem] font-semibold">My tasks</h1>
      {todos.length === 0 ? (
        <div className="flex flex-col text-center gap-[1rem]">
          <img className="max-w-[271px]" src={Substract} alt="#" />
          <p className="text-gray-500">Add a task to get started</p>
        </div>
      ) : (
        <TodoList
          todos={todos}
          onToggleComplete={handleToggleComplete}
          onRemove={handleRemove}
        />
      )}
      <div className="fixed bottom-[50px]">
        <Link to="/create">
          <button
            className="cursor-pointer inline-flex items-center justify-center mt-4 w-full 
             bg-[#FFB309] rounded-full p-[1.0625rem] 
             hover:bg-[#e6a200] hover:scale-105 transition-all duration-200"
          >
            <img src={PlusIcom} alt="Add a task" />
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
