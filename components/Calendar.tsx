
import React, { useState, useMemo } from 'react';
import { CalendarEvent } from '../types';

interface CalendarProps {
    events: CalendarEvent[];
}

const toYYYYMMDD = (date: Date) => {
    return date.toISOString().split('T')[0];
};

const EventItem: React.FC<{ event: CalendarEvent }> = ({ event }) => {
    const typeClasses = {
        holiday: 'bg-green-600/80 dark:bg-green-700/70 text-white dark:text-green-100',
        birthday: 'bg-blue-500/80 dark:bg-blue-600/70 text-white dark:text-blue-100',
        event: 'text-gray-700 dark:text-gray-300',
        task: 'text-gray-700 dark:text-gray-300',
    };
    
    // Default to 'event' style if type not found
    const styleClass = typeClasses[event.type] || typeClasses['event'];
    
    if (event.type === 'holiday' || event.type === 'birthday') {
        return (
            <div className={`flex items-center text-xs font-medium rounded px-1.5 py-0.5 truncate mb-1 ${styleClass}`}>
                 {event.title === 'Parabéns!' && <span className="mr-1.5">🎁</span>}
                <span className="truncate">{event.title}</span>
            </div>
        );
    }

    return (
        <div className="flex items-center text-xs truncate mb-0.5 text-gray-700 dark:text-gray-300">
             <div className="w-1.5 h-1.5 bg-cyan-500 dark:bg-cyan-400 rounded-full mr-1.5 flex-shrink-0"></div>
             {event.time && <span className="text-gray-500 dark:text-gray-500 mr-1 flex-shrink-0">{event.time}</span>}
            <span className="truncate">{event.title}</span>
        </div>
    );
};

const Calendar: React.FC<CalendarProps> = ({ events }) => {
    const [currentDate, setCurrentDate] = useState(new Date('2025-11-01T12:00:00'));

    const daysOfWeek = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
    const monthNames = [
        "JANEIRO", "FEVEREIRO", "MARÇO", "ABRIL", "MAIO", "JUNHO",
        "JULHO", "AGOSTO", "SETEMBRO", "OUTUBRO", "NOVEMBRO", "DEZEMBRO"
    ];

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const handlePrevMonth = () => {
        setCurrentDate(new Date(year, month - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(year, month + 1, 1));
    };
    
    // Hardcoded to match the screenshot's highlighted day or use current day
    const today = new Date('2025-11-11T12:00:00'); 

    const calendarGrid = useMemo(() => {
        const firstDayOfMonth = new Date(year, month, 1);
        const startingDay = new Date(firstDayOfMonth);
        startingDay.setDate(startingDay.getDate() - firstDayOfMonth.getDay()); // Start grid on Sunday

        const days = [];
        for (let i = 0; i < 42; i++) {
            days.push(new Date(startingDay));
            startingDay.setDate(startingDay.getDate() + 1);
        }
        return days;
    }, [year, month]);
    
    const eventsByDate = useMemo(() => {
        return events.reduce((acc, event) => {
            (acc[event.date] = acc[event.date] || []).push(event);
            return acc;
        }, {} as Record<string, CalendarEvent[]>);
    }, [events]);

    return (
        <div className="bg-white/60 dark:bg-[#1E1E1E]/60 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-3xl flex flex-col h-full text-gray-900 dark:text-white overflow-hidden shadow-xl">
            <header className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-white/10 flex-shrink-0 bg-white/20 dark:bg-black/20">
                 <h2 className="text-xl font-bold text-cyan-700 dark:text-cyan-400 tracking-widest uppercase">
                    {monthNames[month]} <span className="text-gray-600 dark:text-gray-300">{year}</span>
                </h2>
                <div className="flex items-center space-x-2">
                    <button onClick={handlePrevMonth} className="p-2 rounded-full hover:bg-gray-200/50 dark:hover:bg-gray-700/50 transition-colors text-gray-600 dark:text-gray-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button onClick={handleNextMonth} className="p-2 rounded-full hover:bg-gray-200/50 dark:hover:bg-gray-700/50 transition-colors text-gray-600 dark:text-gray-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </header>
            
            <div className="flex-grow flex flex-col bg-white/30 dark:bg-transparent">
                <div className="grid grid-cols-7 border-b border-gray-200 dark:border-white/10 bg-white/20 dark:bg-black/20">
                    {daysOfWeek.map(day => <div key={day} className="text-center py-3 text-xs text-gray-600 dark:text-gray-400 font-bold tracking-wider uppercase">{day}</div>)}
                </div>
                <div className="grid grid-cols-7 grid-rows-6 flex-grow">
                    {calendarGrid.map((day, index) => {
                        const isCurrentMonth = day.getMonth() === month;
                        const isToday = toYYYYMMDD(day) === toYYYYMMDD(today);
                        const dayKey = toYYYYMMDD(day);
                        const eventsForDay = eventsByDate[dayKey] || [];
                        
                        return (
                            <div key={index} className={`relative border-t border-l border-gray-200/30 dark:border-white/5 p-1.5 flex flex-col overflow-hidden transition-colors hover:bg-white/40 dark:hover:bg-white/5 ${!isCurrentMonth ? 'bg-black/5 dark:bg-black/40' : ''}`}>
                                <span className={`self-end text-xs mb-1 font-medium ${isCurrentMonth ? 'text-gray-800 dark:text-gray-300' : 'text-gray-400 dark:text-gray-600'}`}>
                                   {isToday ? (
                                       <div className="w-7 h-7 rounded-full bg-cyan-500 flex items-center justify-center text-white dark:text-black font-bold shadow-lg shadow-cyan-500/40">
                                           {day.getDate()}
                                       </div>
                                   ) : (
                                       day.getDate()
                                   )}
                                </span>
                                <div className="flex-grow overflow-y-auto -mr-3 pr-2 custom-scrollbar">
                                    {eventsForDay.map((event, i) => <EventItem key={i} event={event} />)}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Calendar;
