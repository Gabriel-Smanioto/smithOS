
import React, { useState, useEffect } from 'react';

const TimeDisplay: React.FC = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timerId = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timerId);
    }, []);

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', hour12: false });
    };
    
    const formatDayOfWeek = (date: Date) => {
        let day = date.toLocaleDateString('pt-BR', { weekday: 'long' }).toUpperCase();
        return day.split('-')[0];
    };
    
    const formatDate = (date: Date) => {
        return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long' }).toUpperCase();
    };

    return (
        <div className="flex items-center space-x-4">
            <div className="text-gray-900 dark:text-white font-black text-shadow-lg text-6xl lg:text-7xl tracking-tighter">
                {formatTime(time)}
            </div>
            <div className="flex flex-col pt-2">
                <span className="text-cyan-600 dark:text-cyan-400 font-semibold text-xl">{formatDayOfWeek(time)}</span>
                <span className="text-gray-500 dark:text-gray-400 text-sm">{formatDate(time)}</span>
            </div>
        </div>
    );
};

export default TimeDisplay;