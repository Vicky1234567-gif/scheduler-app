import Sidebar from "../components/layout/Sidebar";
import CalendarView from "../components/calendar/CalendarView";

export default function CalendarPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6 bg-slate-50/50 overflow-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-800">日历</h2>
          <p className="text-sm text-slate-400 mt-1">查看和管理你的日程安排</p>
        </div>
        <CalendarView />
      </main>
    </div>
  );
}
