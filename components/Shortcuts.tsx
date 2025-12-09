import React, { useState } from 'react';
import { Card } from './Card';
import { Shortcut } from '../types';
import { initialShortcuts } from '../constants';
import { EditIcon, TrashIcon } from './Icons';

const getFaviconUrl = (domain: string) => `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;

const Shortcuts: React.FC = () => {
    const [shortcuts, setShortcuts] = useState<Shortcut[]>(initialShortcuts);
    const [isAddEditModalOpen, setAddEditModalOpen] = useState(false);
    const [isManageModalOpen, setManageModalOpen] = useState(false);
    const [editingShortcut, setEditingShortcut] = useState<Shortcut & { index: number } | null>(null);

    const openAddModal = () => {
        setEditingShortcut(null);
        setAddEditModalOpen(true);
    };

    const openEditModal = (shortcut: Shortcut, index: number) => {
        setEditingShortcut({ ...shortcut, index });
        setManageModalOpen(false);
        setAddEditModalOpen(true);
    };

    const handleFormSubmit = (shortcut: Omit<Shortcut, 'domain'>) => {
        const domain = new URL(shortcut.url).hostname.replace('www.', '');
        const newShortcut = { ...shortcut, domain };
        
        if (editingShortcut !== null) {
            const updatedShortcuts = [...shortcuts];
            updatedShortcuts[editingShortcut.index] = newShortcut;
            setShortcuts(updatedShortcuts);
        } else {
            setShortcuts([...shortcuts, newShortcut]);
        }
        setAddEditModalOpen(false);
    };

    const handleDelete = (index: number) => {
        setShortcuts(shortcuts.filter((_, i) => i !== index));
    };

    return (
        <Card title="Atalhos Estratégicos">
            <div className="grid grid-cols-3 gap-3">
                {shortcuts.map((shortcut, index) => (
                    <a href={shortcut.url} key={index} target="_blank" rel="noopener noreferrer" className="bg-gray-800/80 p-2 rounded-lg text-xs hover:bg-cyan-900/70 transition-colors duration-200 flex flex-col items-center justify-center text-center">
                        <img src={getFaviconUrl(shortcut.domain)} alt={`${shortcut.name} icon`} className="w-6 h-6 mb-1 object-contain" />
                        <span className="truncate w-full">{shortcut.name}</span>
                    </a>
                ))}
            </div>
            <div className="flex space-x-2 mt-auto pt-3">
                <button onClick={openAddModal} className="w-1/2 bg-cyan-700/30 text-cyan-400 p-2 rounded-lg text-xs hover:bg-cyan-700 hover:text-white transition-colors duration-200">
                    + Adicionar
                </button>
                <button onClick={() => setManageModalOpen(true)} className="w-1/2 bg-gray-700/50 text-gray-400 p-2 rounded-lg text-xs hover:bg-gray-600 hover:text-white transition-colors duration-200">
                    Gerenciar Atalhos
                </button>
            </div>
            {isAddEditModalOpen && <AddEditShortcutModal isOpen={isAddEditModalOpen} onClose={() => setAddEditModalOpen(false)} onSubmit={handleFormSubmit} shortcut={editingShortcut} />}
            {isManageModalOpen && <ManageShortcutsModal isOpen={isManageModalOpen} onClose={() => setManageModalOpen(false)} shortcuts={shortcuts} onEdit={openEditModal} onDelete={handleDelete} />}
        </Card>
    );
};

// Sub-components for modals to keep logic clean

interface AddEditModalProps { isOpen: boolean; onClose: () => void; onSubmit: (shortcut: Omit<Shortcut, 'domain'>) => void; shortcut: (Shortcut & { index: number }) | null; }
const AddEditShortcutModal: React.FC<AddEditModalProps> = ({ isOpen, onClose, onSubmit, shortcut }) => {
    const [name, setName] = useState(shortcut?.name || '');
    const [url, setUrl] = useState(shortcut?.url || '');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        let finalUrl = url;
        if (!finalUrl.startsWith('http://') && !finalUrl.startsWith('https://')) {
            finalUrl = `https://${finalUrl}`;
        }
        onSubmit({ name, url: finalUrl });
    };

    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center" onClick={onClose}>
            <div className="bg-gray-900 border border-cyan-500/50 p-6 rounded-xl w-full max-w-md shadow-2xl" onClick={e => e.stopPropagation()}>
                <h3 className="text-xl font-bold text-cyan-400 mb-4">{shortcut ? 'Editar Atalho' : 'Novo Atalho'}</h3>
                <form onSubmit={handleSubmit}>
                    <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Nome (Ex: Figma)" required className="w-full p-2 mb-4 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-cyan-500 focus:border-cyan-500"/>
                    <input type="url" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://figma.com" required className="w-full p-2 mb-6 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-cyan-500 focus:border-cyan-500"/>
                    <div className="flex justify-end space-x-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium rounded-lg text-gray-300 hover:bg-gray-700 transition-colors">Cancelar</button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium rounded-lg bg-cyan-700 hover:bg-cyan-600 transition-colors text-white">{shortcut ? 'Salvar' : 'Adicionar'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


interface ManageModalProps { isOpen: boolean; onClose: () => void; shortcuts: Shortcut[]; onEdit: (shortcut: Shortcut, index: number) => void; onDelete: (index: number) => void; }
const ManageShortcutsModal: React.FC<ManageModalProps> = ({ isOpen, onClose, shortcuts, onEdit, onDelete }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center" onClick={onClose}>
            <div className="bg-gray-900 border border-cyan-500/50 p-6 rounded-xl w-full max-w-lg shadow-2xl" onClick={e => e.stopPropagation()}>
                <h3 className="text-xl font-bold text-cyan-400 mb-4">Gerenciar Atalhos</h3>
                <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
                    {shortcuts.map((s, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                            <div className="flex items-center space-x-3 overflow-hidden">
                                <img src={getFaviconUrl(s.domain)} alt="" className="w-5 h-5 object-contain flex-shrink-0" />
                                <span className="text-sm font-semibold truncate">{s.name}</span>
                            </div>
                            <div className="flex space-x-2 flex-shrink-0">
                                <button onClick={() => onEdit(s, i)} className="p-2 text-cyan-400 hover:text-white"><EditIcon className="w-4 h-4" /></button>
                                <button onClick={() => onDelete(i)} className="p-2 text-red-400 hover:text-white"><TrashIcon className="w-4 h-4" /></button>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-end mt-6">
                    <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium rounded-lg text-gray-300 hover:bg-gray-700 transition-colors">Fechar</button>
                </div>
            </div>
        </div>
    );
};

export default Shortcuts;