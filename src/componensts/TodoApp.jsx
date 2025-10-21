import React, { useState } from 'react'

function TodoApp() {
  const [task,setTask] =useState();
  const [todos,setTodos] =useState([]);

}


return(
    <div>
        <h2>My To-Do List</h2>
    <input type='text' value={task} onChange={handleChange} placeholder='Enter a task'/>
<button onClick={addTask}>Add</button>
<br />

    </div>
);

export default TodoApp