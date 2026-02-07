import React from 'react';
import { Task, Project, ViewType } from '../types';
import { isBefore, parseISO, startOfDay } from 'date-fns';

interface FrontPageProps {
  tasks: Task[];
  projects: Project[];
  onNavigate: (view: ViewType) => void;
}

const FrontPage: React.FC<FrontPageProps> = ({ tasks, projects, onNavigate }) => {
  const activeTasks = tasks.filter(t => !t.completed).length;
  const completedToday = tasks.filter(t => t.completed && t.date === new Date().toISOString().split('T')[0]).length;
  
  const today = startOfDay(new Date());
  const overdueTasks = tasks.filter(t => !t.completed && t.dueDate && isBefore(parseISO(t.dueDate), today));

  const quickOptions: { id: ViewType; label: string; icon: string; desc: string; color: string }[] = [
    { id: 'Calendar', label: 'Timeline', icon: '🗓️', desc: 'Temporal View', color: 'text-blue-500' },
    { id: 'Tasks', label: 'Intentions', icon: '✅', desc: 'Focus Stream', color: 'text-emerald-500' },
    { id: 'AI', label: 'Strategist', icon: '🧠', desc: 'Audit Logic', color: 'text-purple-500' },
    { id: 'Stats', label: 'Insights', icon: '📈', desc: 'Growth Data', color: 'text-amber-500' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-16 py-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      {/* Welcome Hero */}
      <section className="relative overflow-hidden group">
        <div className="bg-slate-900 dark:bg-black p-14 rounded-[3.5rem] text-white shadow-soft-dark relative z-10 border border-white/5 overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-[0.05] select-none pointer-events-none">
             <div className="text-[280px] font-black italic leading-none">LUMINA</div>
          </div>
          
          <div className="max-w-xl space-y-8 relative">
            <span className="px-5 py-2 bg-white/5 border border-white/10 rounded-full text-[9px] font-black tracking-[0.3em] uppercase backdrop-blur-md">Architect Your Flow</span>
            <h3 className="text-6xl font-black leading-[1.1] tracking-tighter uppercase">Ascend to <br/><span className="text-indigo-400">Peak Performance.</span></h3>
            <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-md">
              Your neural network currently has <span className="text-white font-bold">{activeTasks} active intentions</span>. Maintain clarity through focus.
            </p>
            {overdueTasks.length > 0 && (
              <div className="bg-rose-500/10 border border-rose-500/20 p-5 rounded-3xl flex items-center space-x-4 backdrop-blur-sm animate-pulse">
                <span className="text-2xl">⚡</span>
                <p className="text-rose-300 text-sm font-black uppercase tracking-widest leading-none">Signal Alert: {overdueTasks.length} Overdue Nodes</p>
              </div>
            )}
            <div className="flex space-x-6 pt-6">
               <button 
                onClick={() => onNavigate('Tasks')}
                className="bg-indigo-600 text-white px-10 py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-indigo-700 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-indigo-500/20"
              >
                Initiate Focus Session
              </button>
               <button 
                onClick={() => onNavigate('Chat')}
                className="bg-white/5 text-white border border-white/10 px-10 py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-white/10 transition-all backdrop-blur-sm"
              >
                Query Lumina AI
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Row */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2 grid grid-cols-2 gap-6">
          <div className="bg-white dark:bg-white/5 p-10 rounded-[2.5rem] border border-slate-100 dark:border-white/5 shadow-soft flex flex-col justify-between group hover:-translate-y-2 transition-all backdrop-blur-xl">
             <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/20 rounded-3xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">🎯</div>
             <div className="mt-10">
               <p className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">{completedToday}</p>
               <p className="text-[10px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-[0.3em] mt-2">Daily Mastery</p>
             </div>
          </div>
          <div className="bg-white dark:bg-white/5 p-10 rounded-[2.5rem] border border-slate-100 dark:border-white/5 shadow-soft flex flex-col justify-between group hover:-translate-y-2 transition-all backdrop-blur-xl">
             <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-900/20 rounded-3xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">💠</div>
             <div className="mt-10">
               <p className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">{projects.length}</p>
               <p className="text-[10px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-[0.3em] mt-2">Active Systems</p>
             </div>
          </div>
        </div>

        {/* Quick Nav Grid */}
        <div className="col-span-1 md:col-span-2 grid grid-cols-2 gap-6">
          {quickOptions.map(opt => (
            <button 
              key={opt.id}
              onClick={() => onNavigate(opt.id)}
              className="p-8 bg-white/40 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 border border-transparent hover:border-slate-200 dark:hover:border-white/10 rounded-[2.5rem] shadow-soft hover:shadow-xl transition-all text-left group flex items-start space-x-5 backdrop-blur-sm"
            >
              <span className="text-3xl pt-1 group-hover:scale-125 transition-transform">{opt.icon}</span>
              <div className="min-w-0">
                <p className="font-black text-slate-900 dark:text-white text-[13px] uppercase tracking-wider truncate">{opt.label}</p>
                <p className="text-[9px] text-slate-400 dark:text-slate-600 font-black uppercase tracking-[0.2em] mt-1 truncate">{opt.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Projects Progress */}
      <section className="space-y-8 pb-12">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter uppercase tracking-wide">System Synchronicity</h4>
            <p className="text-slate-400 dark:text-slate-600 text-[10px] font-black uppercase tracking-[0.3em] mt-1">Real-time neural telemetry</p>
          </div>
          <button 
            onClick={() => onNavigate('Projects')} 
            className="px-8 py-3 rounded-full border border-slate-200 dark:border-white/10 text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 transition-all backdrop-blur-sm"
          >
            Config Hub
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map(proj => {
            const projTasks = tasks.filter(t => t.projectId === proj.id);
            const completed = projTasks.filter(t => t.completed).length;
            const progress = projTasks.length ? Math.round((completed / projTasks.length) * 100) : 0;
            return (
              <div key={proj.id} className="bg-white/40 dark:bg-white/5 p-10 rounded-[3rem] border border-slate-100 dark:border-white/10 shadow-soft hover:shadow-2xl hover:-translate-y-2 transition-all relative overflow-hidden group backdrop-blur-sm">
                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                   <div className="w-10 h-10 bg-white dark:bg-white/10 rounded-2xl flex items-center justify-center text-slate-400 dark:text-slate-200 shadow-sm">→</div>
                </div>
                <div className="flex items-center space-x-4 mb-10">
                  <div className="w-3.5 h-3.5 rounded-full shadow-lg ring-4 ring-slate-100 dark:ring-white/5" style={{ backgroundColor: proj.color }} />
                  <span className="font-black text-slate-900 dark:text-white text-sm uppercase tracking-widest">{proj.name}</span>
                </div>
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <span className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">{progress}<span className="text-sm text-slate-400 dark:text-slate-600 ml-1.5 opacity-50">%</span></span>
                    <span className="text-[9px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-[0.2em] leading-none mb-1">{completed} / {projTasks.length} DONE</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-white/5 h-3 rounded-full overflow-hidden shadow-inner">
                    <div 
                      className="h-full transition-all duration-1000 rounded-full shadow-lg" 
                      style={{ backgroundColor: proj.color, width: `${progress}%` }} 
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default FrontPage;