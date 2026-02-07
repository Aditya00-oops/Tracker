import React, { useState, useEffect } from 'react';
import { ViewType, Task, Category, Project, DayStats, Habit } from './types';
import { DEFAULT_CATEGORIES } from './constants';
import Sidebar from './components/Sidebar';
import CalendarView from './components/Calendar';
import Dashboard from './components/Dashboard';
import DailyPanel from './components/DailyPanel';
import AIPlanner from './components/AIPlanner';
import AIChat from './components/AIChat';
import CategoryManager from './components/CategoryManager';
import ProjectManager from './components/ProjectManager';
import FrontPage from './components/FrontPage';
import StudyTimer from './components/StudyTimer';
import HabitTracker from './components/HabitTracker';
import { format } from 'date-fns';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('Home');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('lumina_theme') === 'dark';
  });
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('lumina_tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem('lumina_habits');
    return saved ? JSON.parse(saved) : [
      { id: 'hab_1', name: 'Morning Meditation', completions: {}, createdAt: new Date().toISOString(), color: '#818cf8' },
      { id: 'hab_2', name: 'Deep Work Session', completions: {}, createdAt: new Date().toISOString(), color: '#10b981' }
    ];
  });
  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('lumina_categories');
    return saved ? JSON.parse(saved) : DEFAULT_CATEGORIES;
  });
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('lumina_projects');
    return saved ? JSON.parse(saved) : [
      { id: 'proj_1', name: 'Core Life', color: '#6366f1', description: 'Primary focus area for personal growth' }
    ];
  });
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isDailyPanelOpen, setIsDailyPanelOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('lumina_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('lumina_habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem('lumina_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('lumina_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('lumina_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('lumina_theme', 'light');
    }
  }, [isDarkMode]);

  const addTask = (task: Omit<Task, 'id'>) => {
    const newTask = { ...task, id: Math.random().toString(36).substr(2, 9) };
    setTasks(prev => [...prev, newTask]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const addHabit = (name: string) => {
    const newHabit = {
      id: 'hab_' + Date.now(),
      name,
      completions: {},
      createdAt: new Date().toISOString(),
      color: '#10b981'
    };
    setHabits(prev => [...prev, newHabit]);
  };

  const toggleHabit = (habitId: string, date: string) => {
    setHabits(prev => prev.map(h => {
      if (h.id === habitId) {
        const newCompletions = { ...h.completions };
        if (newCompletions[date]) delete newCompletions[date];
        else newCompletions[date] = true;
        return { ...h, completions: newCompletions };
      }
      return h;
    }));
  };

  const deleteHabit = (id: string) => {
    setHabits(prev => prev.filter(h => h.id !== id));
  };

  const addCategory = (name: string, color: string) => {
    const newCat = { id: 'cat_' + Date.now(), name, color };
    setCategories(prev => [...prev, newCat]);
  };

  const deleteCategory = (id: string) => {
    if (categories.length <= 1) return alert("You must have at least one category.");
    setCategories(prev => prev.filter(c => c.id !== id));
    const fallbackId = categories.find(c => c.id !== id)?.id || '';
    setTasks(prev => prev.map(t => t.categoryId === id ? { ...t, categoryId: fallbackId } : t));
  };

  const addProject = (name: string, color: string, description: string) => {
    const newProj = { id: 'proj_' + Date.now(), name, color, description };
    setProjects(prev => [...prev, newProj]);
  };

  const deleteProject = (id: string) => {
    if (projects.length <= 1) return alert("You must have at least one project.");
    setProjects(prev => prev.filter(p => p.id !== id));
    const fallbackId = projects.find(p => p.id !== id)?.id || '';
    setTasks(prev => prev.map(t => t.projectId === id ? { ...t, projectId: fallbackId } : t));
  };

  const getDayStats = (date: Date): DayStats => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const dayTasks = tasks.filter(t => t.date === dateStr);
    const total = dayTasks.length;
    if (total === 0) return { date: dateStr, totalTasks: 0, completedTasks: 0, percentage: 0, rating: 'none' };
    const completed = dayTasks.filter(t => t.completed).length;
    const percentage = Math.round((completed / total) * 100);
    let rating: DayStats['rating'] = 'unproductive';
    if (percentage >= 80) rating = 'productive';
    else if (percentage >= 40) rating = 'average';
    return { date: dateStr, totalTasks: total, completedTasks: completed, percentage, rating };
  };

  const handleDayClick = (date: Date) => {
    setSelectedDate(date);
    setIsDailyPanelOpen(true);
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden text-slate-800 dark:text-slate-200 selection:bg-indigo-100 selection:text-indigo-900 transition-colors duration-500">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />

      <main className="flex-1 relative flex flex-col min-w-0 bg-white dark:bg-slate-900 glass m-4 rounded-[3rem] overflow-hidden border border-slate-200/50 dark:border-white/5 transition-all duration-500 shadow-ambient">
        <header className="px-10 py-8 border-b border-slate-100/50 dark:border-white/5 flex items-center justify-between sticky top-0 z-10 bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {activeView === 'Home' && "Ethereal Morning"}
              {activeView === 'Calendar' && "Temporal Matrix"}
              {activeView === 'Stats' && "Cognitive Insights"}
              {activeView === 'AI' && "Lumina Intelligence"}
              {activeView === 'Chat' && "Deep Thought"}
              {activeView === 'Tasks' && "Focus Stream"}
              {activeView === 'Categories' && "Spectrum"}
              {activeView === 'Projects' && "Eco-Systems"}
              {activeView === 'Timer' && "Chrono-Lock"}
              {activeView === 'Habits' && "Habit Neural"}
            </h1>
            <div className="flex items-center space-x-2 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
              <p className="text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">
                {format(new Date(), 'EEEE, MMMM do')}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
             <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-3 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 rounded-2xl hover:scale-110 active:scale-95 transition-all"
             >
                {isDarkMode ? '🌙' : '🌞'}
             </button>
             <button 
              onClick={() => setIsDailyPanelOpen(true)}
              className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-500/20 flex items-center space-x-2 active:scale-95"
             >
                <span className="text-xl">+</span>
                <span className="text-sm">New Intention</span>
             </button>
          </div>
        </header>

        <div className="flex-1 overflow-auto px-10 py-10 no-scrollbar relative">
          {activeView === 'Home' && (
            <FrontPage 
              tasks={tasks} 
              projects={projects} 
              onNavigate={setActiveView} 
            />
          )}
          {activeView === 'Calendar' && (
            <CalendarView 
              tasks={tasks} 
              categories={categories}
              onDayClick={handleDayClick} 
              getDayStats={getDayStats} 
            />
          )}
          {activeView === 'Stats' && (
            <Dashboard tasks={tasks} />
          )}
          {activeView === 'AI' && (
            <AIPlanner tasks={tasks} />
          )}
          {activeView === 'Chat' && (
            <AIChat />
          )}
          {activeView === 'Categories' && (
            <CategoryManager 
              categories={categories} 
              onAdd={addCategory} 
              onDelete={deleteCategory} 
            />
          )}
          {activeView === 'Projects' && (
            <ProjectManager 
              projects={projects} 
              onAdd={addProject} 
              onDelete={deleteProject} 
            />
          )}
          {activeView === 'Tasks' && (
            <DailyPanel 
               inline 
               selectedDate={new Date()} 
               tasks={tasks} 
               categories={categories}
               projects={projects}
               onToggle={toggleTask} 
               onDelete={deleteTask}
               onAddTask={addTask}
            />
          )}
          {activeView === 'Timer' && (
            <StudyTimer />
          )}
          {activeView === 'Habits' && (
            <HabitTracker 
              habits={habits}
              onAddHabit={addHabit}
              onToggleHabit={toggleHabit}
              onDeleteHabit={deleteHabit}
            />
          )}
        </div>
      </main>

      {isDailyPanelOpen && (
        <DailyPanel 
          selectedDate={selectedDate} 
          tasks={tasks} 
          categories={categories}
          projects={projects}
          onClose={() => setIsDailyPanelOpen(false)}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onAddTask={addTask}
        />
      )}
    </div>
  );
};

export default App;