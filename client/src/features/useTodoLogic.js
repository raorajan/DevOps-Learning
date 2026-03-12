import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodos, createTodo, toggleTodo, deleteTodo } from './todoActions';

export const useTodoLogic = () => {
  const dispatch = useDispatch();
  const { todos, status, error } = useSelector((state) => state.todos);
  const [title, setTitle] = useState('');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchTodos());
    }
  }, [status, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      dispatch(createTodo({ title: title.trim() }));
      setTitle('');
    }
  };

  const handleToggle = (todo) => {
    dispatch(toggleTodo(todo));
  };

  const handleDelete = (id) => {
    dispatch(deleteTodo(id));
  };

  return {
    todos,
    status,
    error,
    title,
    setTitle,
    handleSubmit,
    handleToggle,
    handleDelete
  };
};
