import { useState } from "react";
import { Trash2, Flag, Circle, CheckCircle } from "lucide-react";

const priorityConfig = {
  high: { color: "text-red-400", bg: "bg-red-50" },
  medium: { color: "text-amber-400", bg: "bg-amber-50" },
  low: { color: "text-slate-300", bg: "bg-slate-50" },
};

function formatDueDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  const now = new Date();
  const diffMs = d.getTime() - now.getTime();
  const diffDays = Math.ceil(diffMs / 86400000);
  if (diffDays < 0) return { text: "已逾期", urgent: true };
  if (diffDays === 0) return { text: "今天到期", urgent: true };
  if (diffDays === 1) return { text: "明天到期", urgent: false };
  if (diffDays <= 7) return { text: `${diffDays} 天后到期`, urgent: false };
  return {
    text: d.toLocaleDateString("zh-CN", { month: "short", day: "numeric" }),
    urgent: false,
  };
}

export default function TodoItem({ todo, onToggle, onDelete }) {
  const [deleting, setDeleting] = useState(false);
  const priority = priorityConfig[todo.priority] || priorityConfig.medium;
  const dueInfo = formatDueDate(todo.due_date);

  const handleDelete = async () => {
    setDeleting(true);
    await onDelete(todo.id);
    setDeleting(false);
  };

  return (
    <div
      className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors hover:bg-slate-50 ${
        todo.is_completed ? "line-through text-slate-400" : "text-slate-700"
      }`}
    >
      <button
        onClick={() => onToggle(todo.id)}
        className="flex-shrink-0 text-slate-300 hover:text-teal-500 transition-colors"
      >
        {todo.is_completed ? (
          <CheckCircle size={20} className="text-teal-400" />
        ) : (
          <Circle size={20} />
        )}
      </button>

      <span className="flex-1 text-sm truncate">{todo.title}</span>

      <Flag size={14} className={`flex-shrink-0 ${priority.color}`} />

      {dueInfo && (
        <span
          className={`flex-shrink-0 text-xs px-1.5 py-0.5 rounded-md ${
            dueInfo.urgent
              ? "text-red-500 bg-red-50"
              : "text-slate-400 bg-slate-50"
          }`}
        >
          {dueInfo.text}
        </span>
      )}

      <button
        onClick={handleDelete}
        disabled={deleting}
        className="flex-shrink-0 p-1 text-slate-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
