import { NavLink } from "react-router-dom";
import { Calendar, CheckSquare, LogOut } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="w-56 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0">
      <div className="p-5 border-b border-slate-100">
        <h1 className="text-lg font-bold text-slate-700 flex items-center gap-2">
          <Calendar size={20} className="text-teal-500" />
          日程规划
        </h1>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              isActive
                ? "bg-teal-50 text-teal-600"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
            }`
          }
        >
          <Calendar size={18} />
          日历
        </NavLink>
        <NavLink
          to="/todos"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              isActive
                ? "bg-teal-50 text-teal-600"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
            }`
          }
        >
          <CheckSquare size={18} />
          待办事项
        </NavLink>
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center text-sm font-semibold">
            {user?.username?.[0]?.toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-700 truncate">{user?.username}</p>
            <p className="text-xs text-slate-400 truncate">{user?.email}</p>
          </div>
          <button
            onClick={logout}
            className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            title="退出登录"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
