
import React, { useState, useRef, useEffect } from 'react';
import { PowerIcon, SettingsIcon, ChatBubbleIcon, MoreHorizontalIcon, LockIcon } from './Icons';
import { User } from '../types';

interface HeaderControlsProps {
    user: User;
    onProfileClick: () => void;
    onPowerClick: (e: React.MouseEvent) => void;
    onSettingsClick: () => void;
    onChatClick: () => void;
    isGuest?: boolean;
}

const HeaderControls: React.FC<HeaderControlsProps> = ({ user, onProfileClick, onPowerClick, onSettingsClick, onChatClick, isGuest = false }) => {
    const [isMenuExpanded, setIsMenuExpanded] = useState(false);
    const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
    const [passwordInput, setPasswordInput] = useState('');
    const [error, setError] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Fechar menu se clicar fora
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuExpanded(false);
                setPasswordInput('');
                setError(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Focar no input quando abrir
    useEffect(() => {
        if (isMenuExpanded && !isAdminUnlocked) {
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [isMenuExpanded, isAdminUnlocked]);

    const handleMenuClick = () => {
        if (isAdminUnlocked) {
            // Se já estiver desbloqueado, apenas alterna visualização (ou faz nada se quisermos manter aberto)
        } else {
            setIsMenuExpanded(!isMenuExpanded);
        }
    };

    const handlePasswordSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (passwordInput === '3324') {
            setIsAdminUnlocked(true);
            setIsMenuExpanded(false); // Fecha o popover de senha
            setPasswordInput('');
        } else {
            setError(true);
            setPasswordInput('');
            setTimeout(() => setError(false), 1000); // Shake effect timeout logic could go here
        }
    };

    const handleRelock = () => {
        setIsAdminUnlocked(false);
        setIsMenuExpanded(false);
    };

    // Renderização Normal (Não Quiosque OU Quiosque Desbloqueado)
    if (!isGuest || isAdminUnlocked) {
        return (
            <div className="flex items-center space-x-6 animate-fade-in">
                {isGuest && (
                    <button onClick={handleRelock} title="Bloquear Administração" className="bg-red-500/80 p-4 rounded-2xl text-white hover:bg-red-600 transition-all duration-200 shadow-xl border border-red-400/50">
                        <LockIcon className="w-7 h-7" />
                    </button>
                )}
                
                <button onClick={onProfileClick} title={`Perfil do Usuário: ${user.nickname}`} className="group">
                    <img 
                        src={user.profileImageUrl} 
                        alt={`Foto de Perfil de ${user.nickname}`} 
                        className="w-14 h-14 rounded-2xl object-cover border-2 border-cyan-500 cursor-pointer transition-all duration-200 group-hover:scale-105 group-hover:shadow-[0_0_15px_rgba(0,188,212,0.8)] shadow-[0_0_5px_rgba(0,188,212,0.6)]"
                    />
                </button>
                <button onClick={onChatClick} title="Falar com o Smith" className="bg-white/70 dark:bg-gray-800/80 p-4 rounded-2xl text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500 dark:hover:bg-cyan-700 hover:text-white dark:hover:text-white transition-all duration-200 shadow-xl border border-gray-200 dark:border-white/10 active:scale-95">
                    <ChatBubbleIcon className="w-7 h-7" />
                </button>
                <button onClick={onSettingsClick} title="Configurações" className="bg-white/70 dark:bg-gray-800/80 p-4 rounded-2xl text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500 dark:hover:bg-cyan-700 hover:text-white dark:hover:text-white transition-all duration-200 shadow-xl border border-gray-200 dark:border-white/10 active:scale-95">
                    <SettingsIcon className="w-7 h-7" />
                </button>
                <button onClick={onPowerClick} title="Ativar Always On Display (AOD)" className="bg-white/70 dark:bg-gray-800/80 p-4 rounded-2xl text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500 dark:hover:bg-cyan-700 hover:text-white dark:hover:text-white transition-all duration-200 shadow-xl border border-gray-200 dark:border-white/10 active:scale-95">
                    <PowerIcon className="w-7 h-7" />
                </button>
            </div>
        );
    }

    // Renderização Modo Quiosque Bloqueado
    return (
        <div className="relative" ref={menuRef}>
            <button 
                onClick={handleMenuClick} 
                title="Menu Administrativo" 
                className={`bg-white/70 dark:bg-gray-800/80 p-5 rounded-3xl text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500 dark:hover:bg-cyan-700 hover:text-white dark:hover:text-white transition-all duration-200 shadow-xl border border-gray-200 dark:border-white/10 active:scale-95 ${isMenuExpanded ? 'ring-4 ring-cyan-500' : ''}`}
            >
                <MoreHorizontalIcon className="w-8 h-8" />
            </button>

            {/* Password Popover */}
            {isMenuExpanded && (
                <div className="absolute top-20 right-0 w-80 bg-[#1c1c1e] border border-white/10 rounded-3xl shadow-2xl p-6 animate-fade-in-up z-50 backdrop-blur-xl">
                    <form onSubmit={handlePasswordSubmit} className="flex flex-col space-y-4">
                        <label className="text-sm font-bold text-gray-400 uppercase tracking-widest text-center">
                            Acesso Admin
                        </label>
                        <input
                            ref={inputRef}
                            type="password"
                            value={passwordInput}
                            onChange={(e) => {
                                setPasswordInput(e.target.value);
                                setError(false);
                            }}
                            className={`w-full bg-black/50 border rounded-2xl px-4 py-4 text-white text-xl text-center focus:outline-none transition-all ${error ? 'border-red-500 animate-shake' : 'border-white/20 focus:border-cyan-500'}`}
                            placeholder="Senha"
                            maxLength={4}
                        />
                        <button 
                            type="submit"
                            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white text-lg font-bold py-4 rounded-2xl transition-colors active:scale-95"
                        >
                            Desbloquear
                        </button>
                    </form>
                </div>
            )}
            
            <style>{`
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-5px); }
                    75% { transform: translateX(5px); }
                }
                .animate-shake {
                    animation: shake 0.3s ease-in-out;
                }
            `}</style>
        </div>
    );
};

export default HeaderControls;
