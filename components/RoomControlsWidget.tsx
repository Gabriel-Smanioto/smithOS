
import React, { useState } from 'react';

const RoomControlsWidget: React.FC = () => {
    const [lights, setLights] = useState(80);
    const [temp, setTemp] = useState(22);
    const [projector, setProjector] = useState(false);

    return (
        <div className="bg-[#1c1c1e]/80 backdrop-blur-xl rounded-[32px] p-6 flex flex-col h-full shadow-xl border border-white/10">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Controles da Sala</h3>

            <div className="grid grid-cols-2 gap-4 flex-grow">
                {/* Projector Card */}
                <div className={`col-span-2 p-5 rounded-2xl border transition-all duration-300 ${projector ? 'bg-cyan-900/20 border-cyan-500/50' : 'bg-white/5 border-white/5'}`}>
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                            <span className="text-2xl">📽️</span>
                            <div>
                                <p className="font-bold text-white">Projetor</p>
                                <p className="text-xs text-gray-400">{projector ? 'HDMI 1 • Ativo' : 'Desligado'}</p>
                            </div>
                        </div>
                        <button 
                            onClick={() => setProjector(!projector)}
                            className={`w-12 h-7 rounded-full p-1 transition-colors ${projector ? 'bg-cyan-500' : 'bg-gray-600'}`}
                        >
                            <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${projector ? 'translate-x-5' : 'translate-x-0'}`}></div>
                        </button>
                    </div>
                    {projector && (
                        <div className="flex gap-2 mt-2">
                            <button className="flex-1 py-2 bg-black/30 rounded-lg text-xs font-bold text-cyan-400 border border-cyan-500/30">HDMI 1</button>
                            <button className="flex-1 py-2 bg-black/30 rounded-lg text-xs font-bold text-gray-400 hover:text-white border border-white/10">HDMI 2</button>
                            <button className="flex-1 py-2 bg-black/30 rounded-lg text-xs font-bold text-gray-400 hover:text-white border border-white/10">Cast</button>
                        </div>
                    )}
                </div>

                {/* Lights */}
                <div className="bg-white/5 border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
                    <div className="flex justify-between items-center">
                        <span className="text-xl">💡</span>
                        <span className="font-mono text-white font-bold">{lights}%</span>
                    </div>
                    <div>
                        <p className="font-bold text-white text-sm mb-3">Iluminação</p>
                        <input 
                            type="range" 
                            min="0" max="100" 
                            value={lights}
                            onChange={(e) => setLights(Number(e.target.value))}
                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                        />
                    </div>
                </div>

                {/* AC */}
                <div className="bg-white/5 border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
                    <div className="flex justify-between items-center">
                        <span className="text-xl">❄️</span>
                        <div className="flex gap-1">
                            <button onClick={() => setTemp(t => t-1)} className="w-6 h-6 bg-white/10 rounded flex items-center justify-center text-white hover:bg-white/20">-</button>
                            <button onClick={() => setTemp(t => t+1)} className="w-6 h-6 bg-white/10 rounded flex items-center justify-center text-white hover:bg-white/20">+</button>
                        </div>
                    </div>
                    <div>
                        <p className="font-bold text-white text-sm">Climatização</p>
                        <p className="text-2xl font-light text-white">{temp}°C</p>
                    </div>
                </div>
            </div>

            {/* Quick Presets */}
            <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-xs font-bold text-gray-500 uppercase mb-3">Modos Rápidos</p>
                <div className="flex gap-3">
                    <button className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold text-gray-300 border border-white/5 transition-colors">
                        Apresentação
                    </button>
                    <button className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold text-gray-300 border border-white/5 transition-colors">
                        Videoconf.
                    </button>
                    <button className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold text-gray-300 border border-white/5 transition-colors">
                        Cinema
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RoomControlsWidget;
