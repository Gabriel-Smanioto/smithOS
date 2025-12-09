
import React, { useState } from 'react';

interface TeamCommunicationPanelProps {
    onBack: () => void;
}

const TeamCommunicationPanel: React.FC<TeamCommunicationPanelProps> = ({ onBack }) => {
    const [activeChannel, setActiveChannel] = useState('Geral');
    const [messageInput, setMessageInput] = useState('');

    const channels = [
        { id: 'geral', name: 'Geral', type: 'public', unread: 0 },
        { id: 'pedagogico', name: 'Pedagógico', type: 'public', unread: 2 },
        { id: 'administrativo', name: 'Administrativo', type: 'private', unread: 0 },
        { id: 'eventos', name: 'Eventos & Avisos', type: 'public', unread: 5 },
    ];

    const directMessages = [
        { id: 'vice', name: 'Camila Magrim', status: 'online' },
        { id: 'coord', name: 'Coordenação', status: 'busy' },
        { id: 'sec', name: 'Secretaria', status: 'offline' },
    ];

    const mockMessages = [
        { id: 1, sender: 'Camila Magrim', avatar: 'https://ui-avatars.com/api/?name=Camila+Magrim&background=7c3aed&color=fff', text: 'Bom dia! A reunião de hoje foi remarcada para as 15h.', time: '08:30', isMe: false },
        { id: 2, sender: 'Diretor Reinaldo', avatar: 'https://ui-avatars.com/api/?name=Reinaldo+Pinheiro&background=1e293b&color=fff', text: 'Perfeito, Camila. Já atualizei na minha agenda.', time: '08:35', isMe: true },
        { id: 3, sender: 'Secretaria', avatar: 'https://ui-avatars.com/api/?name=Secretaria&background=059669&color=fff', text: 'Os relatórios de frequência já foram enviados.', time: '09:10', isMe: false },
    ];

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!messageInput.trim()) return;
        // In a real app, this would send data to backend
        console.log("Sending:", messageInput);
        setMessageInput('');
    };

    return (
        <div className="w-full h-full max-w-[1920px] mx-auto p-4 md:p-6 flex flex-col text-white animate-fade-in bg-[#0a0a0a]">
            {/* Header */}
            <header className="flex justify-between items-center mb-4 flex-shrink-0">
                <div className="flex items-center gap-4">
                    <button 
                        onClick={onBack} 
                        className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    </button>
                    <div>
                        <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-3">
                            Comunicação Interna
                        </h2>
                        <p className="text-gray-400 text-sm font-medium">Equipe SENAI</p>
                    </div>
                </div>
            </header>

            <div className="flex-grow flex gap-6 overflow-hidden rounded-3xl border border-white/10 bg-[#151515]">
                {/* Sidebar */}
                <div className="w-80 bg-black/20 border-r border-white/5 flex flex-col">
                    <div className="p-4">
                        <input 
                            type="text" 
                            placeholder="Buscar conversa..." 
                            className="w-full bg-[#252525] border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                        />
                    </div>

                    <div className="flex-grow overflow-y-auto custom-scrollbar p-3 space-y-6">
                        {/* Channels */}
                        <div>
                            <h3 className="px-3 text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Canais</h3>
                            <div className="space-y-1">
                                {channels.map(channel => (
                                    <button 
                                        key={channel.id}
                                        onClick={() => setActiveChannel(channel.name)}
                                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeChannel === channel.name ? 'bg-cyan-500/10 text-cyan-400' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                                    >
                                        <div className="flex items-center gap-2">
                                            <span className="text-lg opacity-70">#</span>
                                            {channel.name}
                                        </div>
                                        {channel.unread > 0 && (
                                            <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{channel.unread}</span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Direct Messages */}
                        <div>
                            <h3 className="px-3 text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Mensagens Diretas</h3>
                            <div className="space-y-1">
                                {directMessages.map(dm => (
                                    <button 
                                        key={dm.id}
                                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
                                    >
                                        <div className="relative">
                                            <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold text-white">
                                                {dm.name.charAt(0)}
                                            </div>
                                            <div className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[#151515] ${
                                                dm.status === 'online' ? 'bg-green-500' : 
                                                dm.status === 'busy' ? 'bg-red-500' : 'bg-gray-500'
                                            }`}></div>
                                        </div>
                                        <span>{dm.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Chat Area */}
                <div className="flex-grow flex flex-col bg-[#1a1a1a]/50">
                    {/* Chat Header */}
                    <div className="h-16 border-b border-white/5 flex items-center px-6 justify-between">
                        <div className="flex items-center gap-2">
                            <span className="text-2xl text-gray-500">#</span>
                            <h3 className="font-bold text-white text-lg">{activeChannel}</h3>
                        </div>
                        <div className="flex -space-x-2">
                            {[1,2,3].map(i => (
                                <div key={i} className="w-8 h-8 rounded-full bg-gray-600 border-2 border-[#1a1a1a]"></div>
                            ))}
                            <div className="w-8 h-8 rounded-full bg-gray-800 border-2 border-[#1a1a1a] flex items-center justify-center text-xs font-bold">+12</div>
                        </div>
                    </div>

                    {/* Messages List */}
                    <div className="flex-grow overflow-y-auto custom-scrollbar p-6 space-y-6">
                        <div className="flex flex-col items-center py-10">
                            <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4 text-3xl">#</div>
                            <h4 className="text-white font-bold text-xl">Bem-vindo ao canal #{activeChannel}!</h4>
                            <p className="text-gray-500 text-sm mt-1">Este é o início da conversa.</p>
                        </div>

                        {mockMessages.map(msg => (
                            <div key={msg.id} className={`flex gap-4 ${msg.isMe ? 'flex-row-reverse' : ''}`}>
                                <img src={msg.avatar} alt={msg.sender} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                                <div className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'} max-w-[70%]`}>
                                    <div className="flex items-baseline gap-2 mb-1">
                                        <span className="font-bold text-sm text-white">{msg.sender}</span>
                                        <span className="text-[10px] text-gray-500">{msg.time}</span>
                                    </div>
                                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                                        msg.isMe 
                                            ? 'bg-cyan-600 text-white rounded-tr-none' 
                                            : 'bg-white/10 text-gray-200 rounded-tl-none'
                                    }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Input Area */}
                    <div className="p-4 border-t border-white/5">
                        <form onSubmit={handleSendMessage} className="relative">
                            <input 
                                type="text" 
                                value={messageInput}
                                onChange={(e) => setMessageInput(e.target.value)}
                                placeholder={`Enviar mensagem em #${activeChannel}...`}
                                className="w-full bg-[#252525] text-white placeholder-gray-500 rounded-xl pl-4 pr-12 py-4 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-shadow"
                            />
                            <button 
                                type="submit"
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                                </svg>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeamCommunicationPanel;
