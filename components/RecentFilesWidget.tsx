import React from 'react';

const RecentFilesWidget: React.FC = () => {
    const files = [
        { icon: '📄', name: 'Relatorio_Mensal.pdf' },
        { icon: '📊', name: 'Apresentacao_SmithOS.pptx' },
        { icon: '📋', name: 'Normas_Seguranca_v2.docx' },
        { icon: '📅', name: 'Cronograma_Projetos.xlsx' },
    ];

    return (
        <div className="bg-white/50 dark:bg-black/20 backdrop-blur-sm rounded-lg p-6 flex flex-col h-full md:col-span-4">
            <h3 className="text-lg font-bold text-cyan-600 dark:text-cyan-400 mb-4 flex-shrink-0">Arquivos Recentes</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 flex-grow">
                {files.map(f => (
                    <div key={f.name} className="flex items-center text-sm bg-gray-200/50 dark:bg-gray-800/50 p-3 rounded-md cursor-pointer hover:bg-gray-300/70 dark:hover:bg-gray-700/70 transition-colors text-gray-900 dark:text-white">
                        <span className="mr-3 text-lg">{f.icon}</span> {f.name}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecentFilesWidget;