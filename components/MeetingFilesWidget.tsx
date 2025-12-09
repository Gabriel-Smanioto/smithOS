
import React from 'react';

const MeetingFilesWidget: React.FC = () => {
    const files = [
        { name: 'Apresentação_Institucional.pdf', type: 'PDF', size: '4.2 MB' },
        { name: 'Template_Ata_Reuniao.docx', type: 'DOC', size: '1.1 MB' },
        { name: 'Video_Seguranca_Trimestre.mp4', type: 'VID', size: '120 MB' },
    ];

    return (
        <div className="bg-[#1c1c1e]/80 backdrop-blur-xl rounded-[32px] p-6 flex flex-col h-full shadow-xl border border-white/10">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Servidor da Sala</h3>

            <div className="flex-grow space-y-3">
                {files.map((file, i) => (
                    <div key={i} className="flex items-center p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 cursor-pointer transition-colors group">
                        <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-xs font-bold text-gray-400 border border-white/5 mr-3 group-hover:bg-cyan-900/30 group-hover:text-cyan-400">
                            {file.type}
                        </div>
                        <div className="flex-grow min-w-0">
                            <p className="text-white text-sm font-medium truncate">{file.name}</p>
                            <p className="text-gray-500 text-xs">{file.size}</p>
                        </div>
                        <button className="p-2 text-gray-500 hover:text-white">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center gap-4 bg-gradient-to-r from-blue-900/20 to-cyan-900/20 p-4 rounded-2xl border border-blue-500/20">
                    <div className="w-12 h-12 bg-white p-1 rounded-lg">
                        {/* Mock QR */}
                        <div className="w-full h-full bg-black"></div>
                    </div>
                    <div>
                        <p className="text-white font-bold text-sm">Compartilhar Arquivo</p>
                        <p className="text-gray-400 text-xs">Escaneie para enviar para a tela</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MeetingFilesWidget;
