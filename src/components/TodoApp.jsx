
import React, { useState } from 'react';

function TodoApp() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState([]);

  function handleChange(e) {
    setTask(e.target.value);// update the state in React when the user types something into an input box.
  }

  function addTask() {
    if (task.trim() === ''){
      alert("Enter a task")
      return;
    } 
   
      // Using filter to check for duplicates
    const duplicateTasks = todos.filter(
      (existingTask) => existingTask.toLowerCase().trim() === task.toLowerCase().trim()
    );

    if (duplicateTasks.length > 0) {
      alert("This task already exists!");
      return;
    }


    setTodos([...todos, task]);//copies all items from an array.keeps all old todos and adds the new one.
    setTask('');
  }

  function deleteTask(index) {
    setTodos(todos.filter((_, i) => i !== index));
  }

  return (
    <div className='main'>
      <h1>My To-Do List</h1>
      <input
        type="text"
        value={task}
        onChange={handleChange}
        placeholder="Enter a task"
      /> 
      <button className='add-btn'  onClick={addTask}>Add</button>
      {todos.map((t, i) => (
        <div key={i}>
          <span>{t}</span>
          <button 
          className='delete-btn'
          onClick={() => deleteTask(i)}>Del</button>
        </div>
      ))}
    </div>
  );
}

export default TodoApp;



// Button to add the current task to the list
////<button onClick={addTask}>Add</button> 
// - `onClick={addTask}` means: when user clicks this button, call the addTask() function
// - The button text "Add" is what the user sees

// Loop through the 'todos' array and display each task
//{todos.map((t, i) => (
  // - t: the task string
  // - i: the index of the task in the array
  // Each task must have a unique key, so we use `key={i}`

  //<div key={i}> 
    //{/* Display the task text inside a span */}
   // <span>{t}</span>

    //{/* Button to delete this specific task */}
    //<button onClick={() => deleteTask(i)}>Del</button>
    // - `onClick={() => deleteTask(i)}`: when clicked, call deleteTask with this task's index
    // - The arrow function is needed to pass the index parameter
    // - Button text "Del" is what user sees
  //</div>
//))}






// 1. e

// e stands for event, which is automatically passed to event handlers like onChange.

// It contains information about the event, such as which element triggered it, what value it currently has, etc.

// 2. e.target

// target is the element that triggered the event.

// In your case, it’s likely an <input> element.

// 3. e.target.value

// This gets the current value typed in the input field.