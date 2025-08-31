'use client';

import { useState } from 'react';
import useCalendarStore from '../store/useCalendarStore';

const TodoList = () => {
  const [newTodoText, setNewTodoText] = useState('');
  const { todos, addTodo, toggleTodo, deleteTodo } = useCalendarStore();

  const handleAddTodo = () => {
    if (newTodoText.trim()) {
      addTodo({ text: newTodoText.trim() });
      setNewTodoText('');
    }
  };

  return (
    <div className="p-4 border rounded-lg shadow-md bg-white">
      <h2 className="text-xl font-bold mb-4">할 일 목록</h2>
      <div className="flex mb-4">
        <input
          type="text"
          className="flex-grow border rounded-l-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="새 할 일 추가"
          value={newTodoText}
          onChange={(e) => setNewTodoText(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              handleAddTodo();
            }
          }}
        />
        <button
          onClick={handleAddTodo}
          className="bg-indigo-600 text-white rounded-r-md px-4 py-2 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          추가
        </button>
      </div>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className="flex items-center justify-between py-2 border-b last:border-b-0">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="form-checkbox h-4 w-4 text-indigo-600 rounded focus:ring-indigo-500"
              />
              <span className={`ml-3 text-lg ${todo.completed ? 'line-through text-gray-500' : ''}`}>
                {todo.text}
              </span>
            </div>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="text-red-500 hover:text-red-700"
            >
              삭제
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
