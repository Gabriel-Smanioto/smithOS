import React, { useState, useMemo } from 'react';
import { LibraryReservation, User } from '../types';
import RescheduleMessageModal from './RescheduleMessageModal';

interface ReservationManagementPanelProps {
    reservations: LibraryReservation[];
    users: User[];
    onBack: () => void;
    showToast: (message: string, type?: 'info' | 'error') => void;
}

type EnrichedReservation = LibraryReservation & {
    userName: string;
    userImage: string;
    userRegNum: string;
};

const ReservationManagementPanel: React.FC<ReservationManagementPanelProps> = ({ reservations, users, onBack, showToast }) => {
    const [allReservations, setAllReservations] = useState<EnrichedReservation[]>(() => 
        reservations.map(res => {
            const user = users.find(u => u.id === res.userId);
            return {
                ...res,
                userName: user?.name || 'Usuário Desconhecido',
                userImage: user?.profileImageUrl || '',
                userRegNum: user?.registrationNumber || 'N/A',
            };
        }).sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    );
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<'pending' | 'approved' | 'rejected' | 'all'>('pending');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedReservation, setSelectedReservation] = useState<EnrichedReservation | null>(null);

    const filteredReservations = useMemo(() => {
        return allReservations.filter(res => {
            const matchesFilter = statusFilter === 'all' || res.status === statusFilter;
            const lowercasedSearch = searchTerm.toLowerCase();
            const matchesSearch = !searchTerm || 
                res.userName.toLowerCase().includes(lowercasedSearch) ||
                res.resource.toLowerCase().includes(lowercasedSearch) ||
                res.userRegNum.toLowerCase().includes(lowercasedSearch);
            return matchesFilter && matchesSearch;
        });
    }, [searchTerm, statusFilter, allReservations]);
    
    const handleStatusChange = (reservationId: string, newStatus: 'approved' | 'rejected') => {
        setAllReservations(prev => prev.map(res => 
            res.reservationId === reservationId ? { ...res, status: newStatus } : res
        ));
        const user = allReservations.find(r => r.reservationId === reservationId)?.userName;
        const action = newStatus === 'approved' ? 'aprovada' : 'rejeitada';
        showToast(`Reserva para ${user} foi ${action}.`);
    };

    const handleOpenMessageModal = (reservation: EnrichedReservation) => {
        setSelectedReservation(reservation);
        setIsModalOpen(true);
    };

    const handleSendMessage = (message: string) => {
        console.log(`Sending message to ${selectedReservation?.userName} about ${selectedReservation?.resource}: "${message}"`);
        showToast(`Mensagem enviada para ${selectedReservation?.userName}.`);
        setIsModalOpen(false);
        setSelectedReservation(null);
    };
    
    const statusStyles = {
        pending: { bg: 'bg-yellow-200/40 dark:bg-yellow-900/40', text: 'text-yellow-700 dark:text-yellow-400', label: 'Pendente' },
        approved: { bg: 'bg-green-200/40 dark:bg-green-900/40', text: 'text-green-700 dark:text-green-400', label: 'Aprovada' },
        rejected: { bg: 'bg-red-200/40 dark:bg-red-900/40', text: 'text-red-700 dark:text-red-400', label: 'Rejeitada' },
    };

    return (
        <>
            <div className="w-full h-full max-w-7xl mx-auto p-4 flex flex-col text-gray-900 dark:text-white animate-fade-in">
                {/* Header */}
                <header className="flex-shrink-0 mb-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-3xl font-bold text-cyan-600 dark:text-cyan-400">Gestão de Reservas</h2>
                        <button onClick={onBack} className="flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-lg text-gray-700 dark:text-gray-300 bg-gray-200/50 dark:bg-gray-700/50 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                            <span>← Voltar ao Dashboard</span>
                        </button>
                    </div>
                     <div className="flex items-center bg-white/50 dark:bg-black/20 p-4 rounded-lg border border-gray-200 dark:border-white/10">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Buscar por aluno, recurso ou matrícula..."
                            className="w-full bg-transparent text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none"
                        />
                         <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </div>
                </header>

                 {/* Filters */}
                <nav className="flex-shrink-0 mb-4 flex space-x-2 border-b-2 border-gray-200 dark:border-gray-700">
                    {(['pending', 'approved', 'rejected', 'all'] as const).map(status => (
                        <button 
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={`px-4 py-2 text-sm font-semibold capitalize transition-colors duration-200 -mb-0.5
                                ${statusFilter === status ? 'text-cyan-600 dark:text-cyan-400 border-b-2 border-cyan-500' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
                        >
                            {status === 'pending' ? 'Pendentes' : status === 'approved' ? 'Aprovadas' : status === 'rejected' ? 'Rejeitadas' : 'Todas'}
                        </button>
                    ))}
                </nav>

                {/* Content */}
                <main className="flex-grow overflow-y-auto pr-3 -mr-3">
                    {filteredReservations.length > 0 ? (
                        <div className="space-y-4">
                            {filteredReservations.map(res => (
                                <div key={res.reservationId} className={`border border-gray-300 dark:border-gray-700 rounded-xl p-4 grid grid-cols-1 md:grid-cols-4 gap-4 items-center ${statusStyles[res.status].bg}`}>
                                    <div className="md:col-span-2 flex items-center space-x-4">
                                        <img src={res.userImage} alt={res.userName} className="w-12 h-12 rounded-full object-cover flex-shrink-0" />
                                        <div>
                                            <p className="font-bold text-gray-900 dark:text-white text-lg">{res.userName}</p>
                                            <p className="font-semibold text-gray-800 dark:text-gray-300">{res.resource}</p>
                                            <p className="text-xs text-cyan-700 dark:text-cyan-400">{res.date.split('-').reverse().join('/')} • {res.startTime} - {res.endTime}</p>
                                        </div>
                                    </div>
                                    <div className="text-center">
                                        <span className={`font-bold px-3 py-1 rounded-full text-sm ${statusStyles[res.status].bg} ${statusStyles[res.status].text} border border-current`}>
                                            {statusStyles[res.status].label}
                                        </span>
                                    </div>
                                    <div className="flex flex-col md:flex-row items-center justify-end space-y-2 md:space-y-0 md:space-x-2">
                                        {res.status === 'pending' && (
                                            <>
                                                <button onClick={() => handleStatusChange(res.reservationId, 'approved')} className="w-full md:w-auto px-3 py-2 text-xs font-semibold rounded-lg bg-green-600 hover:bg-green-700 text-white transition-colors">Aprovar</button>
                                                <button onClick={() => handleStatusChange(res.reservationId, 'rejected')} className="w-full md:w-auto px-3 py-2 text-xs font-semibold rounded-lg bg-red-600 hover:bg-red-700 text-white transition-colors">Rejeitar</button>
                                            </>
                                        )}
                                        <button onClick={() => handleOpenMessageModal(res)} className="w-full md:w-auto px-3 py-2 text-xs font-semibold rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white transition-colors">Mensagem</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-10">
                            <p className="text-gray-500 dark:text-gray-400">Nenhuma reserva encontrada para este filtro.</p>
                        </div>
                    )}
                </main>
            </div>
            {selectedReservation && (
                <RescheduleMessageModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSubmit={handleSendMessage}
                    reservation={selectedReservation}
                />
            )}
        </>
    );
};

export default ReservationManagementPanel;