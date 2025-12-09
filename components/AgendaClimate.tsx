import React from 'react';
import { Card } from './Card';

const AgendaClimate: React.FC = () => {
    return (
        <Card title="Agenda & Clima">
            <div className="flex items-center justify-between border-b border-gray-700 pb-3 mb-3">
                <div className="text-4xl font-bold">24°C</div>
                <div className="flex flex-col items-end">
                    <span className="text-sm text-gray-400">Campinas</span>
                    <span className="text-xs text-cyan-400">Ensolarado (Simulado)</span>
                </div>
            </div>
            <div className="space-y-2 text-sm text-gray-300">
                <p>• 14:30 - Reunião com David (Zoom)</p>
                <p>• 16:00 - Foco Estratégico em Projetos</p>
            </div>
        </Card>
    );
};

export default AgendaClimate;