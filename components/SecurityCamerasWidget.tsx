
import React from 'react';

interface SecurityCamerasWidgetProps {
    onOpenFullView?: () => void;
}

const SecurityCamerasWidget: React.FC<SecurityCamerasWidgetProps> = ({ onOpenFullView }) => {
    return (
        <div className="bg-[#1c1c1e]/80 backdrop-blur-xl rounded-3xl p-6 flex flex-col h-full shadow-xl border border-white/10 relative overflow-hidden group select-none transition-all duration-300 hover:bg-[#1c1c1e]/90">
            {/* Header */}
            <div className="flex items-center justify-between mb-4 z-10">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Monitoramento</h3>
                </div>
                <span className="text-[10px] font-mono text-cyan-500">LIVE</span>
            </div>

            {/* Camera Grid (Mockup) */}
            <div className="grid grid-cols-2 gap-2 flex-grow z-10">
                <div className="relative bg-black rounded-lg overflow-hidden border border-white/5 group/cam cursor-pointer" onClick={onOpenFullView}>
                    <img 
                        src="https://images.unsplash.com/photo-1566232392379-afd9298e6a46?q=80&w=400&auto=format&fit=crop" 
                        alt="Portaria" 
                        className="w-full h-full object-cover opacity-70 group-hover/cam:opacity-100 transition-opacity duration-300"
                    />
                    <div className="absolute top-1 left-1 bg-black/60 px-1.5 py-0.5 rounded text-[8px] text-white font-mono">CAM-01</div>
                </div>
                <div className="relative bg-black rounded-lg overflow-hidden border border-white/5 group/cam cursor-pointer" onClick={onOpenFullView}>
                    <img 
                        src="https://images.unsplash.com/photo-1577416412292-76799056e30b?q=80&w=400&auto=format&fit=crop" 
                        alt="Corredor" 
                        className="w-full h-full object-cover opacity-70 group-hover/cam:opacity-100 transition-opacity duration-300"
                    />
                    <div className="absolute top-1 left-1 bg-black/60 px-1.5 py-0.5 rounded text-[8px] text-white font-mono">CAM-02</div>
                </div>
                <div className="relative bg-black rounded-lg overflow-hidden border border-white/5 group/cam cursor-pointer" onClick={onOpenFullView}>
                    <img 
                        src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=400&auto=format&fit=crop" 
                        alt="Pátio" 
                        className="w-full h-full object-cover opacity-70 group-hover/cam:opacity-100 transition-opacity duration-300"
                    />
                    <div className="absolute top-1 left-1 bg-black/60 px-1.5 py-0.5 rounded text-[8px] text-white font-mono">CAM-03</div>
                </div>
                
                {/* View All Button */}
                <button 
                    onClick={onOpenFullView}
                    className="bg-white/5 hover:bg-white/10 rounded-lg flex flex-col items-center justify-center transition-colors group/btn border border-white/5"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-400 group-hover/btn:text-white mb-1 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                    <span className="text-[9px] font-bold text-gray-500 group-hover/btn:text-gray-300 uppercase">Ver Todas</span>
                </button>
            </div>

            {/* Activity Indicator */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-red-500/0 via-red-500/50 to-red-500/0 opacity-50"></div>
        </div>
    );
};

export default SecurityCamerasWidget;
