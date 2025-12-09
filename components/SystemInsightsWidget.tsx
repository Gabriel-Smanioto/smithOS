
import React, { useState, useEffect, useRef } from 'react';

const insights = [
    { icon: '⚡️', title: 'Eficiência Energética', text: "Pico de energia no Lab. de Redes detectado às 14:00. O sistema de ar condicionado foi ajustado automaticamente para otimizar o consumo.", color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-900/20', border: 'border-amber-500/20' },
    { icon: '🖨️', title: 'Manutenção', text: "Impressora 3D #2 (Setor B) reportou nível crítico de filamento. Uma solicitação de reabastecimento foi gerada para a equipe técnica.", color: 'text-sky-600 dark:text-sky-400', bg: 'bg-sky-100 dark:bg-sky-900/20', border: 'border-sky-500/20' },
    { icon: '🔒', title: 'Segurança', text: "Acesso ao CPD validado biometricamente por 'Admin' às 03:42 AM. Nenhuma anomalia detectada nos sensores de perímetro.", color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-100 dark:bg-emerald-900/20', border: 'border-emerald-500/20' },
];

const SmithOSIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
        <path d="M15.5 8C14.5299 8 13.7942 8.44181 13.25 9.125C12.7058 8.44181 11.9701 8 11 8C9.34315 8 8 9.34315 8 11C8 12.6569 9.34315 14 11 14H13C14.6569 14 16 15.3431 16 17C16 18.6569 14.6569 20 13 20C11.3431 20 10 18.6569 10 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const SystemInsightsWidget: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [startX, setStartX] = useState<number | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex(prev => (prev + 1) % insights.length);
        }, 8000);
        return () => clearInterval(timer);
    }, [currentIndex]); // Reset timer on interaction

    const handleMouseDown = (e: React.MouseEvent) => {
        setStartX(e.clientX);
    };

    const handleMouseUp = (e: React.MouseEvent) => {
        if (startX === null) return;
        
        const diff = startX - e.clientX;
        const threshold = 50; // min distance for swipe

        if (diff > threshold) {
            // Swipe Left (Next)
            setCurrentIndex(prev => (prev + 1) % insights.length);
        } else if (diff < -threshold) {
            // Swipe Right (Prev)
            setCurrentIndex(prev => (prev - 1 + insights.length) % insights.length);
        }
        setStartX(null);
    };

    const handleMouseLeave = () => {
        setStartX(null);
    };

    const item = insights[currentIndex];

    return (
        <div 
            ref={containerRef}
            className="bg-white/60 dark:bg-[#1E1E1E]/60 backdrop-blur-xl rounded-3xl p-6 flex flex-col h-full shadow-xl border border-white/20 relative overflow-hidden w-full cursor-grab active:cursor-grabbing select-none"
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
        >
            <div className="flex items-center justify-between mb-4 z-10 flex-shrink-0 pointer-events-none">
                <div className="flex items-center gap-2">
                    <SmithOSIcon className="w-5 h-5 text-cyan-600 dark:text-cyan-400"/>
                    <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Insights</h3>
                </div>
            </div>
            
            <div className="flex-grow flex flex-col z-10 overflow-hidden pointer-events-none">
                 <div key={currentIndex} className="animate-fade-in h-full flex flex-col">
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 shadow-inner ${item.bg} ${item.color} border ${item.border} flex-shrink-0`}>
                        <span className="text-2xl">{item.icon}</span>
                    </div>
                    <h4 className={`text-lg font-bold mb-2 ${item.color} flex-shrink-0`}>{item.title}</h4>
                    <div className="overflow-y-auto custom-scrollbar pr-2">
                        <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed font-medium">{item.text}</p>
                    </div>
                </div>
            </div>

            <div className="flex space-x-1.5 mt-4 z-10 flex-shrink-0 pointer-events-none">
                {insights.map((_, index) => (
                    <div
                        key={index}
                        className={`h-1 rounded-full transition-all duration-500 ${currentIndex === index ? 'w-6 bg-cyan-500' : 'w-1.5 bg-gray-300 dark:bg-gray-600'}`}
                    />
                ))}
            </div>
            
            {/* Background decoration */}
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-cyan-500/5 to-transparent rounded-tl-full pointer-events-none"></div>
        </div>
    );
};

export default SystemInsightsWidget;
