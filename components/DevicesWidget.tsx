import React from 'react';

const DevicesWidget: React.FC = () => {
    const devices = [
        { icon: '💡', name: 'Luzes', status: 'On' },
        { icon: '❄️', name: 'Clima', status: '22°C' },
        { icon: '🔒', name: 'Trancas', status: 'Fechado' },
        { icon: '🖨️', name: 'Imp. 3D', status: 'Pronto' },
        { icon: '📹', name: 'Câmeras', status: 'Ativo' },
        { icon: '🔊', name: 'Som', status: 'Pausado' },
    ];

    return (
        <div className="bg-white/60 dark:bg-[#1E1E1E]/60 backdrop-blur-xl rounded-3xl p-6 flex flex-col h-full shadow-xl border border-white/20 w-full overflow-hidden relative group transition-all duration-300 hover:bg-white/70 dark:hover:bg-[#1E1E1E]/70">
             <div className="flex items-center justify-between mb-4 z-10 flex-shrink-0">
                <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Dispositivos</h3>
                 <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            </div>

            <div className="grid grid-cols-3 gap-3 flex-grow z-10 content-start">
                {devices.map(d => (
                    <button key={d.name} className="bg-white/40 dark:bg-black/20 p-2 rounded-xl hover:bg-cyan-500/10 hover:border-cyan-500/30 border border-transparent transition-all duration-200 flex flex-col items-center justify-center text-center text-gray-900 dark:text-white h-full min-h-[70px] group/btn">
                        <span className="text-2xl mb-1 group-hover/btn:scale-110 transition-transform">{d.icon}</span>
                        <span className="text-[10px] font-bold uppercase opacity-70">{d.name}</span>
                        <span className="text-[10px] font-medium text-cyan-600 dark:text-cyan-400">{d.status}</span>
                    </button>
                ))}
            </div>
             {/* Decorative gradient */}
             <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-500/10 to-transparent rounded-tr-full pointer-events-none"></div>
        </div>
    );
};

export default DevicesWidget;