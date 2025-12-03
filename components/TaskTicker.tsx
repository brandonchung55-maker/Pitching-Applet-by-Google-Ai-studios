import React, { useState, useEffect, useMemo } from 'react';
import { Task, ExpertiseLevel } from '../types';
import { Filter, CheckCircle2, Circle } from 'lucide-react';

interface TaskTickerProps {
  tasks: Task[];
}

const TaskTicker: React.FC<TaskTickerProps> = ({ tasks }) => {
  const [filter, setFilter] = useState<ExpertiseLevel | 'ALL'>('ALL');
  
  const filteredTasks = useMemo(() => {
    if (filter === 'ALL') return tasks;
    return tasks.filter(t => t.expertise === filter);
  }, [tasks, filter]);

  const getLevelColor = (level: ExpertiseLevel) => {
    switch (level) {
      case ExpertiseLevel.BEGINNER: return 'text-green-400 border-green-400/30 bg-green-400/10';
      case ExpertiseLevel.INTERMEDIATE: return 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10';
      case ExpertiseLevel.ADVANCED: return 'text-red-400 border-red-400/30 bg-red-400/10';
      default: return 'text-gray-400 border-gray-400';
    }
  };

  return (
    <div className="h-full flex flex-col bg-dark-card border-l border-white/5 shadow-2xl overflow-hidden w-full md:w-96 absolute right-0 top-0 bottom-0 z-20">
      {/* Header */}
      <div className="p-4 border-b border-white/10 bg-dark-bg/50 backdrop-blur-md sticky top-0 z-30">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-mono text-sm font-bold uppercase tracking-widest text-brand-500 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></div>
            Task Ticker
          </h3>
          <div className="text-xs text-dark-muted">{filteredTasks.length} items</div>
        </div>
        
        {/* Filter Controls */}
        <div className="flex gap-2 flex-wrap">
          <button 
            onClick={() => setFilter('ALL')}
            className={`px-3 py-1 text-xs rounded-full border transition-all ${filter === 'ALL' ? 'bg-white text-dark-bg border-white' : 'border-white/20 text-dark-muted hover:border-white/50'}`}
          >
            All
          </button>
          {[ExpertiseLevel.BEGINNER, ExpertiseLevel.INTERMEDIATE, ExpertiseLevel.ADVANCED].map((level) => (
             <button 
             key={level}
             onClick={() => setFilter(level)}
             className={`px-3 py-1 text-xs rounded-full border transition-all ${filter === level ? getLevelColor(level) : 'border-white/20 text-dark-muted hover:border-white/50'}`}
           >
             {level}
           </button>
          ))}
        </div>
      </div>

      {/* Scrolling List */}
      <div className="flex-1 overflow-y-auto ticker-scroll p-4 space-y-3 pb-20">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-10 text-dark-muted text-sm italic">
            No tasks found for this level.
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div 
              key={task.id} 
              className="p-3 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 transition-colors group cursor-default"
            >
              <div className="flex justify-between items-start mb-2">
                <span className={`text-[10px] px-2 py-0.5 rounded border ${getLevelColor(task.expertise)}`}>
                  {task.expertise}
                </span>
                <Circle className="w-3 h-3 text-dark-muted group-hover:text-brand-500 transition-colors" />
              </div>
              <p className="text-sm font-light leading-relaxed text-gray-300">
                {task.description}
              </p>
            </div>
          ))
        )}
      </div>
      
      {/* Footer Gradient overlay to signify continuation */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-dark-card to-transparent pointer-events-none"></div>
    </div>
  );
};

export default TaskTicker;