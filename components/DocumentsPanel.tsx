import React, { useState, useEffect } from 'react';
import { getCollectionData } from '../firebaseService';

interface Document {
    id: string;
    name: string;
    category: string;
    lastModified: string;
    url: string;
}

interface DocumentsPanelProps {
    onBack: () => void;
}

const DocumentsPanel: React.FC<DocumentsPanelProps> = ({ onBack }) => {
    const [documents, setDocuments] = useState<Document[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchDocs = async () => {
            setLoading(true);
            setError(null);
            try {
                // Assuming you have a 'documents' collection in Firestore
                const docs = await getCollectionData<Document>('documents');
                const formattedDocs = docs.map(d => ({
                    ...d,
                    lastModified: d.lastModified || new Date().toLocaleDateString('pt-BR')
                }));
                setDocuments(formattedDocs);
            } catch (err) {
                console.error("Failed to fetch documents:", err);
                setError("Não foi possível carregar os documentos. Verifique a configuração do Firebase.");
            } finally {
                setLoading(false);
            }
        };
        fetchDocs();
    }, []);

    const renderContent = () => {
        if (loading) {
            return <p className="text-gray-400 text-center">Carregando documentos...</p>;
        }
        if (error) {
            return <p className="text-red-400 text-center">{error}</p>;
        }
        if (documents.length === 0) {
            return <p className="text-gray-400 text-center">Nenhum documento encontrado.</p>;
        }
        return (
            <div className="space-y-3">
                {documents.map(doc => (
                    <a 
                        key={doc.id}
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-4 bg-gray-800/50 border border-gray-700 rounded-lg hover:bg-gray-700/70 transition-colors"
                    >
                        <div>
                            <p className="font-semibold text-white">{doc.name}</p>
                            <p className="text-sm text-cyan-400">{doc.category}</p>
                        </div>
                        <div className="text-right text-sm text-gray-400">
                            <p>Modificado em:</p>
                            <p>{doc.lastModified}</p>
                        </div>
                    </a>
                ))}
            </div>
        );
    };

    return (
        <div className="w-full h-full max-w-4xl mx-auto p-4 flex flex-col text-white animate-fade-in">
            <header className="flex-shrink-0 mb-6">
                <div className="flex justify-between items-center">
                    <h2 className="text-3xl font-bold text-cyan-400">Documentos do Sistema</h2>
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

export default DocumentsPanel;
