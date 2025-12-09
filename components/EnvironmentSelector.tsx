
import React from 'react';
import { DraggableScrollable } from './DraggableScrollable';

interface EnvironmentSelectorProps {
    onSelect: (environment: string) => void;
}

const EnvironmentSelector: React.FC<EnvironmentSelectorProps> = ({ onSelect }) => {
    const environments = [
        {
            category: "Administrativo",
            options: ["Secretaria", "Coordenação", "Recepção", "Portaria", "Sala de Reuniões", "Diretoria"]
        },
        {
            category: "Ensino & Prática",
            options: ["Sala de Aula", "Lab. Informática", "Lab. Redes", "Lab. Eletrônica", "Oficina Mecânica", "Maker Space"]
        },
        {
            category: "Convivência",
            options: ["Biblioteca", "Refeitório", "Cantina", "Auditório", "Espaço de Lazer", "Área de Convivência"]
        },
        {
            category: "Infraestrutura",
            options: ["Corredores", "Estacionamento", "Manutenção", "Almoxarifado", "Servidor (CPD)"]
        }
    ];

    return (
        <div className="relative w-screen h-screen bg-black text-white overflow-hidden flex flex-col items-center justify-center z-50">
             {/* Background Effects */}
             <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-black to-black"></div>
             <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100 contrast-150"></div>
             
             <div className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-cyan-900/20 rounded-full blur-[100px] animate-pulse-slow"></div>
             <div className="absolute bottom-[-10%] left-[-5%] w-[40vw] h-[40vw] bg-blue-900/20 rounded-full blur-[100px]" style={{ animationDelay: '1.5s' }}></div>

             <div className="relative z-10 w-full max-w-[1600px] p-8 flex flex-col h-[95vh]">
                <header className="mb-12 text-center animate-fade-in-down flex-shrink-0">
                    <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400">
                        Configuração de Ambiente
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                        Selecione o local onde este terminal do <strong className="text-cyan-400">SmithOS</strong> está instalado.
                    </p>
                </header>

                <div className="flex-grow overflow-hidden relative rounded-[40px] border border-white/5 bg-white/5 backdrop-blur-md shadow-2xl">
                    <DraggableScrollable className="h-full p-8 md:p-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                            {environments.map((group, idx) => (
                                <div key={idx} className="space-y-4 animate-fade-in-up" style={{ animationDelay: `${idx * 100}ms` }}>
                                    <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-white/10">
                                        <div className={`w-3 h-3 rounded-full ${idx % 2 === 0 ? 'bg-cyan-500' : 'bg-blue-500'}`}></div>
                                        <h3 className="text-sm font-bold text-gray-300 uppercase tracking-widest">
                                            {group.category}
                                        </h3>
                                    </div>
                                    <div className="space-y-4">
                                        {group.options.map((env) => (
                                            <button
                                                key={env}
                                                onClick={() => onSelect(env)}
                                                className="w-full text-left p-6 rounded-2xl bg-[#1c1c1e] hover:bg-[#2c2c2e] border border-white/5 hover:border-cyan-500/30 transition-all duration-200 group relative overflow-hidden active:scale-95 shadow-lg"
                                            >
                                                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                                <div className="relative z-10 flex justify-between items-center">
                                                    <span className="font-bold text-xl text-gray-300 group-hover:text-white transition-colors">
                                                        {env}
                                                    </span>
                                                    <span className="text-cyan-500 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                            <polyline points="9 18 15 12 9 6"></polyline>
                                                        </svg>
                                                    </span>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </DraggableScrollable>
                </div>
                
                <div className="mt-8 text-center text-sm text-gray-600 uppercase tracking-widest animate-fade-in flex-shrink-0 font-bold">
                    SmithOS Environment Setup v1.0
                </div>
             </div>
        </div>
    );
};

export default EnvironmentSelector;
