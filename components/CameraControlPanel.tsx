
import React, { useState } from 'react';

interface CameraControlPanelProps {
    onBack: () => void;
}

const CameraControlPanel: React.FC<CameraControlPanelProps> = ({ onBack }) => {
    const [selectedCam, setSelectedCam] = useState<number | null>(null);
    const [ptzActive, setPtzActive] = useState(false);

    // Mock Camera Feeds
    const cameras = [
        { id: 1, name: 'Portaria Principal', location: 'Entrada A', status: 'ONLINE', image: 'https://images.unsplash.com/photo-1566232392379-afd9298e6a46?q=80&w=800&auto=format&fit=crop' },
        { id: 2, name: 'Corredor Bloco C', location: 'Bloco C - Térreo', status: 'ONLINE', image: 'https://images.unsplash.com/photo-1577416412292-76799056e30b?q=80&w=800&auto=format&fit=crop' },
        { id: 3, name: 'Pátio Central', location: 'Área Externa', status: 'ONLINE', image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800&auto=format&fit=crop' },
        { id: 4, name: 'Laboratório de Robótica', location: 'Lab. 04', status: 'REC', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&auto=format&fit=crop' },
        { id: 5, name: 'Estacionamento Docentes', location: 'Subsolo', status: 'ONLINE', image: 'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?q=80&w=800&auto=format&fit=crop' },
        { id: 6, name: 'Refeitório', location: 'Área Comum', status: 'MANUTENÇÃO', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=800&auto=format&fit=crop' },
    ];

    const activeCamera = selectedCam ? cameras.find(c => c.id === selectedCam) : cameras[0];

    return (
        <div className="w-full h-full max-w-[1920px] mx-auto p-4 md:p-6 flex flex-col text-white animate-fade-in bg-[#0a0a0a]">
            {/* Header */}
            <header className="flex justify-between items-center mb-6 flex-shrink-0">
                <div className="flex items-center gap-4">
                    <button 
                        onClick={onBack} 
                        className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    </button>
                    <div>
                        <h2 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
                            <span className="w-3 h-3 rounded-full bg-red-600 animate-pulse shadow-[0_0_10px_red]"></span>
                            Central de Monitoramento
                        </h2>
                        <p className="text-gray-400 text-sm font-mono mt-1">SISTEMA DE VIGILÂNCIA UNIFICADO V4.0</p>
                    </div>
                </div>
                
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-red-500/20 transition-colors">
                        Alerta Geral
                    </button>
                    <button className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-cyan-500/20 transition-colors">
                        Gravações
                    </button>
                </div>
            </header>

            {/* Main Layout */}
            <div className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden">
                
                {/* Left: Main Feed & Controls (8 cols) */}
                <div className="lg:col-span-8 flex flex-col gap-4 h-full">
                    {/* Main Feed View */}
                    <div className="flex-grow bg-black rounded-3xl border border-white/10 relative overflow-hidden group shadow-2xl">
                        {activeCamera?.status === 'MANUTENÇÃO' ? (
                            <div className="w-full h-full flex items-center justify-center bg-gray-900">
                                <div className="text-center">
                                    <svg className="w-16 h-16 text-yellow-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                                    <p className="text-gray-500 font-mono">SINAL PERDIDO / MANUTENÇÃO</p>
                                </div>
                            </div>
                        ) : (
                            <>
                                <img 
                                    src={activeCamera?.image} 
                                    alt="Main Feed" 
                                    className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                                />
                                {/* Overlay UI */}
                                <div className="absolute top-6 left-6 flex flex-col gap-1">
                                    <span className="text-xs font-bold bg-black/60 text-white px-2 py-1 rounded border border-white/10 backdrop-blur-md">
                                        {activeCamera?.name.toUpperCase()}
                                    </span>
                                    <span className="text-[10px] font-mono text-gray-300 bg-black/40 px-2 py-0.5 rounded w-fit">
                                        {activeCamera?.location}
                                    </span>
                                </div>
                                <div className="absolute top-6 right-6 flex items-center gap-2">
                                    <div className="px-2 py-1 rounded bg-red-600 text-white text-[10px] font-bold animate-pulse">REC</div>
                                    <div className="px-2 py-1 rounded bg-black/60 text-white text-[10px] font-mono border border-white/10">
                                        {new Date().toLocaleTimeString()}
                                    </div>
                                </div>
                                {/* Crosshair */}
                                <div className="absolute inset-0 border border-white/5 pointer-events-none">
                                    <div className="absolute top-1/2 left-1/2 w-4 h-4 border-t border-l border-white/30 -translate-x-1/2 -translate-y-1/2"></div>
                                    <div className="absolute top-1/2 left-1/2 w-4 h-4 border-b border-r border-white/30 -translate-x-1/2 -translate-y-1/2"></div>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Camera Controls (PTZ) */}
                    <div className="h-48 bg-[#151515] rounded-3xl border border-white/5 p-6 flex gap-8">
                        {/* PTZ Joystick Simulation */}
                        <div className="flex-1 flex items-center justify-center gap-8 border-r border-white/5 pr-8">
                            <div className="relative w-32 h-32 bg-black rounded-full border border-white/10 shadow-inner flex items-center justify-center">
                                <button className="absolute top-2 w-8 h-8 flex items-center justify-center hover:text-cyan-400 text-gray-500 transition-colors" onMouseDown={() => setPtzActive(true)} onMouseUp={() => setPtzActive(false)}>▲</button>
                                <button className="absolute bottom-2 w-8 h-8 flex items-center justify-center hover:text-cyan-400 text-gray-500 transition-colors" onMouseDown={() => setPtzActive(true)} onMouseUp={() => setPtzActive(false)}>▼</button>
                                <button className="absolute left-2 w-8 h-8 flex items-center justify-center hover:text-cyan-400 text-gray-500 transition-colors" onMouseDown={() => setPtzActive(true)} onMouseUp={() => setPtzActive(false)}>◀</button>
                                <button className="absolute right-2 w-8 h-8 flex items-center justify-center hover:text-cyan-400 text-gray-500 transition-colors" onMouseDown={() => setPtzActive(true)} onMouseUp={() => setPtzActive(false)}>▶</button>
                                <div className={`w-12 h-12 rounded-full bg-gray-800 border border-white/5 shadow-xl transition-all ${ptzActive ? 'bg-cyan-900 border-cyan-500/50 scale-90' : ''}`}></div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <span className="text-xs font-bold text-gray-500 uppercase">Zoom</span>
                                <div className="h-24 w-2 bg-black rounded-full relative">
                                    <div className="absolute bottom-0 w-full h-1/2 bg-cyan-600 rounded-full"></div>
                                    <div className="absolute bottom-[50%] left-1/2 -translate-x-1/2 w-4 h-4 bg-white rounded-full shadow-lg cursor-ns-resize"></div>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="flex-1 grid grid-cols-2 gap-3">
                            <button className="bg-white/5 hover:bg-white/10 rounded-xl flex flex-col items-center justify-center gap-2 transition-colors border border-transparent hover:border-white/10">
                                <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                <span className="text-xs text-gray-400 font-bold uppercase">Snapshot</span>
                            </button>
                            <button className="bg-white/5 hover:bg-white/10 rounded-xl flex flex-col items-center justify-center gap-2 transition-colors border border-transparent hover:border-white/10">
                                <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
                                <span className="text-xs text-gray-400 font-bold uppercase">Falar</span>
                            </button>
                            <button className="bg-white/5 hover:bg-white/10 rounded-xl flex flex-col items-center justify-center gap-2 transition-colors border border-transparent hover:border-white/10">
                                <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                                <span className="text-xs text-gray-400 font-bold uppercase">Mobile</span>
                            </button>
                            <button className="bg-red-500/10 hover:bg-red-500/20 rounded-xl flex flex-col items-center justify-center gap-2 transition-colors border border-red-500/20">
                                <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                <span className="text-xs text-red-400 font-bold uppercase">Trancar</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right: Grid Selection (4 cols) */}
                <div className="lg:col-span-4 flex flex-col h-full bg-[#151515] rounded-3xl border border-white/5 overflow-hidden">
                    <div className="p-4 border-b border-white/5 bg-white/5">
                        <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider">Câmeras Disponíveis</h3>
                    </div>
                    <div className="flex-grow overflow-y-auto custom-scrollbar p-3 space-y-3">
                        {cameras.map(cam => (
                            <button 
                                key={cam.id}
                                onClick={() => setSelectedCam(cam.id)}
                                className={`w-full text-left p-3 rounded-xl border transition-all duration-200 flex gap-3 group ${selectedCam === cam.id ? 'bg-cyan-900/20 border-cyan-500/50' : 'bg-black/40 border-white/5 hover:bg-white/5'}`}
                            >
                                <div className="w-24 h-16 bg-black rounded-lg overflow-hidden relative flex-shrink-0">
                                    <img src={cam.image} alt={cam.name} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                                    {cam.status === 'REC' && <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500"></div>}
                                </div>
                                <div className="flex flex-col justify-center">
                                    <span className={`text-sm font-bold truncate ${selectedCam === cam.id ? 'text-cyan-400' : 'text-gray-300'}`}>{cam.name}</span>
                                    <span className="text-xs text-gray-500 font-mono truncate">{cam.location}</span>
                                    <span className={`text-[10px] mt-1 font-bold ${cam.status === 'ONLINE' || cam.status === 'REC' ? 'text-green-500' : 'text-yellow-500'}`}>
                                        ● {cam.status}
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default CameraControlPanel;
