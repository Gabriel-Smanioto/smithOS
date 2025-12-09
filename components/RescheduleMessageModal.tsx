import React, { useState } from 'react';
import { CloseIcon } from './Icons';

interface EnrichedReservation {
  reservationId: string;
  resource: string;
  userName: string;
  date: string;
  startTime: string;
  endTime: string;
}

interface RescheduleMessageModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (message: string) => void;
    reservation: EnrichedReservation;
}

const RescheduleMessageModal: React.FC<RescheduleMessageModalProps> = ({ isOpen, onClose, onSubmit, reservation }) => {
    const [message, setMessage] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (message.trim()) {
            onSubmit(message);
        }
    };

    if (!isOpen) return null;
    
    const formattedDate = reservation.date.split('-').reverse().join('/');

    const quickTemplates = [
        `Olá, ${reservation.userName}! Sua reserva para o recurso "${reservation.resource}" foi APROVADA para o dia ${formattedDate}, das ${reservation.startTime} às ${reservation.endTime}.`,
        `Olá! Infelizmente, o recurso "${reservation.resource}" não está disponível no horário solicitado (${formattedDate}, ${reservation.startTime}). Gostaria de sugerir outro horário?`,
        `Notamos que sua solicitação de reserva para "${reservation.resource}" foi REJEITADA. Por favor, entre em contato para mais detalhes.`
    ];

    return (
        <div 
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" 
            onClick={onClose}
        >
            <div 
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-cyan-500/50 p-6 rounded-xl w-full max-w-lg shadow-2xl animate-fade-in" 
                onClick={e => e.stopPropagation()}
            >
                <header className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-cyan-600 dark:text-cyan-400">Enviar Mensagem sobre Reserva</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Para: {reservation.userName} (recurso: "{reservation.resource}")</p>
                    </div>
                    <button onClick={onClose} className="text-gray-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                        <CloseIcon />
                    </button>
                </header>
                
                <form onSubmit={handleSubmit}>
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Digite sua mensagem aqui..."
                        rows={6}
                        required
                        className="w-full p-3 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-cyan-500 outline-none transition-colors"
                    />

                    <div className="mt-3 text-xs">
                        <p className="text-gray-500 dark:text-gray-400 mb-2">Modelos rápidos:</p>
                        <div className="flex flex-wrap gap-2">
                            {quickTemplates.map((template, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    onClick={() => setMessage(template)}
                                    className="px-2 py-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-md transition-colors"
                                >
                                    {`"${template.substring(0, 25)}..."`}
                                </button>
                            ))}
                        </div>
                    </div>
                    
                    <footer className="flex justify-end mt-6 pt-4 border-t border-gray-200 dark:border-gray-800 space-x-3">
                        <button type="button" onClick={onClose} className="px-6 py-2 text-sm font-medium rounded-lg text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                            Cancelar
                        </button>
                        <button type="submit" disabled={!message.trim()} className="px-6 py-2 text-sm font-medium rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors text-white disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed">
                            Enviar
                        </button>
                    </footer>
                </form>
            </div>
        </div>
    );
};

// FIX: Add default export to resolve the import error.
export default RescheduleMessageModal;
