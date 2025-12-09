
import React, { useState, useEffect } from 'react';
import { CloseIcon } from './Icons';
import { useTheme } from '../contexts/ThemeContext';

interface GoogleUser {
    email: string;
    name: string;
    picture: string;
}

interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
    googleUser: GoogleUser | null;
    onGoogleSignIn: () => void;
    onGoogleSignOut: () => void;
    aiEndpoint: string;
    onSaveAiEndpoint: (url: string) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, googleUser, onGoogleSignIn, onGoogleSignOut, aiEndpoint, onSaveAiEndpoint }) => {
    const { theme, setTheme } = useTheme();
    const [localAiEndpoint, setLocalAiEndpoint] = useState(aiEndpoint);

    useEffect(() => {
        setLocalAiEndpoint(aiEndpoint);
    }, [aiEndpoint, isOpen]);

    const handleAiEndpointChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLocalAiEndpoint(e.target.value);
    };

    const handleSave = () => {
        onSaveAiEndpoint(localAiEndpoint);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" 
            onClick={onClose}
        >
            <div 
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-cyan-500/50 p-6 rounded-xl w-full max-w-lg shadow-2xl animate-fade-in flex flex-col max-h-[90vh]" 
                onClick={e => e.stopPropagation()}
            >
                <header className="flex justify-between items-center mb-6 flex-shrink-0">
                    <h3 className="text-xl font-bold text-cyan-600 dark:text-cyan-400">Configurações</h3>
                    <button onClick={onClose} className="text-gray-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                        <CloseIcon />
                    </button>
                </header>
                
                <div className="flex-grow overflow-y-auto pr-2 -mr-2 space-y-6">
                    {/* --- SEÇÃO DE APARÊNCIA --- */}
                    <div>
                        <h4 className="text-lg font-semibold text-cyan-600 dark:text-cyan-300 mb-2">Aparência</h4>
                        <div className="p-4 bg-gray-100 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg flex items-center justify-between">
                            <p className="font-semibold text-gray-800 dark:text-white">Tema</p>
                            <div className="flex items-center space-x-2 p-1 bg-gray-200 dark:bg-gray-700 rounded-lg">
                                <button 
                                    onClick={() => setTheme('light')}
                                    className={`px-4 py-1 text-sm font-medium rounded-md transition-colors ${theme === 'light' ? 'bg-white text-gray-900 shadow' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
                                >
                                    Claro
                                </button>
                                <button 
                                    onClick={() => setTheme('dark')}
                                    className={`px-4 py-1 text-sm font-medium rounded-md transition-colors ${theme === 'dark' ? 'bg-gray-900 text-white shadow' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
                                >
                                    Escuro
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* --- SEÇÃO DE CONEXÃO IA --- */}
                    <div>
                        <h4 className="text-lg font-semibold text-cyan-600 dark:text-cyan-300 mb-2">Conexão IA Local</h4>
                        <div className="p-4 bg-gray-100 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg">
                            <label htmlFor="aiEndpoint" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Endpoint da API (ngrok ou local IP)
                            </label>
                            <input 
                                type="text" 
                                id="aiEndpoint"
                                value={localAiEndpoint} 
                                onChange={handleAiEndpointChange} 
                                className="w-full p-2 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-cyan-500 outline-none text-sm"
                                placeholder="Ex: https://xxxx.ngrok-free.app"
                            />
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                                Certifique-se de que o LM Studio (ou outro servidor) está rodando e acessível neste endereço. 
                                <br />
                                <span className="font-bold text-red-500 dark:text-red-400">Importante:</span> Ative a opção <span className="font-bold">"Enable CORS"</span> nas configurações do servidor (Server) do LM Studio para permitir a conexão pelo navegador.
                            </p>
                        </div>
                    </div>

                    {/* --- SEÇÃO DE INTEGRAÇÕES --- */}
                    <div>
                        <h4 className="text-lg font-semibold text-cyan-600 dark:text-cyan-300 mb-2">Integrações</h4>
                        <div className="p-4 bg-gray-100 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg">
                            {googleUser ? (
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <img src={googleUser.picture} alt="Google profile" className="w-10 h-10 rounded-full" />
                                        <div>
                                            <p className="font-semibold text-gray-900 dark:text-white">{googleUser.name}</p>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">{googleUser.email}</p>
                                        </div>
                                    </div>
                                    <button onClick={onGoogleSignOut} className="px-4 py-2 text-sm font-medium rounded-lg text-red-300 bg-red-800/50 hover:bg-red-700 transition-colors">
                                        Desconectar
                                    </button>
                                </div>
                            ) : (
                                <div className="flex items-center justify-between">
                                    <p className="text-gray-700 dark:text-gray-300 text-sm">Conecte sua conta para integrar serviços.</p>
                                    <button onClick={onGoogleSignIn} className="flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-lg bg-white/90 hover:bg-white text-black transition-colors shadow">
                                        <svg className="w-5 h-5" viewBox="0 0 48 48"><path fill="#4285F4" d="M24 9.5c3.9 0 6.9 1.6 9.2 3.8l6.9-6.9C35.9 2.5 30.5 0 24 0 14.9 0 7.3 5.4 3 13l8.4 6.5C13.2 13.2 18.2 9.5 24 9.5z"></path><path fill="#34A853" d="M46.2 25.4c0-1.7-.2-3.4-.5-5H24v9.5h12.5c-.5 3.1-2.9 6.2-6.2 8.2l7.7 6C42.8 39.4 46.2 33 46.2 25.4z"></path><path fill="#FBBC05" d="M11.4 19.5c-1-3.1-1-6.5 0-9.6L3 3.4C-1 10.3-1 19.3 3 26.1l8.4-6.6z"></path><path fill="#EA4335" d="M24 48c6.5 0 11.9-2.1 15.9-6.3l-7.7-6c-2.3 1.6-5.2 2.5-8.2 2.5-6 0-11-3.7-12.8-9.2L3 34.6C7.3 42.6 14.9 48 24 48z"></path><path fill="none" d="M0 0h48v48H0z"></path></svg>
                                        <span>Conectar Google</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <footer className="flex justify-end mt-6 pt-4 border-t border-gray-200 dark:border-gray-800 space-x-3 flex-shrink-0">
                    <button type="button" onClick={onClose} className="px-6 py-2 text-sm font-medium rounded-lg text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                        Cancelar
                    </button>
                    <button type="button" onClick={handleSave} className="px-6 py-2 text-sm font-medium rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors text-white">
                        Salvar e Fechar
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default SettingsModal;
