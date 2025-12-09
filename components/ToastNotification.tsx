
import React, { useState, useEffect } from 'react';
import { CloseIcon } from './Icons';

interface ToastNotificationProps {
    message: string;
    type: 'info' | 'error';
    onClose: () => void;
    duration?: number;
}

const ToastNotification: React.FC<ToastNotificationProps> = ({ message, type, onClose, duration = 7000 }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Trigger enter animation
        const enterTimer = setTimeout(() => setIsVisible(true), 50);

        // Set timer to auto-close
        const closeTimer = setTimeout(() => {
            handleClose();
        }, duration);

        return () => {
            clearTimeout(enterTimer);
            clearTimeout(closeTimer);
        };
    }, [duration]);

    const handleClose = () => {
        setIsVisible(false);
        // Wait for animation to finish before calling parent onClose
        setTimeout(onClose, 300); 
    };

    const typeClasses = {
        info: 'border-cyan-500/50 text-cyan-500 dark:text-cyan-400',
        error: 'border-red-500/50 text-red-500 dark:text-red-400',
    };

    const icon = {
        info: (
             <svg className="w-6 h-6 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        error: (
            <svg className="w-6 h-6 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    }

    return (
        <div
            className={`fixed top-5 right-5 z-[100] w-full max-w-sm p-4 rounded-xl shadow-2xl transition-all duration-300 ease-out
                        bg-white/80 dark:bg-[#1A1A1A]/80 backdrop-blur-xl border 
                        ${typeClasses[type]}
                        ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
        >
            <div className="flex items-start">
                {icon[type]}
                <div className="flex-grow">
                    <p className={`font-bold ${type === 'info' ? 'text-gray-900 dark:text-white' : 'text-red-600 dark:text-red-300'}`}>{type === 'info' ? 'SmithOS Responde' : 'Erro de Comunicação'}</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{message}</p>
                </div>
                <button onClick={handleClose} className="ml-4 p-1 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors rounded-full flex-shrink-0">
                    <CloseIcon className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

export default ToastNotification;