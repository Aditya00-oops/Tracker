import React, { useState } from 'react';
import { Task } from '../types';
import { getProductivityAdvice } from '../services/geminiService';

interface AIPlannerProps {
  tasks: Task[];
}

const AIPlanner: React.FC<AIPlannerProps> = ({ tasks }) => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetAdvice = async () => {
    setLoading(true);
    const result = await getProductivityAdvice(tasks);
    setAdvice(result || "Could not generate insights at this time.");
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto py-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="text-center mb-12">
        <div className="inline-block p-6 bg-indigo-50 dark:bg-white/5 rounded-full mb-8 text-indigo-600 dark:text-indigo-400 animate-ambient shadow-ambient">
           <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
           </svg>
        </div>
        <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-4 tracking-tighter uppercase tracking-[0.05em]">Lumina Core Analysis</h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed text-sm font-medium uppercase tracking-widest opacity-80">
          Deciphering your behavioral patterns to architect peak flow states and habit mastery.
        </p>
      </div>

      <div className="bg-white dark:bg-white/5 p-12 rounded-[3.5rem] border border-slate-100 dark:border-white/5 shadow-ambient relative overflow-hidden backdrop-blur-xl">
        <div className="absolute top-0 right-0 p-10 opacity-[0.03] select-none pointer-events-none">
           <div className="text-[140px] font-black italic">LUMINA</div>
        </div>

        {advice ? (
          <div className="space-y-8 relative animate-in slide-in-from-bottom duration-700">
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <div className="whitespace-pre-wrap text-slate-700 dark:text-slate-300 leading-loose text-lg font-medium italic">
                {advice}
              </div>
            </div>
            <div className="pt-6 flex justify-center">
              <button 
                 onClick={() => setAdvice(null)}
                 className="px-10 py-4 bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400 rounded-[2rem] hover:bg-slate-200 dark:hover:bg-white/20 transition-all font-black uppercase tracking-[0.2em] text-[10px]"
              >
                Reset Calibration
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <button 
              onClick={handleGetAdvice}
              disabled={loading}
              className={`
                px-14 py-6 rounded-[2.5rem] font-black text-white shadow-2xl transition-all transform active:scale-95 uppercase tracking-[0.3em] text-xs
                ${loading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-2 shadow-indigo-500/30'}
              `}
            >
              {loading ? (
                <div className="flex items-center space-x-4">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Calibrating Neural Net...</span>
                </div>
              ) : (
                "Initiate Core Audit"
              )}
            </button>
            <p className="mt-8 text-[9px] text-slate-400 dark:text-slate-600 font-black uppercase tracking-[0.4em]">
              Synchronized with Lumina-L-01 Node
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIPlanner;