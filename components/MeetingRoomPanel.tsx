
import React, { useState, useEffect } from 'react';
import { User } from '../types';
import RoomAgendaWidget from './RoomAgendaWidget';
import RoomControlsWidget from './RoomControlsWidget';
import MeetingFilesWidget from './MeetingFilesWidget';
import RoomScreensaver from './RoomScreensaver';

interface MeetingRoomPanelProps {
    user: User;
    onLogout: () => void;
    onRequestLogin: () => void;
}

const MeetingRoomPanel: React.FC<MeetingRoomPanelProps> = ({ user, onLogout, onRequestLogin }) => {
    const [isIdle, setIsIdle] = useState(false);
    const [meetingActive, setMeetingActive] = useState(false);
    const isGuest = user.registrationNumber === 'GUEST';

    // Idle Timer Logic
    useEffect(() => {
        let timeout: any;
        const resetTimer = () => {
            setIsIdle(false);
            clearTimeout(timeout);
            timeout = setTimeout(() => setIsIdle(true), 60000); // 1 min idle
        };

        window.addEventListener('mousemove', resetTimer);
        window.addEventListener('touchstart', resetTimer);
        window.addEventListener('click', resetTimer);
        
        resetTimer();

        return () => {
            clearTimeout(timeout);
            window.removeEventListener('mousemove', resetTimer);
            window.removeEventListener('touchstart', resetTimer);
            window.removeEventListener('click', resetTimer);
        };
    }, []);

    const toggleMeeting = () => {
        setMeetingActive(!meetingActive);
    };

    return (
        <div className="relative w-full h-full bg-[#0a0a0a] text-white overflow-y-auto custom-scrollbar">
            {isIdle && <RoomScreensaver onWake={() => setIsIdle(false)} nextMeeting="14:00 - Alinhamento Pedagógico" />}

            <div className="p-4 md:p-6 pb-20 max-w-[1920px] mx-auto min-h-full flex flex-col">
                {/* Status Bar Top */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 px-2 gap-4 flex-shrink-0">
                    <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-6">
                        <div className="flex items-center gap-2 text-gray-400 text-sm font-mono bg-white/5 px-3 py-1 rounded-full">
                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                            REDE: ONLINE
                        </div>
                        <div className="flex items-center gap-2 text-gray-400 text-sm font-mono bg-white/5 px-3 py-1 rounded-full">
                            <span className="text-xl">🌡️</span> 24°C
                        </div>
                        <div className="flex items-center gap-2 text-gray-400 text-sm font-mono bg-white/5 px-3 py-1 rounded-full">
                            <span className="text-xl">💨</span> CO₂: Bom
                        </div>
                    </div>
                    
                    {isGuest ? (
                        <button 
                            onClick={onRequestLogin}
                            className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-colors text-sm font-bold uppercase tracking-wider w-full md:w-auto justify-center"
                        >
                            <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
                            Acesso Admin
                        </button>
                    ) : (
                        <button 
                            onClick={onLogout}
                            className="flex items-center gap-2 px-6 py-3 bg-cyan-900/30 hover:bg-cyan-900/50 rounded-full border border-cyan-500/30 transition-colors text-sm font-bold uppercase tracking-wider text-cyan-400 w-full md:w-auto justify-center"
                        >
                            Admin Ativo ({user.nickname}) • Sair
                        </button>
                    )}
                </div>

                {/* Main Grid - Responsivo: Coluna única em mobile, Grid em telas grandes */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-grow">
                    
                    {/* Left: Agenda (4 cols) */}
                    <div className="lg:col-span-4 min-h-[500px]">
                        <RoomAgendaWidget status={meetingActive ? 'busy' : 'free'} />
                    </div>

                    {/* Center: Smart Actions & Controls (5 cols) */}
                    <div className="lg:col-span-5 flex flex-col gap-6">
                        {/* Big Smart Button */}
                        <button 
                            onClick={toggleMeeting}
                            className={`w-full py-10 rounded-[32px] font-black text-2xl tracking-tight transition-all duration-500 shadow-2xl flex items-center justify-center gap-4 relative overflow-hidden group flex-shrink-0 ${meetingActive ? 'bg-red-600 hover:bg-red-500 text-white' : 'bg-white text-black hover:scale-[1.02]'}`}
                        >
                            <span className="relative z-10">{meetingActive ? 'ENCERRAR REUNIÃO' : 'INICIAR REUNIÃO'}</span>
                            {!meetingActive && <span className="relative z-10 text-3xl">🚀</span>}
                            {/* Pulse Effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                        </button>

                        {/* Controls */}
                        <div className="flex-grow min-h-[400px]">
                            <RoomControlsWidget />
                        </div>
                    </div>

                    {/* Right: Files & Info (3 cols) */}
                    <div className="lg:col-span-3 min-h-[400px]">
                        <MeetingFilesWidget />
                    </div>

                </div>
            </div>
        </div>
    );
};

export default MeetingRoomPanel;
