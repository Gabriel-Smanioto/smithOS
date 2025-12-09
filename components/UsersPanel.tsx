import React, { useState, useEffect } from 'react';
import { getCollectionData } from '../firebaseService';

interface SystemUser {
    id: string;
    name: string;
    role: string;
    registrationNumber: string;
    profileImageUrl?: string;
    permissions: string[];
}

interface UsersPanelProps {
    onBack: () => void;
}

const UsersPanel: React.FC<UsersPanelProps> = ({ onBack }) => {
    const [users, setUsers] = useState<SystemUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchUsers = async () => {
            setLoading(true);
            setError(null);
            try {
                const fetchedUsers = await getCollectionData<SystemUser>('users');
                setUsers(fetchedUsers);
            } catch (err) {
                console.error("Failed to fetch users:", err);
                setError("Não foi possível carregar os usuários. Verifique a configuração do Firebase.");
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    const renderContent = () => {
        if (loading) {
            return <p className="text-gray-400 text-center">Carregando usuários...</p>;
        }
        if (error) {
            return <p className="text-red-400 text-center">{error}</p>;
        }
        if (users.length === 0) {
            return <p className="text-gray-400 text-center">Nenhum usuário encontrado no sistema.</p>;
        }
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {users.map(user => (
                    <div key={user.id} className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 flex flex-col items-center text-center">
                        <img 
                            src={user.profileImageUrl || 'https://i.imgur.com/7D0FHnm.png'} 
                            alt={user.name} 
                            className="w-20 h-20 rounded-full object-cover mb-3 border-2 border-cyan-500/50"
                        />
                        <p className="font-bold text-lg text-white">{user.name}</p>
                        <p className="text-sm text-cyan-400 font-semibold">{user.role}</p>
                        <p className="text-xs text-gray-400 mt-1">Matrícula: {user.registrationNumber}</p>
                        <div className="mt-3 pt-3 border-t border-gray-700 w-full text-left">
                            <p className="text-xs font-semibold text-gray-300 mb-1">Permissões:</p>
                            <div className="flex flex-wrap gap-1 justify-center">
                                {user.permissions && user.permissions.length > 0 ? (
                                    user.permissions.map((perm, i) => (
                                        <span key={i} className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full">{perm}</span>
                                    ))
                                ) : (
                                    <span className="text-xs text-gray-500">Nenhuma</span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    };

    return (
        <div className="w-full h-full max-w-6xl mx-auto p-4 flex flex-col text-white animate-fade-in">
            <header className="flex-shrink-0 mb-6">
                <div className="flex justify-between items-center">
                    <h2 className="text-3xl font-bold text-cyan-400">Gerenciamento de Usuários</h2>
                    <button onClick={onBack} className="flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-lg text-gray-300 bg-gray-700/50 hover:bg-gray-600 transition-colors">
                        <span>← Voltar ao Dashboard</span>
                    </button>
                </div>
            </header>
            <main className="flex-grow overflow-y-auto pr-3 -mr-3">
                {renderContent()}
            </main>
        </div>
    );
};

export default UsersPanel;
