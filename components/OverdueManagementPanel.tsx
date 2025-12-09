import React, { useState, useMemo, useEffect } from 'react';
import { LibraryLoan, Book, User } from '../types';
import SendMessageModal from './SendMessageModal';

interface OverdueManagementPanelProps {
    loans: LibraryLoan[];
    books: Book[];
    users: User[];
    onBack: () => void;
    showToast: (message: string, type?: 'info' | 'error') => void;
}

type EnrichedLoan = ReturnType<typeof enrichLoans>[0];

const enrichLoans = (loans: LibraryLoan[], users: User[], books: Book[]) => {
    const today = new Date('2025-11-11T12:00:00');
    return loans.map(loan => {
        const user = users.find(u => u.id === loan.userId);
        const book = books.find(b => b.id === loan.bookId);
        const dueDate = new Date(`${loan.dueDate}T23:59:59`);
        const timeDiff = today.getTime() - dueDate.getTime();
        const daysOverdue = Math.floor(timeDiff / (1000 * 3600 * 24));

        return {
            ...loan,
            userName: user?.name || 'Usuário Desconhecido',
            userImage: user?.profileImageUrl || '',
            userRegNum: user?.registrationNumber || 'N/A',
            bookTitle: book?.title || 'Livro Desconhecido',
            daysOverdue,
            isOverdue: daysOverdue > 0,
        };
    });
};

const OverdueManagementPanel: React.FC<OverdueManagementPanelProps> = ({ loans, books, users, onBack, showToast }) => {
    const [allOverdueLoans, setAllOverdueLoans] = useState(() =>
        enrichLoans(loans, users, books).filter(l => l.isOverdue).sort((a,b) => b.daysOverdue - a.daysOverdue)
    );
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedLoan, setSelectedLoan] = useState<EnrichedLoan | null>(null);

    const filteredLoans = useMemo(() => {
        if (!searchTerm) return allOverdueLoans;
        const lowercasedFilter = searchTerm.toLowerCase();
        return allOverdueLoans.filter(loan =>
            loan.userName.toLowerCase().includes(lowercasedFilter) ||
            loan.bookTitle.toLowerCase().includes(lowercasedFilter) ||
            loan.userRegNum.toLowerCase().includes(lowercasedFilter)
        );
    }, [searchTerm, allOverdueLoans]);

    const handleRegisterReturn = (loanId: string) => {
        setAllOverdueLoans(prev => prev.filter(l => l.loanId !== loanId));
        showToast('Devolução registrada com sucesso!');
    };
    
    const handleSendNotification = (userName: string) => {
        showToast(`Notificação padrão enviada para ${userName}.`);
    };

    const handleOpenMessageModal = (loan: EnrichedLoan) => {
        setSelectedLoan(loan);
        setIsModalOpen(true);
    };
    
    const handleSendMessage = (message: string) => {
        // Here you would integrate with an actual sending service
        console.log(`Sending message to ${selectedLoan?.userName}: "${message}"`);
        showToast(`Mensagem personalizada enviada para ${selectedLoan?.userName}.`);
        setIsModalOpen(false);
        setSelectedLoan(null);
    };

    return (
        <>
            <div className="w-full h-full max-w-7xl mx-auto p-4 flex flex-col text-gray-900 dark:text-white animate-fade-in">
                {/* Header */}
                <header className="flex-shrink-0 mb-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-3xl font-bold text-cyan-600 dark:text-cyan-400">Gestão de Pendências</h2>
                        <button onClick={onBack} className="flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-lg text-gray-700 dark:text-gray-300 bg-gray-200/50 dark:bg-gray-700/50 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                            <span>← Voltar ao Dashboard</span>
                        </button>
                    </div>
                    <div className="flex items-center bg-white/50 dark:bg-black/20 p-4 rounded-lg border border-gray-200 dark:border-white/10">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Buscar por aluno, livro ou matrícula..."
                            className="w-full bg-transparent text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none"
                        />
                         <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </div>
                </header>

                {/* Content */}
                <main className="flex-grow overflow-y-auto pr-3 -mr-3">
                    {filteredLoans.length > 0 ? (
                        <div className="space-y-4">
                            {filteredLoans.map(loan => (
                                <div key={loan.loanId} className="bg-gray-200/50 dark:bg-gray-800/50 border border-gray-300 dark:border-gray-700 rounded-xl p-4 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                                    {/* User and Book Info */}
                                    <div className="md:col-span-2 flex items-center space-x-4">
                                        <img src={loan.userImage} alt={loan.userName} className="w-12 h-12 rounded-full object-cover flex-shrink-0" />
                                        <div>
                                            <p className="font-bold text-gray-900 dark:text-white text-lg">{loan.userName}</p>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">"{loan.bookTitle}"</p>
                                        </div>
                                    </div>

                                    {/* Overdue Status */}
                                    <div className="text-center">
                                        <p className="font-extrabold text-2xl text-red-600 dark:text-red-400">{loan.daysOverdue}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">Dias em Atraso</p>
                                    </div>
                                    
                                    {/* Actions */}
                                    <div className="flex flex-col md:flex-row items-center justify-end space-y-2 md:space-y-0 md:space-x-2">
                                        <button onClick={() => handleSendNotification(loan.userName)} className="w-full md:w-auto px-3 py-2 text-xs font-semibold rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white transition-colors">Notificar</button>
                                        <button onClick={() => handleOpenMessageModal(loan)} className="w-full md:w-auto px-3 py-2 text-xs font-semibold rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white transition-colors">Mensagem</button>
                                        <button onClick={() => handleRegisterReturn(loan.loanId)} className="w-full md:w-auto px-3 py-2 text-xs font-semibold rounded-lg bg-green-600 hover:bg-green-700 text-white transition-colors">Devolvido</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-10">
                            <p className="text-gray-500 dark:text-gray-400">Nenhum item encontrado com os critérios de busca.</p>
                        </div>
                    )}
                </main>
            </div>
            {selectedLoan && (
                <SendMessageModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSubmit={handleSendMessage}
                    user={selectedLoan.userName}
                    book={selectedLoan.bookTitle}
                />
            )}
        </>
    );
};

export default OverdueManagementPanel;