
import React, { useEffect, useState } from 'react';

interface UserModeSelectorProps {
    onSelectMode: (mode: 'guest' | 'login') => void;
    onCancel: () => void;
}

const UserModeSelector: React.FC<UserModeSelectorProps> = ({ onSelectMode, onCancel }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Trigger entrance animation
        setIsVisible(true);
    }, []);

    return (
        <div 
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-[4px] transition-opacity duration-300 cursor-pointer"
            onClick={onCancel}
        >
            <div 
                className={`w-[320px] md:w-[380px] bg-[#1C1C1E]/90 backdrop-blur-2xl border border-white/10 rounded-[24px] shadow-2xl overflow-hidden transform transition-all duration-300 cubic-bezier(0.2, 0.8, 0.2, 1) flex flex-col cursor-auto ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Content Area */}
                <div className="p-6 pb-8 text-center flex flex-col items-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-gray-700 to-gray-900 rounded-2xl shadow-inner border border-white/5 flex items-center justify-center mb-5">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066 2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    
                    <h3 className="text-[19px] font-semibold text-white mb-2 tracking-tight">Configuração do Terminal</h3>
                    
                    <p className="text-[13px] text-gray-400 leading-relaxed max-w-[260px]">
                        Deseja inicializar este ponto de acesso no Modo Quiosque ou realizar login administrativo?
                    </p>
                </div>

                {/* Actions (Side by Side Pills) */}
                <div className="grid grid-cols-2 gap-3 px-5 pb-5">
                    <button
                        onClick={() => onSelectMode('guest')}
                        className="w-full py-2.5 text-[15px] font-semibold text-white bg-[#007AFF] hover:bg-[#0063CC] active:bg-[#0052AA] rounded-full transition-colors shadow-lg shadow-blue-900/20"
                    >
                        Modo Quiosque
                    </button>
                    <button
                        onClick={() => onSelectMode('login')}
                        className="w-full py-2.5 text-[15px] font-medium text-white/90 bg-[#2C2C2E] hover:bg-[#3A3A3C] active:bg-[#48484A] rounded-full transition-colors"
                    >
                        Fazer Login
                    </button>
                </div>
            </div>
        </div>
    );
};

export default UserModeSelector;
