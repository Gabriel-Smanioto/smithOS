
import React from 'react';

interface Meeting {
    id: number;
    title: string;
    organizer: string;
    time: string;
    duration: string;
    platform?: 'Teams' | 'Zoom' | 'Meet';
}

interface RoomAgendaWidgetProps {
    status: 'free' | 'busy' | 'soon';
}

const RoomAgendaWidget: React.FC<RoomAgendaWidgetProps> = ({ status }) => {
    // Mock Data
    const nextMeetings: Meeting[] = [
        { id: 1, title: 'Alinhamento Pedagógico', organizer: 'Camila Magrim', time: '14:00', duration: '1h', platform: 'Teams' },
        { id: 2, title: 'Revisão de Projetos', organizer: 'Prof. Oscar', time: '15:30', duration: '45min' },
        { id: 3, title: 'Conselho de Classe', organizer: 'Diretoria', time: '16:30', duration: '1h 30min' },
    ];

    const getStatusColor = () => {
        switch (status) {
            case 'free': return 'from-emerald-500/20 to-emerald-900/10 border-emerald-500/30';
            case 'busy': return 'from-red-500/20 to-red-900/10 border-red-500/30';
            case 'soon': return 'from-yellow-500/20 to-yellow-900/10 border-yellow-500/30';
        }
    };

    const getStatusText = () => {
        switch (status) {
            case 'free': return { text: 'SALA LIVRE', sub: 'Disponível para uso imediato' };
            case 'busy': return { text: 'OCUPADA', sub: 'Reunião em andamento' };
            case 'soon': return { text: 'AGENDADA', sub: 'Próxima reunião em breve' };
        }
    };

    return (
        <div className={`h-full rounded-[32px] p-8 bg-gradient-to-br ${getStatusColor()} border backdrop-blur-xl flex flex-col relative overflow-hidden`}>
            {/* Status Indicator */}
            <div className="flex justify-between items-start mb-10">
                <div>
                    <h2 className="text-4xl font-black text-white tracking-tight mb-1">{getStatusText().text}</h2>
                    <p className="text-white/60 font-medium">{getStatusText().sub}</p>
                </div>
                <div className={`w-4 h-4 rounded-full ${status === 'free' ? 'bg-emerald-500 shadow-[0_0_20px_#10b981]' : 'bg-red-500 shadow-[0_0_20px_#ef4444]'} animate-pulse`}></div>
            </div>

            {/* Next Meeting (Main) */}
            <div className="mb-8">
                <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Próximo Evento</p>
                <div className="bg-black/20 p-6 rounded-2xl border border-white/10 backdrop-blur-md">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-2xl font-bold text-white">{nextMeetings[0].title}</h3>
                        <span className="text-xl font-mono text-cyan-400">{nextMeetings[0].time}</span>
                    </div>
                    <div className="flex items-center gap-3 text-white/70 text-sm mb-4">
                        <span className="flex items-center gap-1"><span className="w-2 h-2 bg-white/50 rounded-full"></span> {nextMeetings[0].organizer}</span>
                        <span>•</span>
                        <span>{nextMeetings[0].duration}</span>
                    </div>
                    
                    {nextMeetings[0].platform && (
                        <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-900/20 flex items-center justify-center gap-2">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M2 12C2 6.48 6.48 2 12 2C17.52 2 22 6.48 22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12ZM15 15.25L18 17V7L15 8.75V15.25ZM13 16V8H6V16H13Z"/></svg>
                            Entrar no {nextMeetings[0].platform}
                        </button>
                    )}
                </div>
            </div>

            {/* Queue */}
            <div className="flex-grow">
                <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Fila do Dia</p>
                <div className="space-y-3">
                    {nextMeetings.slice(1).map(meeting => (
                        <div key={meeting.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                            <div>
                                <p className="font-bold text-white text-sm">{meeting.title}</p>
                                <p className="text-xs text-white/50">{meeting.organizer}</p>
                            </div>
                            <span className="font-mono text-sm text-white/80">{meeting.time}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Actions Footer */}
            <div className="mt-6 grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-2 p-4 bg-white/10 hover:bg-white/20 rounded-2xl border border-white/10 transition-colors group">
                    <div className="w-8 h-8 bg-white text-black flex items-center justify-center rounded-lg">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    </div>
                    <div className="text-left">
                        <p className="text-xs text-white/60 font-bold uppercase">Reserva</p>
                        <p className="text-sm font-bold text-white">Rápida</p>
                    </div>
                </button>
                <button className="flex items-center justify-center gap-2 p-4 bg-white/10 hover:bg-white/20 rounded-2xl border border-white/10 transition-colors">
                    <div className="w-8 h-8 bg-white text-black flex items-center justify-center rounded-lg">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" /></svg>
                    </div>
                    <div className="text-left">
                        <p className="text-xs text-white/60 font-bold uppercase">Check-in</p>
                        <p className="text-sm font-bold text-white">QR Code</p>
                    </div>
                </button>
            </div>
        </div>
    );
};

export default RoomAgendaWidget;
