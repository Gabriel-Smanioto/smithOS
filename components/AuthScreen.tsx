
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { users } from '../constants';
import { User } from '../types';

interface AuthScreenProps {
    onLogin: (user: User) => void;
    selectedEnvironment?: string;
}

// MOCK DATABASE para simulação de registros existentes
const REGISTRY_DATABASE: Record<string, Partial<User>> = {
    '123456': {
        name: 'Carlos Eduardo Silva',
        nickname: 'Prof. Carlos',
        role: 'Professor',
        dateOfBirth: '1980-05-15',
        managedEnvironments: ['Lab. Redes', 'Sala de Aula 1'],
        academic: ['Mestrado em Computação', 'Docente SENAI'],
        status: 'Docente Ativo',
        mission: 'Formar a próxima geração de técnicos.'
    },
    '654321': {
        name: 'Ana Clara Souza',
        nickname: 'Ana',
        role: 'Aluno',
        dateOfBirth: '2005-09-20',
        managedEnvironments: [],
        academic: ['Técnico em Desenv. Sistemas', 'Semestre 2'],
        status: 'Em aula',
        mission: 'Aprender Fullstack.'
    },
    '987654': {
        name: 'Roberto Lima',
        nickname: 'Beto',
        role: 'Funcionário',
        dateOfBirth: '1985-02-10',
        managedEnvironments: ['Almoxarifado', 'Patrimônio'],
        academic: ['Gestão Logística'],
        status: 'Operacional',
        mission: 'Manter a organização do campus.'
    },
    'ALN415G': {
        name: 'Gabriel Henrique Oliveria Smanioto',
        nickname: 'diilps',
        role: 'Aluno',
        dateOfBirth: '2007-10-28',
        managedEnvironments: ['Laboratório de Informática 3', 'Refeitório', 'Biblioteca', 'Lab. UPLAB'],
        academic: ['Técnico em Desenv. Sistemas'],
        status: 'Ativo',
        mission: 'Estudante SENAI'
    },
    'REI758P': {
        name: 'Reinaldo Pinheiro',
        nickname: 'Diretor Reinaldo',
        role: 'Diretor',
        dateOfBirth: '1975-03-12',
        managedEnvironments: ['Diretoria', 'Sala de Reuniões', 'Auditório'],
        academic: ['Doutorado em Gestão Educacional', 'MBA Executivo'],
        status: 'Diretor de Unidade',
        mission: 'Gestão Estratégica e Institucional do SENAI.'
    },
    'CAM999M': {
        name: 'Camila Magrim',
        nickname: 'Vice Camila',
        role: 'Diretor',
        dateOfBirth: '1982-07-22',
        managedEnvironments: ['Diretoria', 'Coordenação'],
        academic: ['Mestrado em Educação'],
        status: 'Vice-Diretora',
        mission: 'Coordenação Pedagógica'
    }
};

