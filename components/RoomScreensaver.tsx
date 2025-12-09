
import React, { useState, useEffect } from 'react';
import { CloudIcon, SunIcon } from './Icons';

interface RoomScreensaverProps {
    onWake: () => void;
    nextMeeting?: string;
}

const RoomScreensaver: React.FC<RoomScreensaverProps> = ({ onWake, nextMeeting }) => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div 
            onClick={onWake}
            className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center cursor-pointer animate-fade-in"
        >
            {/* Ambient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-black via-[#050505] to-[#0a0a0a]"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-cyan-900/10 rounded-full blur-[150px] animate-pulse-slow"></div>

            <div className="relative z-10 flex flex-col items-center text-center space-y-12">
                {/* Time */}
                <div className="space-y-2">
                    <h1 className="text-[12rem] leading-none font-black text-white/90 tracking-tighter font-mono">
                        {time.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                    </h1>
                    <p className="text-3xl text-white/50 font-light tracking-widest uppercase">
                        {time.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })}
                    </p>
                </div>

                {/* Info Pills */}
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-4 px-8 py-4 bg-white/5 rounded-full backdrop-blur-md border border-white/10">
                        <SunIcon className="w-8 h-8 text-yellow-500" />
                        <span className="text-2xl text-white font-medium">24°C</span>
                    </div>
                    
                    {nextMeeting && (
                        <div className="flex flex-col items-start px-8 py-3 bg-white/5 rounded-full backdrop-blur-md border border-white/10">
                            <span className="text-xs text-white/40 uppercase tracking-wider font-bold">Próxima Reunião</span>
                            <span className="text-xl text-white font-medium">{nextMeeting}</span>
                        </div>
                    )}
                </div>

                <div className="absolute bottom-12 animate-bounce text-white/30 text-sm">
                    Toque para ativar a sala
                </div>
            </div>
        </div>
    );
};

export default RoomScreensaver;
