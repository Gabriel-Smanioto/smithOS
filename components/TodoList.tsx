import React from 'react';
import { Card } from './Card';

const TodoList: React.FC = () => {
    return (
        <Card title="Lista de Tarefas - Foco Estratégico">
            <ul className="list-disc list-inside text-gray-300 space-y-2 text-sm">
                <li>Preparar slides para o pitch de "Tech & Justiça Social"</li>
                <li>Revisar o capítulo 3 do Código de Defesa do Consumidor</li>
                <li>Brainstorming: 5 modelos de negócios disruptivos com IA</li>
                <li className="text-cyan-400">Ação: "Smith, adicione tarefa: Oratória"</li>
            </ul>
        </Card>
    );
};

export default TodoList;