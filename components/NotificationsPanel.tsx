
import React, { useMemo, useState, useRef } from 'react';
import { mockNotifications } from '../constants';
import { Notification } from '../types';

interface NotificationsPanelProps {
    onBack: () => void;
}

const NotificationsPanel: React.FC<NotificationsPanelProps> = ({ onBack }) => {
    
    // Estado para controlar o índice ativo (carta do topo) de cada categoria
    const [stackState, setStackState] = useState({
        alert: 0,
        info: 0,
        success: 0
    });

    // Refs para controle de arrasto
    const dragStartRef = useRef<number | null>(null);

    // Categorize notifications
    const categorizedNotifications = useMemo(() => {
        return {
            alert: mockNotifications.filter(n => n.type === 'alert'),
            info: mockNotifications.filter(n => n.type === 'info'),
            success: mockNotifications.filter(n => n.type === 'success')
        };
    }, []);

    const handleNextCard = (type: 'alert' | 'info' | 'success') => {
        setStackState(prev => ({
            ...prev,
            [type]: Math.min(prev[type] + 1, categorizedNotifications[type].length) // Limita ao tamanho da lista + 1 (estado vazio)
        }));
    };

    const handlePrevCard = (type: 'alert' | 'info' | 'success') => {
        setStackState(prev => ({
            ...prev,
            [type]: Math.max(0, prev[type] - 1)
        }));
    };

    const handleResetStack = (type: 'alert' | 'info' | 'success') => {
        setStackState(prev => ({
            ...prev,
            [type]: 0
        }));
    };

    // Navegação por Scroll (Roda do Mouse)
    const handleWheel = (e: React.WheelEvent, type: 'alert' | 'info' | 'success') => {
        if (e.deltaY > 50) {
            handleNextCard(type);
        } else if (e.deltaY < -50) {
            handlePrevCard(type);
        }
    };

    // Navegação por Arrasto (Mouse/Touch)
    const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
        const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
        dragStartRef.current = clientY;
    };

    const handleDragEnd = (e: React.MouseEvent | React.TouchEvent, type: 'alert' | 'info' | 'success') => {
        if (dragStartRef.current === null) return;
        
        const clientY = 'changedTouches' in e ? e.changedTouches[0].clientY : (e as React.MouseEvent).clientY;
        const diff = dragStartRef.current - clientY;
        const threshold = 50; // Pixels para considerar swipe

        if (diff > threshold) {
            handleNextCard(type); // Swipe Up -> Next
        } else if (diff < -threshold) {
            handlePrevCard(type); // Swipe Down -> Prev
        }
        dragStartRef.current = null;
    };


    const getColumnStyles = (type: 'alert' | 'info' | 'success') => {
        switch (type) {
            case 'alert': return {
                title: 'Alertas Prioritários',
                headerColor: 'text-red-500',
                headerBg: 'bg-red-500/10',
                btnPrimary: 'bg-red-600 hover:bg-red-500 text-white shadow-red-900/20',
                btnSecondary: 'bg-[#2a1515] hover:bg-[#3a1a1a] text-red-400 border border-red-900/30'
            };
            case 'info': return {
                title: 'Avisos do Sistema',
                headerColor: 'text-blue-400',
                headerBg: 'bg-blue-500/10',
                btnPrimary: 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/20',
                btnSecondary: 'bg-[#151b2a] hover:bg-[#1a233a] text-blue-300 border border-blue-900/30'
            };
            case 'success': return {
                title: 'Conclusões',
                headerColor: 'text-emerald-400',
                headerBg: 'bg-emerald-500/10',
                btnPrimary: 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-900/20',
                btnSecondary: 'bg-[#152a1b] hover:bg-[#1a3a23] text-emerald-300 border border-emerald-900/30'
            };
        }
    };

    const renderActions = (notif: Notification, styles: any, type: 'alert' | 'info' | 'success') => {
        if (notif.title.includes("Solicitação") || notif.title.includes("Reunião")) {
            return (
                <div className="grid grid-cols-2 gap-4 mt-auto pt-6">
                    <button 
                        onClick={(e) => { e.stopPropagation(); handleNextCard(type); }}
                        className={`py-4 px-4 rounded-xl text-sm font-bold uppercase tracking-wide transition-all ${styles.btnSecondary}`}
                    >
                        Rejeitar
                    </button>
                    <button 
                        onClick={(e) => { e.stopPropagation(); handleNextCard(type); }}
                        className={`py-4 px-4 rounded-xl text-sm font-bold uppercase tracking-wide transition-all shadow-lg ${styles.btnPrimary}`}
                    >
                        Aprovar
                    </button>
                </div>
            );
        } else {
            return (
                <div className="mt-auto pt-6">
                    <button 
                        onClick={(e) => { e.stopPropagation(); handleNextCard(type); }}
                        className={`w-full py-4 px-4 rounded-xl text-sm font-bold uppercase tracking-wide transition-all shadow-lg ${styles.btnPrimary}`}
                    >
                        Arquivar
                    </button>
                </div>
            );
        }
    };

    const renderColumn = (type: 'alert' | 'info' | 'success', notifications: Notification[]) => {
        const styles = getColumnStyles(type);
        const activeIndex = stackState[type];
        const visibleCards = notifications.slice(activeIndex, activeIndex + 4); // Show current + 3 behind for better depth
        const hasMore = notifications.length > activeIndex;

        return (
            <div 
                className="flex flex-col h-full bg-white/5 backdrop-blur-md rounded-[32px] border border-white/10 overflow-hidden relative select-none"
                onWheel={(e) => handleWheel(e, type)}
                onMouseDown={handleDragStart}
                onMouseUp={(e) => handleDragEnd(e, type)}
                onMouseLeave={() => { dragStartRef.current = null; }}
                onTouchStart={handleDragStart}
                onTouchEnd={(e) => handleDragEnd(e, type)}
            >
                {/* Column Header */}
                <div className={`p-6 border-b border-white/5 flex justify-between items-center z-20 ${styles.headerBg}`}>
                    <h3 className={`text-lg font-black uppercase tracking-wider ${styles.headerColor}`}>
                        {styles.title}
                    </h3>
                    <span className="text-xs font-bold bg-black/40 text-white px-3 py-1.5 rounded-full border border-white/5">
                        {Math.max(0, notifications.length - activeIndex)}
                    </span>
                </div>

                {/* Stack Container */}
                <div className="flex-grow relative p-6 perspective-1000">
                    {hasMore ? (
                        visibleCards.map((notif, i) => {
                            // Calculate Stack Styles
                            const isTop = i === 0;
                            // Scale down less drastically to see behind
                            const scale = 1 - (i * 0.04); 
                            // Translate down more to reveal header of card behind
                            const translateY = i * 45; 
                            // Fade out slower
                            const opacity = i === 0 ? 1 : Math.max(0.2, 1 - (i * 0.25)); 
                            const zIndex = 30 - i;

                            return (
                                <div 
                                    key={notif.id}
                                    className={`absolute inset-x-6 top-6 transition-all duration-500 cubic-bezier(0.2, 0.8, 0.2, 1) flex flex-col`}
                                    style={{
                                        zIndex: zIndex,
                                        transform: `translateY(${translateY}px) scale(${scale})`,
                                        opacity: opacity,
                                        transformOrigin: 'top center',
                                        height: 'calc(100% - 48px)' // Full height minus padding
                                    }}
                                >
                                    <div className={`h-full bg-[#1c1c1e] rounded-[24px] p-8 border border-white/10 shadow-2xl flex flex-col transform transition-transform duration-300 ${isTop ? 'pointer-events-auto hover:-translate-y-1' : 'pointer-events-none filter blur-[0.5px]'}`}>
                                        
                                        {/* Card Header */}
                                        <div className="flex justify-between items-start mb-6">
                                            <span className="text-xs font-mono text-gray-500 uppercase tracking-widest bg-black/30 px-3 py-1.5 rounded-lg border border-white/5">
                                                {notif.time}
                                            </span>
                                            {!notif.read && (
                                                <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${styles.headerColor} bg-white/5 border border-current shadow-[0_0_10px_currentColor]`}>
                                                    Novo
                                                </div>
                                            )}
                                        </div>

                                        {/* Card Content */}
                                        <div className="flex-grow">
                                            <h4 className="text-2xl font-bold text-white mb-4 leading-tight">
                                                {notif.title}
                                            </h4>
                                            <p className="text-base text-gray-400 leading-relaxed font-light">
                                                {notif.description}
                                            </p>
                                            
                                            {/* Decorative Lines simulating content */}
                                            <div className="mt-8 space-y-3 opacity-10">
                                                <div className="h-2 w-3/4 bg-gray-500 rounded-full"></div>
                                                <div className="h-2 w-1/2 bg-gray-500 rounded-full"></div>
                                                <div className="h-2 w-5/6 bg-gray-500 rounded-full"></div>
                                            </div>
                                        </div>

                                        {/* Actions (Only clickable for top card) */}
                                        <div className={isTop ? 'opacity-100 transition-opacity duration-300' : 'opacity-0'}>
                                            {renderActions(notif, styles, type)}
                                        </div>
                                    </div>
                                    
                                    {/* Shadow overlay for depth between cards */}
                                    {!isTop && (
                                        <div className="absolute inset-0 bg-black/30 rounded-[24px]" />
                                    )}
                                </div>
                            );
                        })
                    ) : (
                        // Empty State
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 animate-fade-in">
                            <div className={`w-24 h-24 rounded-full ${styles.headerBg} flex items-center justify-center mb-6`}>
                                <svg className={`w-12 h-12 ${styles.headerColor}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h4 className="text-2xl font-bold text-white mb-2">Tudo Limpo!</h4>
                            <p className="text-gray-500 text-sm mb-8 max-w-[200px]">Você revisou todas as notificações desta categoria.</p>
                            <button 
                                onClick={() => handleResetStack(type)}
                                className="text-xs font-bold text-gray-400 hover:text-white uppercase tracking-widest transition-colors border border-white/10 px-6 py-3 rounded-full hover:bg-white/5"
                            >
                                Rever Histórico
                            </button>
                        </div>
                    )}
                </div>
            </div>
        );
    };

    return (
        <div className="w-full h-full p-6 flex flex-col text-white animate-fade-in overflow-hidden">
            {/* Page Header */}
            <header className="flex-shrink-0 mb-8 flex justify-between items-center">
                <div>
                    <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 tracking-tight">
                        Centro de Controle
                    </h2>
                    <p className="text-gray-400 text-sm mt-1 font-medium">Gestão de eventos em tempo real.</p>
                </div>
                <button 
                    onClick={onBack} 
                    className="flex items-center space-x-2 px-6 py-3 text-sm font-bold rounded-2xl text-white bg-white/5 hover:bg-white/10 transition-colors backdrop-blur-md border border-white/10 shadow-lg"
                >
                    <span>← Voltar</span>
                </button>
            </header>
            
            {/* Columns Container */}
            <main className="flex-grow grid grid-cols-1 md:grid-cols-3 gap-8 overflow-hidden pb-4">
                {renderColumn('alert', categorizedNotifications.alert)}
                {renderColumn('info', categorizedNotifications.info)}
                {renderColumn('success', categorizedNotifications.success)}
            </main>
        </div>
    );
};

export default NotificationsPanel;
