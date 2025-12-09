
import React, { useEffect, useState } from 'react';
import { CloseIcon } from './Icons';
import { mockNotifications } from '../constants';

interface NotificationSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    onViewAll: () => void;
}

const NotificationSidebar: React.FC<NotificationSidebarProps> = ({ isOpen, onClose, onViewAll }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsVisible(true);
        } else {
            const timer = setTimeout(() => setIsVisible(false), 300); // Wait for transition
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!isVisible && !isOpen) return null;

    const getTypeStyles = (type: string) => {
        switch (type) {
            case 'alert': return 'bg-red-500/10 border-red-500/30 text-red-400';
            case 'success': return 'bg-green-500/10 border-green-500/30 text-green-400';
            default: return 'bg-blue-500/10 border-blue-500/30 text-blue-400';
        }
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'alert': return (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
            );
            case 'success': return (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            );
            default: return (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            );
        }
    };

    return (
        <>
            {/* Backdrop */}
            <div 
                className={`fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
                onClick={onClose}
            />

            {/* Sidebar Panel */}
            <div 
                className={`fixed inset-y-0 left-0 z-[100] w-80 md:w-96 bg-[#1c1c1e]/90 backdrop-blur-2xl border-r border-white/10 shadow-2xl transform transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex flex-col h-full pointer-events-auto">
                    {/* Header */}
                    <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
                        <div className="flex items-center space-x-3">
                            <div className="relative">
                                <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                </svg>
                                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse border-2 border-[#1c1c1e]"></span>
                            </div>
                            <h2 className="text-xl font-bold text-white tracking-tight">Notificações</h2>
                        </div>
                        <div className="flex items-center gap-2">
                            <button 
                                onClick={onViewAll}
                                className="text-xs font-bold text-cyan-500 hover:text-cyan-300 uppercase tracking-wide transition-colors"
                            >
                                Ver Tudo
                            </button>
                            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full">
                                <CloseIcon className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* List */}
                    <div className="flex-grow overflow-y-auto custom-scrollbar p-4 space-y-3">
                        {mockNotifications.slice(0, 5).map((notif) => (
                            <div 
                                key={notif.id}
                                className={`relative p-4 rounded-2xl border transition-all duration-200 hover:bg-white/5 group ${notif.read ? 'bg-transparent border-white/5 opacity-70' : 'bg-white/5 border-white/10 shadow-lg'}`}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <div className={`p-2 rounded-lg ${getTypeStyles(notif.type)}`}>
                                        {getIcon(notif.type)}
                                    </div>
                                    <span className="text-xs font-mono text-gray-500">{notif.time}</span>
                                </div>
                                <h4 className={`text-sm font-bold mb-1 ${notif.read ? 'text-gray-400' : 'text-white'}`}>{notif.title}</h4>
                                <p className="text-xs text-gray-400 leading-relaxed">{notif.description}</p>
                                
                                {!notif.read && (
                                    <div className="absolute top-4 right-4 w-2 h-2 bg-cyan-500 rounded-full shadow-[0_0_8px_cyan]"></div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Footer */}
                    <div className="p-4 border-t border-white/10 bg-black/20 text-center">
                        <p className="text-[10px] text-gray-600">Centro de Controle • Direção</p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default NotificationSidebar;
