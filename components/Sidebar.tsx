import React from 'react';
import { ViewType } from '../types';

interface SidebarProps {
  activeView: ViewType;
  onNavigate: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onNavigate }) => {
  const items: { id: ViewType; icon: string; label: string }[] = [
    { id: 'Home', icon: '✨', label: 'Dashboard' },
    { id: 'Calendar', icon: '🗓️', label: 'Calendar' },
    { id: 'Habits', icon: '🔄', label: 'Habit Tracker' },
    { id: 'Tasks', icon: '📋', label: 'All Tasks' },
    { id: 'Timer', icon: '⏱️', label: 'Timer' },
    { id: 'Projects', icon: '📁', label: 'Projects' },
    { id: 'Stats', icon: '📈', label: 'Statistics' },
    { id: 'Chat', icon: '💬', label: 'AI Chat' },
    { id: 'Categories', icon: '🎨', label: 'Colors' },
    { id: 'AI', icon: '🧠', label: 'Strategist' },
  ];

  return (
    <aside className="w-64 flex flex-col py-10 px-6 shrink-0 h-screen bg-transparent transition-colors z-20">
      <div className="px-4 mb-12 flex items-center space-x-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-lg shadow-indigo-500/30">
          L
        </div>
        <span className="text-xl font-black tracking-tight text-slate-800 dark:text-white uppercase tracking-[0.1em]">Lumina</span>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto no-scrollbar">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center space-x-4 px-4 py-3.5 rounded-2xl transition-all duration-400 group relative ${
              activeView === item.id
                ? 'text-indigo-600 dark:text-indigo-400 font-bold scale-[1.05]'
                : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
            }`}
          >
            {activeView === item.id && (
              <div className="absolute inset-0 bg-white dark:bg-white/5 rounded-2xl shadow-soft dark:shadow-none -z-10" />
            )}
            <span className={`text-xl transition-all duration-300 ${activeView === item.id ? 'opacity-100 scale-110' : 'opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100'}`}>
              {item.icon}
            </span>
            <span className="text-[11px] tracking-[0.15em] uppercase font-black">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-8">
        <div className="flex items-center space-x-3 p-4 bg-white/40 dark:bg-white/5 border border-slate-200/50 dark:border-white/5 rounded-3xl shadow-soft hover:shadow-lg transition-all cursor-pointer group backdrop-blur-md">
          <div className="relative">
            <img src="https://picsum.photos/64/64" className="w-10 h-10 rounded-2xl object-cover ring-2 ring-indigo-50 dark:ring-white/5" alt="User" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 border-2 border-white dark:border-slate-900 rounded-full shadow-sm"></div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-black text-slate-800 dark:text-white truncate uppercase tracking-widest">Aditya</p>
            <p className="text-[9px] text-indigo-500 dark:text-indigo-400 font-black uppercase tracking-widest mt-0.5">Zen Active</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;