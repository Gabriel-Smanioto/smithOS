
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { User } from '../types';
import { LogoutIcon } from './Icons';

interface LockScreenProps {
    isActive: boolean;
    onUnlock: (user: User, password: string) => boolean;
    allUsers: User[];
    currentUser: User;
}

const LOCK_SCREEN_INACTIVITY_TIMEOUT = 15000; // 15 seconds

const LockScreen: React.FC<LockScreenProps> = ({ isActive, onUnlock, allUsers, currentUser }) => {
    const [time, setTime] = useState(new Date());
    const [isInteracted, setIsInteracted] = useState(false);
    const [selectedUser, setSelectedUser] = useState(currentUser);
    const interactionTimerRef = useRef<number | null>(null);

    const resetInteractionTimer = useCallback(() => {
        if (interactionTimerRef.current) {
            clearTimeout(interactionTimerRef.current);
        }
        if (isActive && isInteracted) {
            interactionTimerRef.current = window.setTimeout(() => {
                setIsInteracted(false);
            }, LOCK_SCREEN_INACTIVITY_TIMEOUT);
        }
    }, [isActive, isInteracted]);

    useEffect(() => {
        const timerId = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timerId);
    }, []);

    useEffect(() => {
        if (isActive) {
            setIsInteracted(false);
            setSelectedUser(currentUser);
        }
    }, [isActive, currentUser]);

    useEffect(() => {
        resetInteractionTimer();
        const events = ['mousemove', 'mousedown', 'keypress', 'touchstart', 'scroll'];
        
        if (isActive && isInteracted) {
            events.forEach(event => window.addEventListener(event, resetInteractionTimer));
        }

        return () => {
            events.forEach(event => window.removeEventListener(event, resetInteractionTimer));
            if (interactionTimerRef.current) {
                clearTimeout(interactionTimerRef.current);
            }
        };
    }, [resetInteractionTimer, isActive, isInteracted]);
    
    const handleInteraction = () => {
        if (!isInteracted) {
            setIsInteracted(true);
        }
    };

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', hour12: false });
    };

    const formatDate = (date: Date) => {
        let day = date.toLocaleString('pt-BR', { weekday: 'long' }).toUpperCase().split('-')[0];
        let fullDate = date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long' }).toUpperCase();
        return `${day}, ${fullDate}`;
    };

    const handleUnlockClick = () => {
        if (!isInteracted) return;
        onUnlock(selectedUser, ""); // No password required
    };
    
    return (
        <div 
            className={`fixed inset-0 z-30 flex items-center justify-center flex-col transition-all duration-700 ${isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'} ${isInteracted ? 'bg-black/60 backdrop-blur-3xl' : 'bg-black'}`}
            onClick={!isInteracted ? handleInteraction : undefined}
        >
            <div className="text-center w-full max-w-4xl mx-auto" onClick={isInteracted ? e => e.stopPropagation() : undefined}>
                <img 
                    src={selectedUser.profileImageUrl} 
                    alt="User Profile" 
                    className={`w-24 h-24 rounded-full mx-auto mb-4 border-4 border-cyan-500 shadow-lg shadow-cyan-500/30 transition-all duration-500 ease-out ${isInteracted ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`} 
                />
                <h2 className={`text-2xl font-bold text-white mb-2 transition-opacity duration-500 delay-100 ${isInteracted ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>Bem-vindo(a) de volta, {selectedUser.nickname}</h2>
                
                <div className={`font-bold text-white text-shadow-lg tracking-tighter transition-all duration-500 ease-out ${isInteracted ? 'text-8xl mb-8' : 'text-[11rem]'}`}>{formatTime(time)}</div>

                <div className={`font-semibold text-white/80 text-shadow-lg text-3xl mt-2 transition-all duration-300 ease-out overflow-hidden ${isInteracted ? 'opacity-0 max-h-0' : 'opacity-100 max-h-20'}`}>
                    {formatDate(time)}
                </div>
                
                <div className={`mt-4 flex flex-col items-center space-y-4 transition-opacity duration-500 delay-200 ${isInteracted ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                    <button 
                        onClick={handleUnlockClick} 
                        className="w-64 py-4 text-lg font-bold rounded-full bg-cyan-600 hover:bg-cyan-500 transition-all duration-300 text-white shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105" 
                        tabIndex={isInteracted ? 0 : -1}
                    >
                        Desbloquear
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LockScreen;
