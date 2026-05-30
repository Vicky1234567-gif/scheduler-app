import { useState } from "react";
import { Plus } from "lucide-react";
import TodoItem from "./TodoItem";

export default function TodoList({ todos, loading, onCreate, onUpdate, onDelete }) {
  const [newTitle, setNewTitle] = useState("");
  const [newPriority, setNewPriority] = useState("medium");
  const [adding, setAdding] = useState(false);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setAdding(true);
    await onCreate({ title: newTitle.trim(), priority: newPriority });
    setNewTitle("");
    setAdding(false);
  };

  const pending = todos.filter((t) => !t.is_completed);
  const completed = todos.filter((t) => t.is_completed);

  return (
    <div className="space-y-4">
      {/* 添加待办 */}
      <form onSubmit={handleAdd} className="flex items-center gap-2">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="添加新待办..."
          className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
        />
        <select
          value={newPriority}
          onChange={(e) => setNewPriority(e.target.value)}
          className="w-20 px-2 py-2 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-400"
        >
          <option value="low">低</option>
          <option value="medium">中</option>
          <option value="high">高</option>
        </select>
        <button
          type="submit"
          disabled={adding}
          className="p-2 bg-teal-500 hover:bg-teal-600 text-white rounded-xl transition-colors disabled:opacity-60"
        >
          <Plus size={18} />
        </button>
      </form>

      {loading ? (
        <p className="text-center text-sm text-slate-400 py-8">加载中...</p>
      ) : (
        <>
          {/* 未完成 */}
          {pending.length === 0 && completed.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-slate-400 text-sm">暂无待办事项</p>
              <p className="text-slate-300 text-xs mt-1">添加一个开始吧</p>
            </div>
          ) : (
            <div className="space-y-1">
              {pending.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={(id) => onUpdate(id, { is_completed: true })}
                  onDelete={onDelete}
                />
              ))}
            </div>
          )}

          {/* 已完成 */}
          {completed.length > 0 && (
            <div>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider px-3 mb-2">
                已完成 ({completed.length})
              </p>
              <div className="space-y-1 opacity-60">
                {completed.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={(id) => onUpdate(id, { is_completed: false })}
                    onDelete={onDelete}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
