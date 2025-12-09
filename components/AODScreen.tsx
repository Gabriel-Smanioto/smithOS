
import React, { useState, useEffect } from 'react';

interface AODScreenProps {
    isActive: boolean;
    onClick: () => void;
}

const AODScreen: React.FC<AODScreenProps> = ({ isActive, onClick }) => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timerId = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timerId);
    }, []);

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', hour12: false });
    };
    
    const formatDate = (date: Date) => {
        let day = date.toLocaleDateString('pt-BR', { weekday: 'long' }).toUpperCase().split('-')[0];
        let fullDate = date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long' }).toUpperCase();
        return `${day}, ${fullDate}`;
    };

    return (
        <div 
            className={`fixed inset-0 bg-black z-40 flex items-center justify-center flex-col transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            onClick={onClick}
        >
            <div className="font-bold text-white text-shadow-lg text-7xl md:text-9xl tracking-tighter">{formatTime(time)}</div>
            <div className="font-semibold text-white/80 text-shadow-lg text-lg md:text-2xl mt-2">{formatDate(time)}</div>
        </div>
    );
};

export default AODScreen;
