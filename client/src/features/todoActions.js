import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/todos';

export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  const response = await axios.get(API_URL);
  return response.data;
});

export const createTodo = createAsyncThunk('todos/createTodo', async (todoData) => {
  const response = await axios.post(API_URL, todoData);
  return response.data;
});

export const toggleTodo = createAsyncThunk('todos/toggleTodo', async (todo) => {
  const response = await axios.put(`${API_URL}/${todo._id}`, {
    ...todo,
    completed: !todo.completed,
  });
  return response.data;
});

export const deleteTodo = createAsyncThunk('todos/deleteTodo', async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});
