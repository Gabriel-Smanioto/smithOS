import React, { useMemo } from 'react';
import { calendarEvents } from '../constants';
import { CalendarEvent } from '../types';

const AgendaWidget: React.FC = () => {
  const upcomingEvents = useMemo(() => {
    const now = new Date('2025-11-11T12:00:00'); // App's hardcoded "today"
    return calendarEvents
      .filter(e => new Date(`${e.date}T${e.time || '00:00'}`) >= now)
      .sort((a, b) => new Date(`${a.date}T${a.time || '00:00'}`).getTime() - new Date(`${b.date}T${b.time || '00:00'}`).getTime())
      .slice(0, 5); 
  }, []);

  return (
    <div className="bg-white/60 dark:bg-[#1E1E1E]/60 backdrop-blur-xl rounded-3xl p-6 flex flex-col h-full shadow-xl border border-white/20 w-full overflow-hidden relative group transition-all duration-300 hover:bg-white/70 dark:hover:bg-[#1E1E1E]/70">
      <div className="flex items-center justify-between mb-4 z-10 flex-shrink-0">
         <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Agenda</h3>
         <span className="text-[10px] bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 px-2 py-1 rounded font-bold">{upcomingEvents.length} Eventos</span>
      </div>

      <div className="space-y-3 flex-grow overflow-y-auto custom-scrollbar pr-2 z-10"> 
        {upcomingEvents.length > 0 ? (
            upcomingEvents.map((event, index) => (
                <div key={index} className="flex items-center p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors">
                     <div className="flex flex-col items-center justify-center w-10 h-10 bg-cyan-100/50 dark:bg-cyan-900/20 rounded-lg mr-3 flex-shrink-0 text-cyan-700 dark:text-cyan-300">
                        <span className="text-[10px] font-bold uppercase">{new Date(event.date).toLocaleDateString('pt-BR', { month: 'short' }).replace('.','')}</span>
                        <span className="text-sm font-bold">{new Date(event.date).getDate()}</span>
                    </div>
                    <div className="flex-grow min-w-0">
                        <p className="font-semibold text-gray-900 dark:text-white leading-tight truncate">{event.title}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                             {new Date(event.date).toLocaleDateString('pt-BR', { weekday: 'long' })}
                            {event.time && ` • ${event.time}`}
                        </p>
                    </div>
                     <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${event.type === 'task' ? 'bg-yellow-500' : 'bg-cyan-500'}`}></div>
                </div>
            ))
        ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <p>Sem eventos próximos.</p>
            </div>
        )}
      </div>
       {/* Decorative gradient */}
       <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-bl-full pointer-events-none"></div>
    </div>
  );
};

export default AgendaWidget;