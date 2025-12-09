
import React, { useState } from 'react';
import { potentialUsers } from '../constants';
import { CopyIcon, CheckIcon } from './Icons';
import { DraggableScrollable } from './DraggableScrollable';

const QuickAccessProfilesWidget: React.FC = () => {
    const [copiedRegNum, setCopiedRegNum] = useState<string | null>(null);

    const handleCopy = (regNum: string) => {
        navigator.clipboard.writeText(regNum);
        setCopiedRegNum(regNum);
        setTimeout(() => setCopiedRegNum(null), 2000);
    };

    return (
        <div className="bg-white/60 dark:bg-[#1E1E1E]/60 backdrop-blur-xl rounded-3xl p-6 flex flex-col h-full shadow-xl border border-white/20 w-full select-none">
            <div className="flex justify-between items-center mb-4 flex-shrink-0">
                <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Acesso Rápido</h3>
                <span className="text-[10px] bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded text-gray-500 dark:text-gray-400">{potentialUsers.length} Usuários</span>
            </div>
            
            <DraggableScrollable direction="horizontal" className="flex-grow flex space-x-4 pb-2 items-center">
                {potentialUsers.map(user => (
                    <div key={user.id} className="min-w-[150px] h-[140px] bg-white/40 dark:bg-black/20 p-3 rounded-2xl flex flex-col items-center justify-center text-center border border-gray-100 dark:border-white/5 hover:bg-white/80 dark:hover:bg-white/10 transition-all duration-200 cursor-pointer group relative hover:-translate-y-1 hover:shadow-lg flex-shrink-0">
                        <div className="relative mb-3">
                            <img src={user.defaultProfilePictureUrl} alt={user.name} className="w-12 h-12 rounded-full object-cover border-2 border-gray-300 dark:border-gray-600 group-hover:border-cyan-500 transition-colors pointer-events-none" />
                            <span className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-gray-800 ${user.role === 'Aluno' ? 'bg-emerald-500' : 'bg-blue-500'}`}></span>
                        </div>
                        
                        <p className="font-bold text-gray-900 dark:text-white text-sm truncate w-full px-2">{user.nickname}</p>
                        <p className="text-[10px] uppercase tracking-wider text-cyan-600 dark:text-cyan-400 mb-2 font-bold opacity-80">{user.role}</p>
                        
                        <button 
                            onClick={(e) => { e.stopPropagation(); handleCopy(user.registrationNumber); }}
                            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-200 dark:bg-gray-700 p-1.5 rounded-md hover:bg-cyan-100 dark:hover:bg-cyan-900"
                            title="Copiar matrícula"
                        >
                            {copiedRegNum === user.registrationNumber ? (
                                <CheckIcon className="w-3 h-3 text-green-500" />
                            ) : (
                                <CopyIcon className="w-3 h-3 text-gray-500 dark:text-gray-300" />
                            )}
                        </button>
                    </div>
                ))}
                
                {/* Add placeholder card */}
                <div className="min-w-[100px] h-[140px] border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl flex flex-col items-center justify-center text-gray-400 hover:text-cyan-500 hover:border-cyan-500 transition-colors cursor-pointer hover:bg-cyan-50/50 dark:hover:bg-cyan-900/10 flex-shrink-0">
                    <span className="text-2xl mb-1">+</span>
                    <span className="text-[10px] font-bold uppercase">Novo</span>
                </div>
            </DraggableScrollable>
        </div>
    );
};

export default QuickAccessProfilesWidget;
