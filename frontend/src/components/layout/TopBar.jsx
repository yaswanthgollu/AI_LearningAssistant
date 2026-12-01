const levels = [
  { id: 'eli5', label: 'ELI5' },
  { id: 'intermediate', label: 'Standard' },
  { id: 'deep', label: 'Deep Dive' },
];

export default function TopBar({ topicTitle, level, setLevel }) {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0">
      <div>
        <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          Active Workspace
        </span>
        <h1 className="text-base font-semibold text-slate-800">
          {topicTitle}
        </h1>
      </div>

      {/* Tutor Difficulty Selector */}
      <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg">
        {levels.map((item) => (
          <button
            key={item.id}
            onClick={() => setLevel(item.id)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
              level === item.id
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
}