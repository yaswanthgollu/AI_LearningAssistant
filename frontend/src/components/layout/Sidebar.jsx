import {
  LayoutDashboard,
  BookOpen,
  MessageSquare,
  Layers,
  TrendingUp,
  Upload,
  Sparkles,
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'library', label: 'My Library', icon: BookOpen },
  { id: 'chat', label: 'AI Tutor Chat', icon: MessageSquare },
  { id: 'flashcards', label: 'Flashcards', icon: Layers },
  { id: 'progress', label: 'Progress', icon: TrendingUp },
];

export default function Sidebar({ activeTab, setActiveTab, onOpenUpload, materials=[], activeMaterialId, onSelectMaterial }) {
  return (
    <aside id="app-sidebar" className="w-64 bg-slate-900 text-slate-200 flex flex-col justify-between h-screen shrink-0 border-r border-slate-800">
      {/* Brand Header */}
      <div>
        <div className="flex items-center gap-2.5 px-6 py-5 border-b border-slate-800">
          <div className="p-2 bg-indigo-600 rounded-lg text-white">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight text-white">
            LearnFlow AI
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Quick Library Shortcut */}
        <div className="px-3 pt-3 flex-1 overflow-y-auto">
          <p className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Recent Notes
          </p>
          { materials.length === 0 ? (
            <p className="px-3 text-xs text-slate-500 italic">
              No uploaded documents yet
            </p>
          ): (
            <ul className="space-y-1">
              {materials.map((doc) => {
                const docId = doc.id || doc._id;
                const isActive = docId === activeMaterialId;

                return (
                  <li key={docId}>
                    <button
                      type="button"
                      onClick={() => onSelectMaterial?.(doc)}
                      title={doc.fileName || doc.title}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                      isActive
                        ? "bg-slate-800/90 text-white font-medium"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"}`}
                        >
                          <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  isActive ? "bg-emerald-400" : "bg-slate-600"
                }`}
              />
              <span className="truncate">
                {doc.fileName || doc.title}
              </span>
                        </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      {/* Upload CTA */}
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={onOpenUpload}
          className="w-full flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-medium text-sm py-2.5 px-4 rounded-lg transition-colors cursor-pointer"
        >
          <Upload className="w-4 h-4" />
          Upload Study Material
        </button>
      </div>
    </aside>
  );
}