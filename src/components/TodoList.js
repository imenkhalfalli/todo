import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import Todoitem from './Todoitem';
import Addtodo from './Addtodo';

export const TodoList = () => {
  const todos = useSelector(state => state.todo.todoList);
  const [showdone, setshowdone] = useState(false);
  
  return (
    <div className='todolist'>
      <Addtodo />
      <button onClick={() => setshowdone(!showdone)}>
        {showdone ? "Show Undone" : "Show Done"}
      </button>
      {todos
        .filter(todo => todo.isDone === showdone)
        .map(todo => (
          <Todoitem key={todo.id} todo={todo} />
        ))}
    </div>
  );
};