// Dados completos dos ambientes categorizados
const ENVIRONMENTS_DATA = {
    "Laboratórios": [
        "Lab. Avaliação Q. Alimentos",
        "Lab. Microbiologia e Controle Qualidade",
        "Lab. Bromatologia",
        "Lab. Informática (Bloco A Superior)",
        "Laboratório Análise de Bebidas",
        "Lab. Microbiologia (Andar do Bloco B/Térreo)",
        "Lab. Informática B1",
        "Lab. Redes",
        "Lab. Sist. Eletrônicos",
        "Laboratório de Instrumentação 1",
        "Laboratório de Informática 4",
        "Laboratório de Informática 3",
        "Laboratório de Informática 2",
        "Laboratório de Informática 1",
        "Lab. Controle de Processos",
        "Lab. Instrumentação II",
        "Lab. UPLAB",
        "Lab. IIOT"
    ],
    "Salas de Aulas": [
        "Sala de Aula 1",
        "Sala de Aula 2",
        "Sala de Aula 3",
        "Sala de Aula 4"
    ],
    "Plantas Industriais": [
        "Planta de Chocolates e Derivados de Leite",
        "Planta de Ração",
        "Planta de Cerveja",
        "Planta de Carnes Quentes",
        "Planta de Carnes",
        "Planta de Leite e Derivados"
    ],
    "Áreas Administrativas e Comuns": [
        "Diretoria",
        "Cozinha Experimental",
        "WC PD (Bloco A Superior)",
        "WC Masc. (Bloco A Superior)",
        "WC Fem. (Bloco A Superior)",
        "Espaço (Bloco A Superior)",
        "Depósito (Bloco A Superior)",
        "Auditório",
        "Coordenação",
        "Dep. Panificação",
        "Panificação e Confeitaria",
        "Apoio",
        "Feminino (Área de Apoio)",
        "S. Direção",
        "Depósito (Andar do Bloco B/Térreo)",
        "S Banho",
        "CPD",
        "Arquivo Morto",
        "Recepção",
        "Portaria",
        "CX.A",
        "Adega",
        "Cabine Primária de Energia",
        "Secretaria",
        "Sala Reuniões",
        "Biblioteca",
        "Vestiário Feminino (Biblioteca)",
        "Sanit. Feminino (Biblioteca)",
        "Sanit. Masculino (Biblioteca)",
        "Coord. Limpeza",
        "Cozinha (Andar do Refeitório)",
        "Copa",
        "Sala Café",
        "Sala AQV",
        "Cantina",
        "Refeitório",
        "Q. Luz",
        "Vestiário Masculino",
        "Sanit. PCD (Andar do Refeitório)",
        "Sala Especialistas",
        "Sanitário Masculino (Bloco C Superior)",
        "Sanit. PCD (Bloco C Superior)",
        "Sanit. Feminino (Bloco C Superior)",
        "Sala de Apoio",
        "MDI",
        "Compressor",
        "Manutenção",
        "Painel Elétrico",
        "CCM",
        "Sala NRI"
    ]
};

