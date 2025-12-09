import React from 'react';

const QuickCommandsWidget: React.FC = () => {
    const commands = [
        { icon: '🎬', name: 'Modo Apresentação' },
        { icon: '☕', name: 'Pedir Café' },
        { icon: '🚨', name: 'Alerta de Segurança' },
        { icon: '📊', name: 'Gerar Relatório' },
    ];

    return (
        <div className="bg-black/20 backdrop-blur-sm rounded-lg p-6 flex flex-col h-full col-span-1">
            <h3 className="text-lg font-bold text-cyan-400 mb-4 flex-shrink-0">Comandos Rápidos</h3>
            <div className="grid grid-cols-2 gap-3 flex-grow">
                {commands.map(c => (
                    <button key={c.name} className="bg-gray-800/80 p-2 rounded-lg hover:bg-cyan-900/70 transition-colors duration-200 flex items-center justify-center text-center text-white">
                        <span className="mr-2 text-2xl">{c.icon}</span>
                        <span className="text-sm">{c.name}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default QuickCommandsWidget;
