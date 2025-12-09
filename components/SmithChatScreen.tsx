
import React, { useState, useEffect, useRef } from 'react';
import { User } from '../types';

interface Message {
    role: 'user' | 'smith';
    text: string;
}

interface SmithChatScreenProps {
    onClose: () => void;
    onSendMessage: (text: string) => void;
    latestResponse: string | null;
    isThinking: boolean;
}

const SmithChatScreen: React.FC<SmithChatScreenProps> = ({ onClose, onSendMessage, latestResponse, isThinking }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputText, setInputText] = useState('');
    const [hasStarted, setHasStarted] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const suggestions = [
        "Resuma minha agenda de hoje",
        "Crie um lembrete de reunião",
        "Deixe o C3 preparado para a aula das 13h30",
        "Qual a próxima atividade do plano de aula?"
    ];

    useEffect(() => {
        if (latestResponse) {
            setMessages(prev => {
                // Evita duplicar a última resposta se ela for igual (o que pode acontecer devido a re-renderizações)
                if (prev.length > 0 && prev[prev.length - 1].role === 'smith' && prev[prev.length - 1].text === latestResponse) {
                    return prev;
                }
                return [...prev, { role: 'smith', text: latestResponse }];
            });
        }
    }, [latestResponse]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isThinking]);

    const handleSend = (text: string) => {
        if (!text.trim()) return;
        
        setHasStarted(true);
        setMessages(prev => [...prev, { role: 'user', text: text }]);
        onSendMessage(text);
        setInputText('');
        
        // Manter foco no input
        setTimeout(() => inputRef.current?.focus(), 100);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSend(inputText);
        }
    };

    return (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col animate-fade-in">
            {/* Botão Voltar */}
            <button 
                onClick={onClose}
                className="absolute top-6 right-6 z-50 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full backdrop-blur-md transition-all"
            >
                Voltar
            </button>

            <div className={`flex-grow flex flex-col w-full max-w-4xl mx-auto p-6 transition-all duration-700 ${hasStarted ? 'justify-end pb-24' : 'justify-center items-center'}`}>
                
                {/* Estado Inicial: Título e Descrição */}
                <div className={`text-center transition-all duration-700 ${hasStarted ? 'opacity-0 h-0 overflow-hidden scale-90' : 'opacity-100 scale-100 mb-12'}`}>
                    <div className="mb-6 flex justify-center">
                        <div className="w-20 h-20 border-2 border-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.5)]">
                            <span className="text-4xl font-bold text-cyan-400">S</span>
                        </div>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-4 text-white">
                        Fale com o Smith
                    </h1>
                    <p className="text-xl text-gray-400 font-light">
                        Seu assistente pessoal inteligente.
                    </p>
                </div>

                {/* Sugestões (Apenas Inicial) */}
                {!hasStarted && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl mb-8 animate-fade-in-up">
                        {suggestions.map((s, i) => (
                            <button 
                                key={i}
                                onClick={() => handleSend(s)}
                                className="bg-white/5 hover:bg-white/10 border border-white/10 p-4 rounded-xl text-left text-gray-300 hover:text-cyan-400 transition-all"
                            >
                                {s} →
                            </button>
                        ))}
                    </div>
                )}

                {/* Área de Mensagens (Apenas quando iniciado) */}
                {hasStarted && (
                    <div className="w-full flex-grow overflow-y-auto custom-scrollbar space-y-6 pr-2 mb-6">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
                                <div 
                                    className={`max-w-[80%] p-4 rounded-2xl text-lg leading-relaxed ${
                                        msg.role === 'user' 
                                            ? 'bg-white/10 text-white rounded-br-sm border border-white/5' 
                                            : 'bg-cyan-900/20 text-cyan-100 rounded-bl-sm border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.1)]'
                                    }`}
                                >
                                    {msg.text.split('\n').map((line, i) => <p key={i}>{line}</p>)}
                                </div>
                            </div>
                        ))}
                        {isThinking && (
                            <div className="flex justify-start animate-pulse">
                                <div className="bg-cyan-900/20 p-4 rounded-2xl rounded-bl-sm border border-cyan-500/30">
                                    <div className="flex space-x-2">
                                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                )}

                {/* Input Area */}
                <div className={`w-full max-w-2xl mx-auto relative transition-all duration-700 ${hasStarted ? 'transform-none' : ''}`}>
                    <input
                        ref={inputRef}
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Digite algo para começar"
                        className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-6 pr-14 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all shadow-2xl backdrop-blur-xl text-lg"
                    />
                    <button 
                        onClick={() => handleSend(inputText)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-cyan-600 hover:bg-cyan-500 text-white p-2.5 rounded-full transition-all shadow-lg hover:shadow-cyan-500/30"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                        </svg>
                    </button>
                </div>
                
                <div className="text-center mt-4 text-xs text-gray-600">
                    Pressione Enter para enviar. O Smith pode cometer erros.
                </div>

            </div>
        </div>
    );
};

export default SmithChatScreen;