const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin, selectedEnvironment }) => {
    const [mode, setMode] = useState<'login' | 'register'>('login');
    const [showManualLogin, setShowManualLogin] = useState(false);
    
    // Login State
    const [loginIdentifier, setLoginIdentifier] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [loginError, setLoginError] = useState('');

    // Register State
    const [regInput, setRegInput] = useState('');
    const [isVerified, setIsVerified] = useState(false);
    
    // Form Fields
    const [name, setName] = useState('');
    const [role, setRole] = useState('');
    const [nickname, setNickname] = useState('');
    const [dob, setDob] = useState('');
    const [managedEnvs, setManagedEnvs] = useState<string[]>([]);
    const [avatarUrl, setAvatarUrl] = useState('https://i.imgur.com/7D0FHnm.png');

    // Estado para o seletor de ambientes
    const [envSearch, setEnvSearch] = useState('');
    const [isEnvListOpen, setIsEnvListOpen] = useState(false);
    const [highlightedIndex, setHighlightedIndex] = useState(0);
    const envInputRef = useRef<HTMLInputElement>(null);
    const envListRef = useRef<HTMLDivElement>(null);

    // Detect default users for the selected environment
    const environmentUsers = useMemo(() => {
        if (!selectedEnvironment) return [];
        return users.filter(u => 
            u.managedEnvironments?.some(env => 
                env.toLowerCase() === selectedEnvironment.toLowerCase() || 
                selectedEnvironment.toLowerCase().includes(env.toLowerCase())
            )
        );
    }, [selectedEnvironment]);

    // Force showing manual login if no default users exist for this environment
    useEffect(() => {
        if (mode === 'login' && environmentUsers.length === 0) {
            setShowManualLogin(true);
        } else {
            setShowManualLogin(false);
        }
    }, [environmentUsers, mode]);

    // Filter logic for environments
    const filteredEnvironments = useMemo(() => {
        const result: { category: string, items: string[] }[] = [];
        const searchLower = envSearch.toLowerCase();

        Object.entries(ENVIRONMENTS_DATA).forEach(([category, items]) => {
            const filteredItems = items.filter(item => 
                item.toLowerCase().includes(searchLower) && 
                !managedEnvs.includes(item)
            );
            if (filteredItems.length > 0) {
                result.push({ category, items: filteredItems });
            }
        });
        return result;
    }, [envSearch, managedEnvs]);

    // Flatten list for keyboard navigation
    const flatFilteredList = useMemo(() => {
        return filteredEnvironments.flatMap(group => group.items);
    }, [filteredEnvironments]);

    // Verifica o banco de dados em tempo real
    const checkRegistry = (code: string) => {
        const data = REGISTRY_DATABASE[code];

        if (data) {
            setName(data.name || '');
            setRole(data.role || '');
            setNickname(data.nickname || '');
            setDob(data.dateOfBirth || '');
            setManagedEnvs(data.managedEnvironments || []);
            setIsVerified(true);
        } else {
            if (isVerified) {
                 setIsVerified(false);
                 setName('');
                 setRole('');
                 setNickname('');
                 setDob('');
                 setManagedEnvs([]);
            }
        }
    };

    const handleManualContinue = () => {
        setIsVerified(true);
        if (!role) setRole('Aluno');
    };

    const handleRegisterSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name) return;

        const newUser: User = {
            id: Date.now(),
            name: name,
            nickname: nickname || name.split(' ')[0],
            registrationNumber: regInput,
            profileImageUrl: avatarUrl,
            status: "Novo Usuário",
            mission: "Integração ao Sistema",
            academic: REGISTRY_DATABASE[regInput]?.academic || ["Ingressante"],
            role: role || 'Visitante',
            dateOfBirth: dob,
            managedEnvironments: managedEnvs,
            permissions: managedEnvs.length > 0 ? ['manage_environments'] : []
        };

        onLogin(newUser);
    };

    const handleLoginSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoginError('');

        // Find user by registration number or nickname (case insensitive)
        // PASSWORD CHECK REMOVED FOR NOW
        const foundUser = users.find(u => 
            (u.registrationNumber === loginIdentifier || u.nickname.toLowerCase() === loginIdentifier.toLowerCase())
        );

        if (foundUser) {
            onLogin(foundUser);
        } else {
            setLoginError('Usuário não encontrado.');
        }
    };

    const resetForm = () => {
        setRegInput('');
        setIsVerified(false);
        setName('');
        setRole('');
        setNickname('');
        setDob('');
        setManagedEnvs([]);
        setEnvSearch('');
        setLoginIdentifier('');
        setLoginPassword('');
        setLoginError('');
    };

    // Environment Handlers
    const addEnvironment = (env: string) => {
        if (!managedEnvs.includes(env)) {
            setManagedEnvs([...managedEnvs, env]);
            setEnvSearch('');
            setHighlightedIndex(0);
        }
        envInputRef.current?.focus();
    };

    const removeEnvironment = (env: string) => {
        setManagedEnvs(managedEnvs.filter(e => e !== env));
    };

    const handleEnvKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setHighlightedIndex(prev => Math.min(prev + 1, flatFilteredList.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setHighlightedIndex(prev => Math.max(prev - 1, 0));
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (flatFilteredList.length > 0) {
                addEnvironment(flatFilteredList[highlightedIndex]);
            }
        } else if (e.key === 'Backspace' && envSearch === '' && managedEnvs.length > 0) {
            removeEnvironment(managedEnvs[managedEnvs.length - 1]);
        }
    };

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (envListRef.current && !envListRef.current.contains(event.target as Node) && 
                envInputRef.current && !envInputRef.current.contains(event.target as Node)) {
                setIsEnvListOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Ensure highlighted index is visible or reset when list changes
    useEffect(() => {
        setHighlightedIndex(0);
    }, [envSearch]);


    return (
        <div className="relative w-screen min-h-screen bg-[#000000] flex items-center justify-center font-sans selection:bg-blue-500/30 overflow-y-auto">
             {/* iOS Style Blurred Background */}
             <div className="absolute inset-0 overflow-hidden fixed">
                 <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a] to-[#000000] z-0"></div>
                 {/* Ambient Orbs */}
                 <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-blue-600/20 rounded-full blur-[120px] animate-pulse-slow"></div>
                 <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-indigo-600/10 rounded-full blur-[120px]" style={{ animationDelay: '2s' }}></div>
             </div>

             <div className="relative z-20 w-full max-w-[1400px] min-h-[90vh] md:h-[800px] flex flex-col md:flex-row my-10 md:my-0">
                
                {/* Left Panel: Navigation/Info (Glass Sidebar) */}
                <div className="w-full md:w-[400px] bg-[#1c1c1e]/60 backdrop-blur-3xl border border-white/5 p-10 md:rounded-l-[48px] md:rounded-r-none rounded-t-[48px] flex flex-col justify-between relative overflow-hidden flex-shrink-0">
                    <div>
                        <div className="flex items-center space-x-4 mb-12">
                             <div className="w-14 h-14 bg-white text-black rounded-2xl flex items-center justify-center shadow-lg shadow-white/10">
                                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
                                    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="currentColor"/>
                                    <path d="M12 6C8.69 6 6 8.69 6 12C6 15.31 8.69 18 12 18C15.31 18 18 15.31 18 12C18 8.69 15.31 6 12 6ZM12 16C9.79 16 8 14.21 8 12C8 9.79 9.79 8 12 8C14.21 8 16 9.79 16 12C16 14.21 14.21 16 12 16Z" fill="currentColor"/>
                                </svg>
                             </div>
                            <span className="font-bold text-3xl tracking-tight text-white">SmithOS</span>
                        </div>
                        
                        <nav className="space-y-4">
                            <button 
                                onClick={() => { setMode('login'); resetForm(); }}
                                className={`w-full text-left px-6 py-6 rounded-[24px] transition-all duration-300 ${mode === 'login' ? 'bg-white text-black shadow-2xl shadow-black/20 scale-105' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                            >
                                <div className="font-bold text-2xl">Entrar</div>
                                <div className={`text-base mt-1 ${mode === 'login' ? 'text-gray-600' : 'text-gray-500'}`}>Acesso administrativo</div>
                            </button>
                            <button 
                                onClick={() => { setMode('register'); resetForm(); }}
                                className={`w-full text-left px-6 py-6 rounded-[24px] transition-all duration-300 ${mode === 'register' ? 'bg-white text-black shadow-2xl shadow-black/20 scale-105' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                            >
                                <div className="font-bold text-2xl">Novo Acesso</div>
                                <div className={`text-base mt-1 ${mode === 'register' ? 'text-gray-600' : 'text-gray-500'}`}>Alunos & Visitantes</div>
                            </button>
                        </nav>
                    </div>
                    
                    <div className="text-sm text-gray-500 font-medium flex items-center space-x-2 opacity-60 mt-8 md:mt-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                        <span>Sistema Operacional v2.7</span>
                    </div>
                </div>

                {/* Right Panel: Content (Glass Card) */}
                <div className="flex-grow bg-[#1c1c1e]/40 backdrop-blur-xl border-t md:border-t-0 md:border-r md:border-b border-white/5 p-6 md:p-16 flex flex-col md:rounded-r-[48px] md:rounded-l-none rounded-b-[48px] overflow-hidden min-h-[500px]">
                    {mode === 'login' ? (
                        <div className="h-full flex flex-col justify-center animate-fade-in max-w-lg mx-auto w-full overflow-y-auto custom-scrollbar">
                            <header className="mb-10 text-center flex-shrink-0">
                                <h2 className="text-5xl font-black text-white tracking-tight mb-3">
                                    {selectedEnvironment ? `Acesso ${selectedEnvironment}` : 'Bem-vindo de volta'}
                                </h2>
                                <p className="text-xl text-gray-400">
                                    {!showManualLogin 
                                        ? "Selecione seu perfil abaixo para entrar." 
                                        : "Insira suas credenciais para continuar."
                                    }
                                </p>
                            </header>
                            
                            {!showManualLogin && environmentUsers.length > 0 ? (
                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 gap-5 max-h-[400px] overflow-y-auto custom-scrollbar pr-2">
                                        {environmentUsers.map(user => (
                                            <button
                                                key={user.id}
                                                onClick={() => onLogin(user)}
                                                className="flex items-center space-x-6 p-6 bg-white/5 border border-white/10 rounded-[28px] hover:bg-white/10 hover:border-cyan-500/50 hover:scale-[1.02] transition-all duration-300 group text-left flex-shrink-0"
                                            >
                                                <img 
                                                    src={user.profileImageUrl} 
                                                    alt={user.nickname} 
                                                    className="w-20 h-20 rounded-full border-4 border-transparent group-hover:border-cyan-500 transition-colors object-cover"
                                                />
                                                <div>
                                                    <h3 className="font-bold text-white text-2xl group-hover:text-cyan-400 transition-colors mb-1">{user.nickname}</h3>
                                                    <p className="text-gray-400 text-lg">{user.role}</p>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                    <button 
                                        onClick={() => setShowManualLogin(true)}
                                        className="text-lg text-cyan-500 hover:text-cyan-400 font-bold mt-6 w-full text-center py-4 hover:bg-white/5 rounded-xl transition-colors flex-shrink-0"
                                    >
                                        Entrar com outra conta
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleLoginSubmit} className="space-y-8 pb-4">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-500 uppercase tracking-wider mb-3 ml-1">Usuário / Matrícula</label>
                                        <input 
                                            type="text" 
                                            value={loginIdentifier}
                                            onChange={e => setLoginIdentifier(e.target.value)}
                                            placeholder="Ex: REI758P"
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white text-xl placeholder-gray-600 focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all outline-none"
                                            autoFocus
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-500 uppercase tracking-wider mb-3 ml-1">Senha (Opcional)</label>
                                        <input 
                                            type="password" 
                                            value={loginPassword}
                                            onChange={e => setLoginPassword(e.target.value)}
                                            placeholder="••••••••"
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white text-xl placeholder-gray-600 focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all outline-none"
                                        />
                                    </div>

                                    {loginError && (
                                        <div className="p-4 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 text-base text-center font-medium animate-fade-in">
                                            {loginError}
                                        </div>
                                    )}

                                    <button 
                                        type="submit"
                                        className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xl py-6 rounded-2xl mt-4 transition-all shadow-xl hover:shadow-blue-500/30 hover:scale-[1.01] active:scale-[0.99]"
                                    >
                                        Entrar no Sistema
                                    </button>
                                    
                                    {environmentUsers.length > 0 && (
                                        <button 
                                            type="button"
                                            onClick={() => setShowManualLogin(false)}
                                            className="text-lg text-gray-500 hover:text-gray-300 w-full text-center mt-4 font-medium"
                                        >
                                            Voltar para usuários padrão
                                        </button>
                                    )}
                                </form>
                            )}
                        </div>
                    ) : (
                        <div className="h-full flex flex-col animate-fade-in overflow-y-auto custom-scrollbar pr-2 max-w-3xl mx-auto w-full">
                            <header className="mb-10 flex-shrink-0">
                                <h2 className="text-5xl font-black text-white tracking-tight mb-3">Identificação</h2>
                                <p className="text-xl text-gray-400">Digite sua matrícula ou um novo código para cadastro.</p>
                            </header>
                            
                            <form onSubmit={handleRegisterSubmit} className="space-y-8 pb-8">
                                {/* 1. Registration / ID Field */}
                                <div className="bg-white/5 p-8 rounded-[40px] border border-white/5 shadow-2xl transition-all duration-300 flex-shrink-0">
                                    <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 ml-1">Número de Registro / Matrícula</label>
                                    <div className="relative">
                                        <input 
                                            type="text" 
                                            value={regInput}
                                            onChange={e => {
                                                const val = e.target.value.toUpperCase();
                                                setRegInput(val);
                                                checkRegistry(val);
                                            }}
                                            className={`w-full bg-black/30 border-none rounded-3xl px-8 py-6 text-3xl font-mono text-white placeholder-gray-600 focus:ring-4 focus:ring-blue-500/30 transition-all`}
                                            placeholder="Ex: 123456"
                                            maxLength={12}
                                        />
                                        
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2">
                                            {isVerified && REGISTRY_DATABASE[regInput] ? (
                                                <div className="w-14 h-14 bg-green-500/20 rounded-2xl flex items-center justify-center text-green-500 animate-fade-in">
                                                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                </div>
                                            ) : regInput.length > 0 && !isVerified ? (
                                                <button 
                                                    type="button"
                                                    onClick={handleManualContinue}
                                                    className="w-auto px-6 h-14 bg-blue-600 hover:bg-blue-500 text-white text-lg font-bold rounded-2xl flex items-center transition-all animate-fade-in shadow-lg"
                                                >
                                                    <span>Continuar</span>
                                                    <svg className="w-6 h-6 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                    </svg>
                                                </button>
                                            ) : null}
                                        </div>
                                    </div>
                                    
                                    {regInput.length > 0 && !REGISTRY_DATABASE[regInput] && !isVerified && (
                                        <p className="mt-4 text-base text-gray-500 animate-fade-in ml-2">
                                            Registro não encontrado. Clique em <strong>Continuar</strong> para configurar manualmente.
                                        </p>
                                    )}
                                    {regInput.length > 0 && REGISTRY_DATABASE[regInput] && (
                                         <p className="mt-4 text-base text-green-400/80 animate-fade-in ml-2 font-bold">
                                            ✓ Registro localizado. Dados carregados.
                                        </p>
                                    )}
                                </div>

                                {/* 2. Auto-filled or Manual Fields */}
                                {isVerified && (
                                    <div className="space-y-8 animate-fade-in-up">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="space-y-3">
                                                <label className="text-sm font-bold text-gray-500 uppercase tracking-wider ml-1">Nome Completo</label>
                                                <input 
                                                    type="text" 
                                                    required
                                                    value={name}
                                                    onChange={e => setName(e.target.value)}
                                                    placeholder="Digite seu nome"
                                                    className={`w-full bg-white/5 border-none rounded-2xl px-6 py-5 text-xl text-white focus:ring-2 focus:ring-blue-500/50 transition-all placeholder-gray-600`}
                                                />
                                            </div>
                                            <div className="space-y-3">
                                                <label className="text-sm font-bold text-gray-500 uppercase tracking-wider ml-1">Apelido / Como chamar</label>
                                                <input 
                                                    type="text" 
                                                    required
                                                    value={nickname}
                                                    onChange={e => setNickname(e.target.value)}
                                                    placeholder="Ex: Gui, Bia..."
                                                    className={`w-full bg-white/5 border-none rounded-2xl px-6 py-5 text-xl text-white focus:ring-2 focus:ring-blue-500/50 transition-all placeholder-gray-600`}
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                             <div className="space-y-3">
                                                <label className="text-sm font-bold text-gray-500 uppercase tracking-wider ml-1">Nascimento</label>
                                                <input 
                                                    type="date" 
                                                    value={dob}
                                                    onChange={e => setDob(e.target.value)}
                                                    className={`w-full bg-white/5 border-none rounded-2xl px-6 py-5 text-xl text-white focus:ring-2 focus:ring-blue-500/50 transition-all`}
                                                />
                                            </div>
                                            <div className="space-y-3 relative">
                                                <label className="text-sm font-bold text-gray-500 uppercase tracking-wider ml-1">Cargo / Função</label>
                                                <div className="relative">
                                                    <select 
                                                        required
                                                        value={role}
                                                        onChange={e => setRole(e.target.value)}
                                                        className="w-full bg-white/5 border-none rounded-2xl px-6 py-5 text-xl text-white focus:ring-2 focus:ring-blue-500/50 transition-all appearance-none cursor-pointer"
                                                    >
                                                        <option value="" disabled className="bg-[#2c2c2e] text-gray-400">Selecione...</option>
                                                        <option value="Aluno" className="bg-[#2c2c2e] text-white">Aluno</option>
                                                        <option value="Professor" className="bg-[#2c2c2e] text-white">Professor</option>
                                                        <option value="Funcionário" className="bg-[#2c2c2e] text-white">Funcionário</option>
                                                        <option value="Diretor" className="bg-[#2c2c2e] text-white">Diretor</option>
                                                    </select>
                                                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                                                        </svg>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Managed Environments (Multi-Select) */}
                                        <div className="space-y-3 relative">
                                            <label className="text-sm font-bold text-gray-500 uppercase tracking-wider ml-1">Ambientes Vinculados</label>
                                            <div 
                                                className={`w-full bg-white/5 rounded-2xl p-3 min-h-[70px] border ${isEnvListOpen ? 'border-blue-500/50' : 'border-transparent'} flex flex-wrap gap-3 items-center`}
                                                onClick={() => { setIsEnvListOpen(true); envInputRef.current?.focus(); }}
                                            >
                                                {managedEnvs.map((env, idx) => (
                                                    <span key={idx} className="text-sm font-bold bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full border border-blue-500/30 flex items-center animate-fade-in">
                                                        {env}
                                                        <button 
                                                            type="button"
                                                            onClick={(e) => { e.stopPropagation(); removeEnvironment(env); }}
                                                            className="ml-3 hover:text-white p-1"
                                                        >
                                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                                                            </svg>
                                                        </button>
                                                    </span>
                                                ))}
                                                
                                                <div className="relative flex-grow min-w-[200px]">
                                                    <input 
                                                        ref={envInputRef}
                                                        type="text"
                                                        value={envSearch}
                                                        onChange={e => {
                                                            setEnvSearch(e.target.value);
                                                            setIsEnvListOpen(true);
                                                        }}
                                                        onKeyDown={handleEnvKeyDown}
                                                        onFocus={() => setIsEnvListOpen(true)}
                                                        placeholder={managedEnvs.length === 0 ? "Selecione ou digite um ambiente..." : ""}
                                                        className="w-full bg-transparent border-none text-white focus:ring-0 placeholder-gray-500 text-lg py-2 px-2"
                                                    />
                                                </div>
                                            </div>
                                            
                                            {/* Custom Dropdown */}
                                            {isEnvListOpen && (
                                                <div 
                                                    ref={envListRef}
                                                    className="absolute top-full left-0 w-full mt-2 bg-[#2c2c2e] border border-white/10 rounded-2xl shadow-2xl z-50 max-h-80 overflow-y-auto custom-scrollbar"
                                                >
                                                    {filteredEnvironments.length > 0 ? (
                                                        filteredEnvironments.map((group, groupIdx) => (
                                                            <div key={groupIdx}>
                                                                <div className="sticky top-0 bg-[#1c1c1e] text-sm font-bold text-gray-500 uppercase tracking-wider px-6 py-3 border-b border-white/5">
                                                                    {group.category}
                                                                </div>
                                                                {group.items.map((item) => {
                                                                    const globalIndex = flatFilteredList.indexOf(item);
                                                                    const isHighlighted = globalIndex === highlightedIndex;
                                                                    
                                                                    return (
                                                                        <div 
                                                                            key={item}
                                                                            onClick={() => addEnvironment(item)}
                                                                            className={`px-6 py-4 text-lg cursor-pointer transition-colors ${isHighlighted ? 'bg-blue-600 text-white' : 'text-gray-200 hover:bg-white/5'}`}
                                                                        >
                                                                            {item}
                                                                        </div>
                                                                    );
                                                                })}
                                                            </div>
                                                        ))
                                                    ) : (
                                                        <div className="p-6 text-center text-gray-500 text-lg">Nenhum ambiente encontrado</div>
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        <button 
                                            type="submit"
                                            className="w-full bg-white hover:bg-gray-100 text-black font-bold text-2xl py-6 rounded-2xl mt-8 transition-all shadow-xl hover:scale-[1.01] active:scale-[0.99]"
                                        >
                                            Confirmar Acesso
                                        </button>
                                    </div>
                                )}
                            </form>
                        </div>
                    )}
                </div>
             </div>
        </div>
    );
};

export default AuthScreen;
