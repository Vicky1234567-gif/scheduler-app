import { useState, useCallback } from "react";
import { todosAPI } from "../api/todos";

export function useTodos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchTodos = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const { data } = await todosAPI.list(params);
      setTodos(data);
    } catch (err) {
      console.error("Failed to fetch todos:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const createTodo = useCallback(async (data) => {
    const { data: todo } = await todosAPI.create(data);
    setTodos((prev) => [todo, ...prev]);
    return todo;
  }, []);

  const updateTodo = useCallback(async (id, data) => {
    const { data: todo } = await todosAPI.update(id, data);
    setTodos((prev) => prev.map((t) => (t.id === id ? todo : t)));
    return todo;
  }, []);

  const deleteTodo = useCallback(async (id) => {
    await todosAPI.delete(id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { todos, loading, fetchTodos, createTodo, updateTodo, deleteTodo };
}
