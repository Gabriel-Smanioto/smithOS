import React from 'react';
import { Card } from './Card';

const SmartDevices: React.FC = () => {
    const devices = [
        { icon: '💡', name: 'Luz Quarto' },
        { icon: '🌡️', name: 'Termostato (22°)' },
        { icon: '🚪', name: 'Porta da Frente' },
        { icon: '🎶', name: 'Música Sala' }
    ];

    return (
        <Card title="Dispositivos Inteligentes">
            <div className="grid grid-cols-2 gap-3 flex-grow">
                {devices.map(device => (
                    <button key={device.name} className="bg-gray-800/80 p-3 rounded-lg text-sm hover:bg-cyan-900/70 transition-colors duration-200 flex flex-col items-center justify-center">
                        <span className="text-2xl">{device.icon}</span>
                        <span className="mt-1">{device.name}</span>
                    </button>
                ))}
            </div>
        </Card>
    );
};

export default SmartDevices;