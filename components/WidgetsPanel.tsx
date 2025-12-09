
import React, { useState, useRef, useEffect } from 'react';
import { User, Reminder, CalendarEvent } from '../types';
import GreetingWidget from './GreetingWidget';
import SystemStatusWidget from './SystemStatusWidget';
import SystemInsightsWidget from './SystemInsightsWidget';
import QuickAccessProfilesWidget from './QuickAccessProfilesWidget';
import AdminToolsWidget from './AdminToolsWidget';
import SecurityCamerasWidget from './SecurityCamerasWidget'; 
import TeamChatWidget from './TeamChatWidget';
import Calendar from './Calendar'; 
import { CheckIcon, PlusIcon } from './Icons';

interface WidgetsPanelProps {
    user: User;
    reminders: Reminder[];
    onToggleReminder: (id: number) => void;
    events: CalendarEvent[];
    onOpenNotifications: () => void;
    onOpenCameras: () => void;
    onOpenTeamChat: () => void;
}

const WidgetsPanel: React.FC<WidgetsPanelProps> = ({ user, reminders, onToggleReminder, events, onOpenNotifications, onOpenCameras, onOpenTeamChat }) => {
    const [activePage, setActivePage] = useState(0);
    const totalPages = 2;
    const [prevReminderCount, setPrevReminderCount] = useState(reminders.length);
    const [highlightReminders, setHighlightReminders] = useState(false);

    const isDirector = user.role === 'Diretor';

    // Watch for new reminders to highlight the page dot or section
    useEffect(() => {
        if (reminders.length > prevReminderCount) {
            setHighlightReminders(true);
            setTimeout(() => setHighlightReminders(false), 2000);
        }
        setPrevReminderCount(reminders.length);
    }, [reminders, prevReminderCount]);

    // Refs para lógica de Drag/Swipe
    const dragStartX = useRef<number | null>(null);
    const minSwipeDistance = 50;

    const nextPage = () => {
        if (activePage < totalPages - 1) {
            setActivePage(prev => prev + 1);
        }
    };

    const prevPage = () => {
        if (activePage > 0) {
            setActivePage(prev => prev - 1);
        }
    };

    const onMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
        const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
        dragStartX.current = clientX;
    };

    const onMouseUp = (e: React.MouseEvent | React.TouchEvent) => {
        if (dragStartX.current === null) return;

        const clientX = 'changedTouches' in e ? e.changedTouches[0].clientX : (e as React.MouseEvent).clientX;
        const distance = dragStartX.current - clientX;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;

        if (isLeftSwipe) {
            nextPage();
        } else if (isRightSwipe) {
            if (activePage === 0 && isDirector) {
                onOpenNotifications();
            } else {
                prevPage();
            }
        }

        dragStartX.current = null;
    };

    const onMouseLeave = () => {
        dragStartX.current = null;
    };
    
    const containerClass = "w-full h-full max-w-[1920px] mx-auto p-4 md:p-6 overflow-hidden flex flex-col justify-center relative select-none";
    
    return (
        <div 
            className={containerClass}
            onMouseDown={onMouseDown}
            onMouseUp={onMouseUp}
            onTouchStart={onMouseDown}
            onTouchEnd={onMouseUp}
            onMouseLeave={onMouseLeave}
        >
            {/* Navigation Hotzones */}
            <div 
                onClick={(e) => { 
                    e.stopPropagation(); 
                    if (activePage === 0 && isDirector) {
                        onOpenNotifications();
                    } else {
                        prevPage();
                    }
                }}
                className={`absolute inset-y-0 left-0 w-24 z-40 flex items-center justify-start pl-4 transition-opacity duration-300 group cursor-pointer ${activePage === 0 && !isDirector ? 'pointer-events-none opacity-0' : 'opacity-0 hover:opacity-100'}`}
            >
                <div className="bg-black/50 backdrop-blur-md p-3 rounded-full text-white shadow-lg border border-white/10 transform group-hover:scale-110 transition-transform">
                    {activePage === 0 && isDirector ? (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                        </svg>
                    )}
                </div>
            </div>

            <div 
                onClick={(e) => { e.stopPropagation(); nextPage(); }}
                className={`absolute inset-y-0 right-0 w-24 z-40 flex items-center justify-end pr-4 transition-opacity duration-300 group cursor-pointer ${activePage === totalPages - 1 ? 'pointer-events-none opacity-0' : 'opacity-0 hover:opacity-100'}`}
            >
                <div className="bg-black/50 backdrop-blur-md p-3 rounded-full text-white shadow-lg border border-white/10 transform group-hover:scale-110 transition-transform">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                </div>
            </div>


            {/* Page Content - Added overflow-y-auto to allow scrolling within the page view */}
            <div className="flex-grow relative w-full h-full">
                
                {/* PÁGINA 1: Dashboard Principal */}
                <div className={`absolute inset-0 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] transform overflow-y-auto custom-scrollbar pb-8 ${activePage === 0 ? 'opacity-100 translate-x-0 scale-100 pointer-events-auto' : 'opacity-0 -translate-x-20 pointer-events-none scale-95'}`}>
                    <div className="flex flex-col xl:grid xl:grid-cols-4 gap-6 h-auto w-full">
                        {/* Row 1 */}
                        <div className="xl:col-span-2 min-h-[300px]">
                            <GreetingWidget user={user} />
                        </div>
                        
                        <div className="xl:col-span-1 min-h-[300px]">
                            <SystemStatusWidget />
                        </div>

                        <div className="xl:col-span-1 min-h-[300px]">
                            {isDirector ? (
                                <SecurityCamerasWidget onOpenFullView={onOpenCameras} />
                            ) : (
                                <SystemInsightsWidget />
                            )}
                        </div>
                        
                        {/* Row 2 */}
                        <div className="xl:col-span-2 min-h-[250px]">
                            <AdminToolsWidget />
                        </div>
                        <div className="xl:col-span-2 min-h-[250px]">
                            {isDirector ? (
                                <TeamChatWidget onOpenChat={onOpenTeamChat} />
                            ) : (
                                <QuickAccessProfilesWidget />
                            )}
                        </div>
                    </div>
                </div>

                {/* PÁGINA 2: Calendário e Lembretes */}
                <div className={`absolute inset-0 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] transform overflow-y-auto custom-scrollbar pb-8 ${activePage === 1 ? 'opacity-100 translate-x-0 scale-100 pointer-events-auto' : 'opacity-0 translate-x-20 pointer-events-none scale-95'}`}>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full w-full min-h-[600px]">
                        {/* Coluna Esquerda: Calendário */}
                        <div className="h-full min-h-[500px] shadow-2xl rounded-3xl overflow-hidden border border-white/20" onMouseDown={(e) => e.stopPropagation()}>
                            <Calendar events={events} />
                        </div>

                        {/* Coluna Direita: Lembretes */}
                        <div 
                            className="bg-white/60 dark:bg-[#1E1E1E]/60 backdrop-blur-xl rounded-3xl p-6 flex flex-col h-full min-h-[500px] shadow-2xl border border-white/20 relative overflow-hidden"
                            onMouseDown={(e) => e.stopPropagation()} 
                        >
                            <div className="flex items-center justify-between mb-6 flex-shrink-0 z-10">
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Lembretes</h3>
                                    <p className={`text-sm text-cyan-600 dark:text-cyan-400 font-medium transition-all ${highlightReminders ? 'scale-110 font-bold text-cyan-300' : ''}`}>Você tem {reminders.filter(r => !r.done).length} tarefas pendentes</p>
                                </div>
                                <button className="p-3 bg-cyan-500 hover:bg-cyan-400 rounded-full text-white transition-colors shadow-lg shadow-cyan-500/30">
                                    <PlusIcon className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="flex-grow overflow-y-auto pr-2 -mr-2 space-y-3 z-10 custom-scrollbar">
                                {reminders.length > 0 ? (
                                    reminders.map((task) => (
                                        <div key={task.id} className="group flex items-center p-4 bg-white/40 dark:bg-black/20 rounded-2xl border border-transparent hover:border-cyan-500/30 transition-all duration-200 hover:bg-white/60 dark:hover:bg-white/5 animate-fade-in">
                                            <button 
                                                onClick={() => onToggleReminder(task.id)}
                                                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-4 transition-all ${task.done ? 'bg-green-500 border-green-500' : 'border-gray-400 dark:border-gray-500 hover:border-cyan-400'}`}
                                            >
                                                {task.done && <CheckIcon className="w-4 h-4 text-white" />}
                                            </button>
                                            <div className="flex-grow">
                                                <p className={`text-base font-medium transition-all ${task.done ? 'text-gray-500 line-through' : 'text-gray-800 dark:text-gray-200'}`}>
                                                    {task.text}
                                                </p>
                                                <div className="flex items-center space-x-2 mt-1">
                                                    <span className="text-xs font-bold text-gray-500 dark:text-gray-400">{task.time}</span>
                                                    <span className="w-1 h-1 rounded-full bg-gray-400"></span>
                                                    <span className="text-[10px] uppercase tracking-wide font-bold px-2 py-0.5 rounded bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                                                        {task.tag}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="flex flex-col items-center justify-center h-full text-gray-400 dark:text-gray-500 opacity-70">
                                        <p className="text-center">Nenhum lembrete.</p>
                                        <p className="text-xs mt-2">Diga: "Smith, me lembre de..."</p>
                                    </div>
                                )}
                            </div>
                            
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-bl-full pointer-events-none"></div>
                        </div>
                    </div>
                </div>

            </div>

            <div className="flex justify-center items-center space-x-3 mt-2 h-8 flex-shrink-0">
                {[0, 1].map((index) => (
                    <button
                        key={index}
                        onClick={() => setActivePage(index)}
                        className={`transition-all duration-300 rounded-full ${
                            activePage === index 
                                ? 'w-8 h-2 bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]' 
                                : 'w-2 h-2 bg-gray-400 dark:bg-gray-600 hover:bg-gray-500 dark:hover:bg-gray-400'
                        }`}
                    >
                         {index === 1 && highlightReminders && activePage !== 1 && (
                            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-ping"></span>
                         )}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default WidgetsPanel;
