import { Calendar } from "lucide-react";
import RegisterForm from "../components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 via-white to-sky-50">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Calendar size={28} className="text-teal-500" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">日程规划</h1>
          <p className="text-sm text-slate-400 mt-1">创建新账号</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
