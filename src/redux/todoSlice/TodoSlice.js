import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  todoList: [
    {
      id: Math.random(),
      title: "todo item 1",
      description: "description todo items 1",
      isDone: false,
    },
    {
      id: Math.random(),
      title: "todo item 2",
      description: "description todo items 2",
      isDone: false,
    },
    {
      id: Math.random(),
      title: "todo item 3",
      description: "description todo items 3",
      isDone: true,
    },
  ],
};

export const TodoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.todoList.push(action.payload);
    },
    deleteTask: (state, action) => {
      state.todoList = state.todoList.filter(
        (el) => el.id !== action.payload.id
      );
    },
    doneTask: (state, action) => {
      let i = state.todoList.findIndex((el) => el.id === action.payload.id);
      state.todoList[i] = { ...state.todoList[i], isDone: !state.todoList[i].isDone };
    },
    updateTask: (state, action) => {
      let i = state.todoList.findIndex((el) => el.id === action.payload.id);
      state.todoList[i] = {
        ...state.todoList[i],
        title: action.payload.edited.title,
        description: action.payload.edited.description,
      };
    },
  },
});

export const { addTask, deleteTask, doneTask, updateTask } = TodoSlice.actions;

export default TodoSlice.reducer;