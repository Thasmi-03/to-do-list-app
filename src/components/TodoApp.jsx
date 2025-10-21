// ./components/TodoApp.jsx
import React, { useState } from 'react';

function TodoApp() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState([]);

  function handleChange(e) {
    setTask(e.target.value);
  }

  function addTask() {
    if (task.trim() === '') return;
    setTodos([...todos, task]);
    setTask('');
  }

  function deleteTask(index) {
    setTodos(todos.filter((_, i) => i !== index));
  }

  return (
    <div>
      <h1>My To-Do List</h1>
      <input
        type="text"
        value={task}
        onChange={handleChange}
        placeholder="Enter a task"
      />
      <button onClick={addTask}>Add</button>
      {todos.map((t, i) => (
        <div key={i}>
          <span>{t}</span>
          <button onClick={() => deleteTask(i)}>Del</button>
        </div>
      ))}
    </div>
  );
}

export default TodoApp;
