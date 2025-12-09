
import React from 'react';
import { DraggableScrollable } from './DraggableScrollable';

const SystemStatusWidget: React.FC = () => {
    const systems = [
        { icon: '🌐', name: 'Rede SENAI', status: '98%', color: 'bg-emerald-500' },
        { icon: '☁️', name: 'Cloud Core', status: '100%', color: 'bg-cyan-500' },
        { icon: '💾', name: 'Storage', status: '45%', color: 'bg-violet-500' },
        { icon: '🌡️', name: 'Temp. CPD', status: '21°C', color: 'bg-orange-500', isTemp: true },
        { icon: '🎥', name: 'Câmeras', status: 'Online', color: 'bg-blue-500' },
        { icon: '🔑', name: 'Acesso Bio', status: 'Ativo', color: 'bg-red-500' },
    ];

    return (
        <div className="bg-white/60 dark:bg-[#1E1E1E]/60 backdrop-blur-xl rounded-3xl p-6 flex flex-col h-full shadow-xl border border-white/20 w-full justify-between overflow-hidden select-none">
            <div className="flex items-center justify-between mb-4 flex-shrink-0">
                <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Status da Rede</h3>
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
            </div>
            
            <DraggableScrollable className="space-y-4 flex-grow pr-2">
                {systems.map((s, i) => (
                    <div key={i} className="group pointer-events-none">
                        <div className="flex justify-between mb-1.5 items-center">
                            <span className="text-sm font-bold text-gray-700 dark:text-gray-200 flex items-center gap-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                                <span className="text-base">{s.icon}</span> {s.name}
                            </span>
                            <span className="text-xs font-mono font-bold text-gray-500 dark:text-gray-400">{s.status}</span>
                        </div>
                        <div className="w-full bg-gray-200/50 dark:bg-gray-700/50 rounded-full h-2 overflow-hidden backdrop-blur-sm">
                            <div 
                                className={`${s.color} h-2 rounded-full transition-all duration-1000 ease-out shadow-[0_0_8px_rgba(0,0,0,0.2)]`} 
                                style={{ width: s.isTemp ? '30%' : (s.status.includes('%') ? s.status : '100%') }}
                            ></div>
                        </div>
                    </div>
                ))}
            </DraggableScrollable>
            
            <div className="mt-4 pt-3 border-t border-gray-300/30 dark:border-gray-700/30 flex-shrink-0">
                <div className="flex justify-between text-[10px] md:text-xs font-mono text-gray-500 dark:text-gray-500 uppercase">
                    <span>Uptime: 14d 02h</span>
                    <span>Ver: 2.5.1</span>
                </div>
            </div>
        </div>
    );
};

export default SystemStatusWidget;
