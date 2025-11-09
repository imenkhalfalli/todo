import React from 'react'
import { useDispatch } from 'react-redux'
import { deleteTask, doneTask } from '../redux/todoSlice/TodoSlice'
import EditTask from './EditTask'

function Todoitem({ todo }) {
  const dispatch = useDispatch();
  
  return (
    <div className={`todoitem ${todo.isDone ? "done" : "undone"}`}>
      <div className='text'>
        <h2>{todo.title}</h2>
        <p>{todo.description}</p>
      </div>
      <span onClick={() => dispatch(doneTask({ id: todo.id }))}>
        {todo.isDone ? "Done" : "Not Done"}
      </span>
      <EditTask todo={todo} />
      <button onClick={() => dispatch(deleteTask({ id: todo.id }))}>Delete</button>
    </div>
  );
};

export default Todoitem;