import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import Sidebar from "./components/layout/Sidebar";
import CalendarView from "./components/calendar/CalendarView";
import TodoList from "./components/todos/TodoList";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import { useTodos } from "./hooks/useTodos";
import { useEffect } from "react";

function CalendarPage() {
  return (
    <main className="flex-1 p-6 bg-slate-50/50 overflow-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">日历</h2>
        <p className="text-sm text-slate-400 mt-1">查看和管理你的日程安排</p>
      </div>
      <CalendarView />
    </main>
  );
}

function TodosPage() {
  const { todos, loading, fetchTodos, createTodo, updateTodo, deleteTodo } = useTodos();

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return (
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
  );
}

function RequireAuth({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return (
    <div className="flex min-h-screen bg-[#f8fafb]">
      <Sidebar />
      {children}
    </div>
  );
}

function GuestOnly({ children }) {
  const { user } = useAuth();
  if (user) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route
            path="/login"
            element={
              <GuestOnly>
                <LoginPage />
              </GuestOnly>
            }
          />
          <Route
            path="/register"
            element={
              <GuestOnly>
                <RegisterPage />
              </GuestOnly>
            }
          />
          <Route
            path="/"
            element={
              <RequireAuth>
                <CalendarPage />
              </RequireAuth>
            }
          />
          <Route
            path="/todos"
            element={
              <RequireAuth>
                <TodosPage />
              </RequireAuth>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
