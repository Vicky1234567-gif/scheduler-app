import { useEffect } from "react";
import Sidebar from "../components/layout/Sidebar";
import TodoList from "../components/todos/TodoList";
import { useTodos } from "../hooks/useTodos";

export default function TodosPage() {
  const { todos, loading, fetchTodos, createTodo, updateTodo, deleteTodo } = useTodos();

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6 bg-slate-50/50 overflow-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-800">待办事项</h2>
          <p className="text-sm text-slate-400 mt-1">管理你的待办任务</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 max-w-2xl">
          <TodoList
            todos={todos}
            loading={loading}
            onCreate={createTodo}
            onUpdate={updateTodo}
            onDelete={deleteTodo}
          />
        </div>
      </main>
    </div>
  );
}
