import React, { useMemo } from 'react';
import { LibraryLoan, LibraryReservation, Book, User } from '../types';

interface LibraryDashboardProps {
    loans: LibraryLoan[];
    reservations: LibraryReservation[];
    books: Book[];
    users: User[];
    onManageOverdue: () => void;
    onManageCurrentLoans: () => void;
    onManageReservations: () => void;
}

const LibraryDashboard: React.FC<LibraryDashboardProps> = ({ loans, reservations, books, users, onManageOverdue, onManageCurrentLoans, onManageReservations }) => {
    
    const today = new Date('2025-11-11T12:00:00'); // App's hardcoded "today"

    const enrichedLoans = useMemo(() => {
        return loans.map(loan => {
            const user = users.find(u => u.id === loan.userId);
            const book = books.find(b => b.id === loan.bookId);
            const dueDate = new Date(`${loan.dueDate}T23:59:59`);
            const timeDiff = dueDate.getTime() - today.getTime();
            const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
            
            let status: 'overdue' | 'due_today' | 'ok' = 'ok';
            if (daysDiff < 0) status = 'overdue';
            else if (daysDiff === 0) status = 'due_today';

            return {
                ...loan,
                userName: user?.name || 'Usuário Desconhecido',
                userImage: user?.profileImageUrl || '',
                bookTitle: book?.title || 'Livro Desconhecido',
                bookAuthor: book?.author || 'Autor Desconhecido',
                daysDiff,
                status,
            };
        });
    }, [loans, users, books, today]);

    const overdueLoans = useMemo(() => {
        return enrichedLoans.filter(loan => loan.status === 'overdue').sort((a,b) => a.daysDiff - b.daysDiff);
    }, [enrichedLoans]);
    
    const currentLoans = useMemo(() => {
        return enrichedLoans.filter(loan => loan.status !== 'overdue').sort((a, b) => a.daysDiff - b.daysDiff);
    }, [enrichedLoans]);

    const enrichedReservations = useMemo(() => {
        return reservations.map(res => {
            const user = users.find(u => u.id === res.userId);
            return {
                ...res,
                userName: user?.name || 'Usuário Desconhecido',
            }
        }).sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }, [reservations, users]);

    const pendingReservationsCount = useMemo(() => {
        return reservations.filter(r => r.status === 'pending').length;
    }, [reservations]);


    return (
        <div className="w-full h-full max-w-7xl p-4 grid grid-cols-1 md:grid-cols-3 auto-rows-min gap-6 animate-fade-in text-gray-900 dark:text-white">
            
            {/* Overdue Items */}
            <button 
                onClick={onManageOverdue}
                className="md:col-span-3 bg-white/50 dark:bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-red-500/30 text-left hover:bg-red-100/50 dark:hover:bg-red-900/20 transition-colors duration-200 group"
            >
                <div className="flex items-center mb-4 justify-between">
                    <div className="flex items-center">
                        <h3 className="text-xl font-bold text-red-600 dark:text-red-400">Pendências Atuais</h3>
                        {overdueLoans.length > 0 && (
                            <span className="ml-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                                {overdueLoans.length}
                            </span>
                        )}
                    </div>
                    <span className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200">Gerenciar →</span>
                </div>

                {overdueLoans.length > 0 ? (
                    <div className="space-y-3">
                        {overdueLoans.slice(0, 2).map(loan => ( // Show a preview
                            <div key={loan.loanId} className="flex items-center justify-between p-3 bg-red-200/40 dark:bg-red-900/40 rounded-lg pointer-events-none">
                                <div className="flex items-center space-x-4">
                                    <img src={loan.userImage} alt={loan.userName} className="w-10 h-10 rounded-full object-cover" />
                                    <div>
                                        <p className="font-semibold">{loan.userName}</p>
                                        <p className="text-sm text-gray-700 dark:text-gray-300">"{loan.bookTitle}"</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-red-600 dark:text-red-400">Atrasado</p>
                                    <p className="text-sm text-gray-700 dark:text-gray-300">({Math.abs(loan.daysDiff)} dias)</p>
                                </div>
                            </div>
                        ))}
                         {overdueLoans.length > 2 && <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-3 pointer-events-none">...e mais {overdueLoans.length - 2} item(s).</p>}
                    </div>
                ) : (
                    <p className="text-gray-600 dark:text-gray-400 pointer-events-none">Nenhum item com devolução atrasada. Ótimo trabalho!</p>
                )}
            </button>

            {/* Current Loans */}
            <button 
                onClick={onManageCurrentLoans}
                className="md:col-span-2 bg-white/50 dark:bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-gray-200 dark:border-white/10 flex flex-col text-left hover:bg-cyan-100/10 dark:hover:bg-cyan-900/10 transition-colors duration-200 group"
            >
                <div className="flex items-center justify-between mb-4 flex-shrink-0">
                    <h3 className="text-xl font-bold text-cyan-600 dark:text-cyan-400">Livros Emprestados ({currentLoans.length})</h3>
                    <span className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200">Gerenciar →</span>
                </div>
                <div className="flex-grow overflow-y-auto pr-2 -mr-2 pointer-events-none">
                    <div className="space-y-2">
                        {currentLoans.slice(0, 3).map(loan => { // Show a preview
                             const statusStyles = {
                                due_today: { text: 'Devolver Hoje', color: 'text-yellow-600 dark:text-yellow-400' },
                                ok: { text: `Em ${loan.daysDiff} dias`, color: 'text-green-600 dark:text-green-400' },
                            };
                            const { text, color } = statusStyles[loan.status];

                            return (
                                <div key={loan.loanId} className="flex justify-between items-center p-2 bg-gray-200/50 dark:bg-gray-800/50 rounded-lg text-sm">
                                    <p className="font-semibold truncate flex-1">{loan.bookTitle}</p>
                                    <p className="text-gray-700 dark:text-gray-300 mx-4">{loan.userName}</p>
                                    <div className={`col-span-1 text-right font-semibold ${color}`}>{text}</div>
                                </div>
                            );
                        })}
                        {currentLoans.length > 3 && <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-3">...e mais {currentLoans.length - 3} item(s).</p>}
                    </div>
                </div>
            </button>

            {/* Reservations */}
            <button 
                onClick={onManageReservations}
                className="md:col-span-1 bg-white/50 dark:bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-gray-200 dark:border-white/10 flex flex-col text-left hover:bg-cyan-100/10 dark:hover:bg-cyan-900/10 transition-colors duration-200 group"
            >
                <div className="flex items-center justify-between mb-4 flex-shrink-0">
                    <h3 className="text-xl font-bold text-cyan-600 dark:text-cyan-400">Reservas</h3>
                    {pendingReservationsCount > 0 && (
                        <span className="ml-3 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded-full">
                            {pendingReservationsCount} Pendente(s)
                        </span>
                    )}
                    <span className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ml-auto">Gerenciar →</span>
                </div>
                <div className="flex-grow overflow-y-auto pr-2 -mr-2 pointer-events-none">
                    <div className="space-y-3">
                         {enrichedReservations.slice(0, 4).map(res => (
                            <div key={res.reservationId} className="p-3 bg-gray-200/50 dark:bg-gray-800/50 rounded-lg">
                                <p className="font-semibold">{res.resource}</p>
                                <p className="text-sm text-gray-700 dark:text-gray-300">{res.userName}</p>
                                <p className="text-xs text-cyan-600 dark:text-cyan-400 mt-1">{res.date.split('-').reverse().join('/')} • {res.startTime} - {res.endTime}</p>
                            </div>
                        ))}
                        {enrichedReservations.length > 4 && <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-3">...e mais {enrichedReservations.length - 4} reserva(s).</p>}
                    </div>
                </div>
            </button>

        </div>
    );
};

export default LibraryDashboard;