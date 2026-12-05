import { LogOut, User } from "lucide-react";

export default function TopBar({
  topicTitle,
  level,
  setLevel,
  user,
  onLogout,
}) {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between gap-4 shrink-0">
      {/* Topic Title */}
      <h1 className="text-base font-semibold text-slate-900 truncate">
        {topicTitle}
      </h1>

      {/* Right Controls: Difficulty Level + User & Logout */}
      <div className="flex items-center gap-3 shrink-0">
        {setLevel && (
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            aria-label="Explanation level"
            className="bg-slate-100 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-700 outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="eli5">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="deep">Advanced</option>
          </select>
        )}

        {user && (
          <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
            <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <User className="w-3.5 h-3.5 text-slate-400" />
              <span className="max-w-32 truncate">
                {user.name || user.email}
              </span>
            </div>

            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                title="Sign out"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
