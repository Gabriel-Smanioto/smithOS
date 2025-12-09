
import React, { useEffect, useState } from 'react';
import { User } from '../types';

interface TransitionScreenProps {
    user: User;
    onComplete: () => void;
}

const TransitionScreen: React.FC<TransitionScreenProps> = ({ user, onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [opacity, setOpacity] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    
    // Guest/Kiosk Mode specific states
    const [bootStatus, setBootStatus] = useState("Inicializando...");
    const isGuest = user.registrationNumber === 'GUEST';

    useEffect(() => {
        // Initial fade in
        setTimeout(() => setOpacity(1), 50);

        if (isGuest) {
            // Lógica de Carregamento Desproporcional (Não-Linear) para o Modo Quiosque
            const timeouts: any[] = [];

            // 0s: Início
            setBootStatus("Inicializando kernel...");
            
            // 0.5s: Salto rápido inicial
            timeouts.push(setTimeout(() => {
                setProgress(25);
                setBootStatus("Carregando interface...");
            }, 500));

            // 1.5s: Trava um pouco (processamento pesado simulado)
            timeouts.push(setTimeout(() => {
                setProgress(32);
                setBootStatus("Verificando periféricos...");
            }, 1500));

            // 2.8s: Salto grande
            timeouts.push(setTimeout(() => {
                setProgress(78);
                setBootStatus("Configurando ambiente espacial...");
            }, 2800));

            // 4.0s: Quase lá
            timeouts.push(setTimeout(() => {
                setProgress(92);
                setBootStatus("Otimizando widgets...");
            }, 4000));

            // 5.0s: Finalização
            timeouts.push(setTimeout(() => {
                setProgress(100);
                setBootStatus("Iniciando Modo Quiosque...");
            }, 5000));

            return () => timeouts.forEach(clearTimeout);

        } else {
            // Lógica Linear Padrão para Login de Usuário (Mais rápido)
            const interval = setInterval(() => {
                setProgress(prev => {
                    const increment = Math.random() * 15 + 5; 
                    const next = prev + increment;
                    if (next >= 100) {
                        clearInterval(interval);
                        return 100;
                    }
                    return next;
                });
            }, 100);
            return () => clearInterval(interval);
        }
    }, [isGuest]);

    // Watch progress to trigger completion
    useEffect(() => {
        if (progress === 100 && !isFinished) {
            setIsFinished(true);
            
            // Wait a brief moment showing 100%, then fade out
            const delay = isGuest ? 800 : 500;
            
            setTimeout(() => {
                setOpacity(0);
                // Wait for the CSS transition to finish before unmounting
                setTimeout(onComplete, 700);
            }, delay);
        }
    }, [progress, isFinished, onComplete, isGuest]);

    // --- RENDER FOR GUEST / KIOSK MODE (CLEAN BOOT) ---
    if (isGuest) {
        return (
            <div 
                className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden transition-opacity duration-700 ease-in-out font-sans select-none"
                style={{ opacity: opacity }}
            >
                {/* Subtle Background */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#111] via-black to-black"></div>

                <div className="relative z-10 flex flex-col items-center w-full max-w-lg px-8">
                    
                    {/* Minimalist Logo/Icon */}
                    <div className="mb-12 relative">
                        <div className="w-20 h-20 border-2 border-cyan-900 rounded-full flex items-center justify-center">
                            <span className="text-2xl font-bold text-cyan-700">S</span>
                        </div>
                        {/* Pulse Ring */}
                        <div className="absolute inset-0 border border-cyan-500/30 rounded-full animate-ping" style={{ animationDuration: '2s' }}></div>
                    </div>

                    {/* Main Title */}
                    <h1 className="text-2xl md:text-3xl font-bold text-white tracking-wider uppercase mb-8 text-center">
                        Iniciando Modo Quiosque
                    </h1>

                    {/* Progress Bar Container */}
                    <div className="w-full h-1 bg-gray-900 rounded-full overflow-hidden relative">
                        {/* The Bar */}
                        <div 
                            className="absolute top-0 left-0 h-full bg-cyan-500 shadow-[0_0_10px_cyan] transition-all duration-700 ease-out"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>

                    {/* Status Text / Feedback */}
                    <div className="mt-4 flex justify-between w-full text-xs font-mono text-gray-500">
                        <span className="animate-pulse">{bootStatus}</span>
                        <span>{Math.round(progress)}%</span>
                    </div>

                </div>

                <div className="absolute bottom-8 text-[10px] text-gray-700 font-mono tracking-widest uppercase">
                    SmithOS v2.8 • Secure Environment
                </div>
            </div>
        );
    }

    // --- RENDER FOR AUTHENTICATED USER (Personalized Welcome) ---
    return (
        <div 
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden transition-opacity duration-700 ease-in-out"
            style={{ opacity: opacity }}
        >
            {/* Background ambient effects */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-900 via-black to-black opacity-80"></div>
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>

            <div className="relative z-10 flex flex-col items-center w-full max-w-2xl px-6">
                {/* User Avatar with ring animation */}
                <div className="relative mb-8 group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
                    <div className="relative w-32 h-32 rounded-full p-1 bg-black ring-1 ring-white/10">
                         <img 
                            src={user.profileImageUrl} 
                            alt={user.nickname} 
                            className="w-full h-full rounded-full object-cover border-2 border-black"
                        />
                    </div>
                    {/* Rotating outer ring */}
                    <div className="absolute -inset-4 border-t-2 border-cyan-500/50 rounded-full animate-spin" style={{ animationDuration: '2s' }}></div>
                    <div className="absolute -inset-4 border-b-2 border-blue-500/30 rounded-full animate-spin" style={{ animationDuration: '3s', animationDirection: 'reverse' }}></div>
                </div>

                <h2 className="text-sm font-bold text-cyan-500 tracking-[0.3em] uppercase mb-2 animate-pulse">Autenticado</h2>
                
                <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-8 text-center">
                    Bem-vindo, <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-blue-400">
                        {user.nickname}
                    </span>
                </h1>

                {/* Loading Bar */}
                <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden relative shadow-[0_0_10px_rgba(6,182,212,0.3)]">
                    <div 
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-200 ease-out"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                    ></div>
                </div>
                
                <div className="mt-4 flex justify-between w-64 text-xs font-mono text-gray-500">
                    <span>CARREGANDO PREFERÊNCIAS...</span>
                    <span className={progress === 100 ? "text-cyan-400 font-bold" : ""}>
                        {Math.min(Math.round(progress), 100)}%
                    </span>
                </div>

                {/* System decorative text */}
                <div className="absolute bottom-12 left-0 w-full text-center">
                    <p className="text-[10px] text-gray-700 tracking-widest uppercase">
                        Iniciando ambiente SmithOS v2.8
                    </p>
                </div>
            </div>
        </div>
    );
};

export default TransitionScreen;
