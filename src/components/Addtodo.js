import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/todoSlice/TodoSlice';

const Addtodo = () => {
  const dispatch = useDispatch();
  const [task, setTask] = useState({
    id: Math.random(),
    title: "",
    description: "",
    isDone: false,
  });

  const handleAddTask = () => {
    if (task.title.trim() === "" || task.description.trim() === "") {
      alert("Please enter both title and description");
      return;
    }
    dispatch(addTask(task));
    // Reset the form
    setTask({
      id: Math.random(),
      title: "",
      description: "",
      isDone: false,
    });
  };

  return (
    <div className='add-task'>
      <input
        type='text'
        placeholder='Enter task title'
        value={task.title}
        onChange={(e) => setTask({ ...task, title: e.target.value })}
      />
      <input
        type='text'
        placeholder='Enter task description'
        value={task.description}
        onChange={(e) => setTask({ ...task, description: e.target.value })}
      />
      <button onClick={handleAddTask}>Add new task</button>
    </div>
  );
};

export default Addtodo;