
import React from 'react';
import { DraggableScrollable } from './DraggableScrollable';

const AdminToolsWidget: React.FC = () => {
    const tools = [
        { 
            icon: '🔒', 
            label: 'Lockdown', 
            bg: 'bg-[#3E2020] hover:bg-[#4E2828]',
            text: 'text-[#FF8A80]',
            border: 'border-red-900/30'
        },
        { 
            icon: '📢', 
            label: 'Broadcast', 
            bg: 'bg-[#1A2332] hover:bg-[#202B3D]',
            text: 'text-[#82B1FF]',
            border: 'border-blue-900/30'
        },
        { 
            icon: '🔄', 
            label: 'Reiniciar Core', 
            bg: 'bg-[#3E2C18] hover:bg-[#4E361E]',
            text: 'text-[#FFB74D]',
            border: 'border-orange-900/30'
        },
        { 
            icon: '🛡️', 
            label: 'Logs Seg.', 
            bg: 'bg-[#1B3320] hover:bg-[#224028]',
            text: 'text-[#69F0AE]',
            border: 'border-green-900/30'
        },
        { 
            icon: '💾', 
            label: 'Backup', 
            bg: 'bg-[#2D1B33] hover:bg-[#382240]',
            text: 'text-[#EA80FC]',
            border: 'border-purple-900/30'
        },
        { 
            icon: '⚙️', 
            label: 'Manutenção', 
            bg: 'bg-[#262626] hover:bg-[#303030]',
            text: 'text-[#BDBDBD]',
            border: 'border-gray-700/30'
        },
        { 
            icon: '📡', 
            label: 'Rede Mesh', 
            bg: 'bg-[#193442] hover:bg-[#214252]',
            text: 'text-cyan-300',
            border: 'border-cyan-800/30'
        },
        { 
            icon: '👥', 
            label: 'Usuários', 
            bg: 'bg-[#2A2A2A] hover:bg-[#363636]',
            text: 'text-gray-300',
            border: 'border-gray-600/30'
        },
    ];

    return (
        <div className="bg-[#121212]/90 backdrop-blur-xl rounded-3xl p-8 flex flex-col h-full shadow-2xl border border-white/10 relative overflow-hidden group w-full select-none">
            <div className="flex items-center justify-between mb-6 relative z-10 flex-shrink-0">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Ferramentas do Sistema</h3>
                <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)] animate-pulse"></div>
            </div>
            
            {/* Scrollable Container - Lista Horizontal */}
            <DraggableScrollable className="flex-grow relative z-10 flex items-center" direction="horizontal">
                <div className="flex space-x-6 h-full items-center pb-2 pl-2">
                    {tools.map((tool, index) => (
                        <button 
                            key={index} 
                            className={`flex flex-col items-center justify-center p-6 rounded-[28px] transition-all duration-300 ${tool.bg} ${tool.text} border-2 ${tool.border} hover:scale-[1.05] hover:shadow-2xl active:scale-95 group/btn h-[140px] w-40 flex-shrink-0 cursor-pointer`}
                        >
                            <span className="text-5xl mb-3 group-hover/btn:scale-110 transition-transform duration-300 drop-shadow-md">{tool.icon}</span>
                            <span className="text-base font-bold tracking-wide text-center leading-tight">{tool.label}</span>
                        </button>
                    ))}
                </div>
            </DraggableScrollable>

            {/* Decorative glow */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>
        </div>
    );
};

export default AdminToolsWidget;
