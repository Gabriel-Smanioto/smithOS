
import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { CloseIcon, LogoutIcon, UserIcon, MissionIcon, AcademicIcon } from './Icons';

interface ProfileModalProps {
    user: User;
    isOpen: boolean;
    onClose: () => void;
    onLogout: () => void;
    onLogin?: () => void; // New prop for triggering login from Guest mode
}

const ProfileModal: React.FC<ProfileModalProps> = ({ user, isOpen, onClose, onLogout, onLogin }) => {
    const [isRendered, setIsRendered] = useState(isOpen);
    const [showContent, setShowContent] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsRendered(true);
            const timer = setTimeout(() => setShowContent(true), 50);
            return () => clearTimeout(timer);
        } else {
            setShowContent(false);
            const timer = setTimeout(() => setIsRendered(false), 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!isRendered) return null;

    const isGuest = user.registrationNumber === 'GUEST';

    return (
        <div 
            className={`fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ease-out ${showContent ? 'opacity-100' : 'opacity-0'}`} 
            onClick={onClose}
        >
            <div 
                className={`bg-white dark:bg-[#1a1a1a] border-2 border-cyan-500/50 w-full max-w-2xl p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,188,212,0.25)] transition-all duration-300 ease-out ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} 
                onClick={e => e.stopPropagation()}
            >
                <header className="flex justify-between items-start mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center space-x-4">
                        <img src={user.profileImageUrl} alt={`Foto de ${user.nickname}`} className="w-24 h-24 rounded-full object-cover border-4 border-cyan-500 shadow-xl" />
                        <div>
                            <h2 className="text-4xl font-extrabold text-cyan-600 dark:text-cyan-400 leading-tight">{user.nickname}</h2>
                            <p className="text-gray-600 dark:text-gray-400 text-lg mt-0.5">{user.name}</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="text-gray-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                        <CloseIcon />
                    </button>
                </header>

                <main className="space-y-6">
                    <div className="p-4 bg-gray-100 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-800">
                        <div className="flex items-center mb-2 text-gray-800 dark:text-gray-300 font-bold"><UserIcon /><span>STATUS PESSOAL (O DNA)</span></div>
                        <p className="text-cyan-600 dark:text-cyan-400 text-lg italic">{user.status}</p>
                    </div>
                    <div className="p-4 bg-gray-100 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-800">
                        <div className="flex items-center mb-2 text-gray-800 dark:text-gray-300 font-bold"><MissionIcon /><span>MISSÃO ESTRATÉGICA</span></div>
                        <p className="text-gray-900 dark:text-white text-base leading-relaxed">{user.mission}</p>
                    </div>
                    
                    {!isGuest && (
                        <div className="p-4 bg-gray-100 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-800">
                            <div className="flex items-center mb-2 text-gray-800 dark:text-gray-300 font-bold"><AcademicIcon /><span>TRILHA ACADÊMICA</span></div>
                            <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 dark:text-gray-300 ml-4">
                                {user.academic.map((item, index) => <li key={index} className="hover:text-cyan-500 dark:hover:text-cyan-300 transition-colors">{item}</li>)}
                            </ul>
                        </div>
                    )}
                </main>
                
                <footer className="mt-8 pt-4 border-t border-gray-200 dark:border-gray-700 flex justify-end">
                    {isGuest ? (
                        <button 
                            onClick={() => { onClose(); onLogin && onLogin(); }} 
                            className="flex items-center space-x-2 bg-cyan-600 hover:bg-cyan-500 transition-colors text-white py-3 px-8 rounded-lg text-sm font-bold shadow-md shadow-cyan-500/20"
                        >
                            <span>Entrar / Adicionar Conta</span>
                        </button>
                    ) : (
                        <button onClick={onLogout} className="flex items-center space-x-2 bg-red-800/80 hover:bg-red-700 transition-colors text-white py-2 px-6 rounded-lg text-sm font-medium shadow-md">
                            <LogoutIcon />
                            <span>Sair do SmithOS</span>
                        </button>
                    )}
                </footer>
            </div>
        </div>
    );
};

export default ProfileModal;