
import React from 'react';

interface TeamChatWidgetProps {
    onOpenChat: () => void;
}

const TeamChatWidget: React.FC<TeamChatWidgetProps> = ({ onOpenChat }) => {
    // Mock data for preview
    const recentMessages = [
        { sender: 'Coord. Pedagógica', text: 'Reunião de conselho confirmada para 14h.', time: '10:30' },
        { sender: 'Manutenção', text: 'Ar condicionado do Lab 3 reparado.', time: '09:15' },
    ];

    return (
        <div className="bg-[#1c1c1e]/80 backdrop-blur-xl rounded-3xl p-6 flex flex-col h-full shadow-xl border border-white/10 w-full select-none group relative overflow-hidden transition-all duration-300 hover:bg-[#1c1c1e]/90">
            {/* Header */}
            <div className="flex items-center justify-between mb-4 z-10 flex-shrink-0">
                <div className="flex items-center gap-2">
                    <div className="bg-cyan-500/20 p-1.5 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                        </svg>
                    </div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Comunicação Interna</h3>
                </div>
                <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse">2 Novas</span>
            </div>

            {/* Messages Preview */}
            <div className="flex-grow space-y-3 z-10 overflow-hidden">
                {recentMessages.map((msg, idx) => (
                    <div key={idx} className="bg-white/5 p-3 rounded-xl border border-white/5 hover:bg-white/10 transition-colors cursor-pointer" onClick={onOpenChat}>
                        <div className="flex justify-between items-baseline mb-1">
                            <span className="text-xs font-bold text-cyan-100">{msg.sender}</span>
                            <span className="text-[10px] text-gray-500">{msg.time}</span>
                        </div>
                        <p className="text-sm text-gray-300 truncate">{msg.text}</p>
                    </div>
                ))}
            </div>

            {/* Action Button */}
            <button 
                onClick={onOpenChat}
                className="mt-4 w-full py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-cyan-900/20 flex items-center justify-center gap-2 group/btn z-10"
            >
                <span>Abrir Chat da Equipe</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
            </button>

            {/* Background Decor */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
        </div>
    );
};

export default TeamChatWidget;
