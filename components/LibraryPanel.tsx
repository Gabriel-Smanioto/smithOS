
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { User, Book } from '../types';
import { books } from '../constants';
import { DraggableScrollable } from './DraggableScrollable';
import LibraryScreensaver from './LibraryScreensaver';

interface LibraryPanelProps {
    user: User;
    onLogout: () => void;
    onRequestLogin: () => void;
}

const LibraryPanel: React.FC<LibraryPanelProps> = ({ user, onLogout, onRequestLogin }) => {
    const [activeSlide, setActiveSlide] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');
    const [isIdle, setIsIdle] = useState(false);
    const [randomBook, setRandomBook] = useState<Book | null>(null);
    const [occupancy, setOccupancy] = useState(12); // Mock occupancy
    const [aiQuery, setAiQuery] = useState('');
    const [aiResponse, setAiResponse] = useState<string | null>(null);
    const [isAiThinking, setIsAiThinking] = useState(false);

    // Swipe Refs
    const dragStartX = useRef<number | null>(null);
    const minSwipeDistance = 50;

    const slidesCount = 5;
    const isGuest = user.registrationNumber === 'GUEST';

    // Categories
    const categories = [
        { id: 'ficcao', name: 'Ficção', color: 'bg-purple-600', icon: '📖' },
        { id: 'suspense', name: 'Suspense', color: 'bg-red-700', icon: '🕵️' },
        { id: 'biografia', name: 'Biografias', color: 'bg-amber-600', icon: '👤' },
        { id: 'filosofia', name: 'Filosofia', color: 'bg-blue-700', icon: '🤔' },
        { id: 'ciencias', name: 'Ciências', color: 'bg-emerald-600', icon: '🧬' },
        { id: 'juvenil', name: 'Juvenil', color: 'bg-pink-600', icon: '✨' },
        { id: 'hq', name: 'HQs', color: 'bg-yellow-500', icon: '🗯️' },
        { id: 'fantasia', name: 'Fantasia', color: 'bg-indigo-600', icon: '🐉' },
    ];

    // Filter books based on search
    const filteredBooks = useMemo(() => {
        if (!searchTerm) return [];
        const lower = searchTerm.toLowerCase();
        return books.filter(b => 
            b.title.toLowerCase().includes(lower) || 
            b.author.toLowerCase().includes(lower) ||
            b.genre.toLowerCase().includes(lower) ||
            b.keywords?.some(k => k.toLowerCase().includes(lower))
        );
    }, [searchTerm]);

    // Top Books (Simulated ranking)
    const topBooks = useMemo(() => {
        return [...books].sort((a, b) => (b.loanCount || 0) - (a.loanCount || 0)).slice(0, 5);
    }, []);

    // New Arrivals (Simulated by ID order)
    const newArrivals = useMemo(() => {
        return [...books].reverse().slice(0, 6); // Fits nicely in 2x3 or 3x2
    }, []);

    // Idle Timer
    useEffect(() => {
        let timeout: any;
        const resetTimer = () => {
            setIsIdle(false);
            clearTimeout(timeout);
            timeout = setTimeout(() => setIsIdle(true), 60000); // 1 min idle
        };

        window.addEventListener('mousemove', resetTimer);
        window.addEventListener('touchstart', resetTimer);
        window.addEventListener('click', resetTimer);
        
        resetTimer();
        
        // Random Book Generator
        setRandomBook(books[Math.floor(Math.random() * books.length)]);

        // Occupancy simulator
        const occInterval = setInterval(() => {
            setOccupancy(prev => Math.max(0, prev + Math.floor(Math.random() * 3) - 1));
        }, 10000);

        return () => {
            clearTimeout(timeout);
            clearInterval(occInterval);
            window.removeEventListener('mousemove', resetTimer);
            window.removeEventListener('touchstart', resetTimer);
            window.removeEventListener('click', resetTimer);
        };
    }, []);

    const handleAiSearch = () => {
        if (!aiQuery.trim()) return;
        setIsAiThinking(true);
        setAiResponse(null);
        
        setTimeout(() => {
            setIsAiThinking(false);
            // Simple mock response logic
            const lowerQuery = aiQuery.toLowerCase();
            let recommendation = "";
            
            if (lowerQuery.includes('amor') || lowerQuery.includes('romance')) {
                recommendation = "Para histórias de amor, sugiro 'Dom Casmurro' (será que traiu?) ou 'Orgulho e Preconceito'.";
            } else if (lowerQuery.includes('futuro') || lowerQuery.includes('tecnologia')) {
                recommendation = "Você vai gostar de 'Neuromancer' ou 'Eu, Robô'.";
            } else if (lowerQuery.includes('medo') || lowerQuery.includes('terror')) {
                recommendation = "'It: A Coisa' é um clássico aterrorizante. Se preferir algo gótico, tente 'Drácula'.";
            } else {
                recommendation = `Interessante busca sobre "${aiQuery}". Que tal explorar nossa seção de ${books[Math.floor(Math.random() * books.length)].genre}?`;
            }
            
            setAiResponse(recommendation);
        }, 1500);
    };

    // --- SWIPE LOGIC ---
    const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
        // Only trigger on the main container background or non-interactive elements
        const target = e.target as HTMLElement;
        if (target.closest('button') || target.closest('input') || target.closest('.no-swipe')) return;

        const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
        dragStartX.current = clientX;
    };

    const handleMouseUp = (e: React.MouseEvent | React.TouchEvent) => {
        if (dragStartX.current === null) return;

        const clientX = 'changedTouches' in e ? e.changedTouches[0].clientX : (e as React.MouseEvent).clientX;
        const distance = dragStartX.current - clientX;
        
        if (distance > minSwipeDistance) {
            // Swipe Left -> Next Slide
            setActiveSlide(prev => Math.min(prev + 1, slidesCount - 1));
        } else if (distance < -minSwipeDistance) {
            // Swipe Right -> Prev Slide
            setActiveSlide(prev => Math.max(0, prev - 1));
        }

        dragStartX.current = null;
    };

    const handleMouseLeave = () => {
        dragStartX.current = null;
    };

    return (
        <div className="relative w-full h-full bg-[#0a0a0a] text-white overflow-hidden flex flex-col font-sans select-none">
            {isIdle && <LibraryScreensaver onWake={() => setIsIdle(false)} />}

            {/* Header: Compact & Fixed */}
            <div className="p-4 pb-2 z-20 bg-gradient-to-b from-black via-black/80 to-transparent flex-shrink-0">
                <div className="max-w-7xl mx-auto w-full flex flex-col gap-3">
                    {/* Top Row */}
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-cyan-900/30 rounded-lg flex items-center justify-center border border-cyan-500/30">
                                <span className="text-xl">📚</span>
                            </div>
                            <h1 className="text-xl font-bold tracking-tight text-white hidden sm:block">Biblioteca SENAI</h1>
                        </div>
                        
                        <div className="flex items-center gap-3">
                            <div className="bg-white/5 px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                                <span className="text-[10px] font-mono text-gray-400 uppercase">{occupancy} pessoas</span>
                            </div>
                            {isGuest ? (
                                <button onClick={onRequestLogin} className="px-3 py-1.5 bg-cyan-600/20 text-cyan-400 hover:bg-cyan-600 hover:text-white rounded-lg text-xs font-bold transition-all">LOGIN</button>
                            ) : (
                                <button onClick={onLogout} className="px-3 py-1.5 bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white rounded-lg text-xs font-bold transition-all">SAIR</button>
                            )}
                        </div>
                    </div>

                    {/* Search Row */}
                    <div className="flex gap-3 h-12">
                        <div className="relative flex-grow group">
                            <div className="absolute inset-0 bg-cyan-500/10 blur-lg rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="relative bg-[#1c1c1e] border border-white/20 rounded-xl flex items-center h-full overflow-hidden focus-within:ring-1 focus-within:ring-cyan-500/50 transition-all">
                                <span className="pl-4 text-gray-500">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                </span>
                                <input 
                                    type="text" 
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Buscar acervo..."
                                    className="w-full bg-transparent px-4 text-sm text-white placeholder-gray-500 outline-none h-full"
                                />
                                {searchTerm && (
                                    <button onClick={() => setSearchTerm('')} className="pr-4 text-gray-500 hover:text-white">✕</button>
                                )}
                            </div>
                        </div>

                        {/* AI Input Compact */}
                        <div className="w-1/3 min-w-[200px] relative hidden md:block">
                             {aiResponse ? (
                                <div className="absolute inset-0 bg-cyan-900/40 border border-cyan-500/30 rounded-xl px-3 flex items-center gap-2 animate-fade-in z-20">
                                    <span className="text-lg">🤖</span>
                                    <p className="text-xs text-cyan-100 truncate flex-grow">{aiResponse}</p>
                                    <button onClick={() => { setAiResponse(null); setAiQuery(''); }} className="text-cyan-400 hover:text-white text-[10px] font-bold">✕</button>
                                </div>
                            ) : (
                                <div className="relative h-full">
                                    <input 
                                        type="text"
                                        value={aiQuery}
                                        onChange={e => setAiQuery(e.target.value)}
                                        placeholder="Pergunte ao Smith..."
                                        className="w-full h-full bg-white/5 border border-white/10 rounded-xl px-4 text-xs text-gray-300 focus:bg-white/10 outline-none"
                                        onKeyDown={(e) => e.key === 'Enter' && handleAiSearch()}
                                    />
                                    <button onClick={handleAiSearch} className="absolute right-1 top-1 bottom-1 px-3 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] font-bold text-gray-400 transition-colors">
                                        {isAiThinking ? '...' : 'IA'}
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div 
                className="flex-grow relative w-full overflow-hidden"
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onTouchStart={handleMouseDown}
                onTouchEnd={handleMouseUp}
                onMouseLeave={handleMouseLeave}
            >
                {searchTerm ? (
                    // SEARCH RESULTS MODE (Overlay)
                    <div className="absolute inset-0 bg-[#0a0a0a] z-30 overflow-y-auto custom-scrollbar p-4 max-w-7xl mx-auto animate-fade-in-up">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-bold text-white">Resultados: "{searchTerm}"</h2>
                            <button onClick={() => setSearchTerm('')} className="text-xs text-gray-400 hover:text-white underline">Limpar Busca</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 pb-20">
                            {filteredBooks.map(book => (
                                <div key={book.id} className="bg-[#1c1c1e] rounded-xl p-3 border border-white/10 flex gap-3 hover:border-cyan-500/50 transition-all">
                                    <div className="w-16 h-24 bg-gray-800 rounded-lg flex-shrink-0"></div>
                                    <div className="flex flex-col justify-center min-w-0">
                                        <h3 className="font-bold text-white text-sm truncate">{book.title}</h3>
                                        <p className="text-gray-400 text-xs truncate">{book.author}</p>
                                        <span className={`text-[10px] mt-2 px-2 py-0.5 rounded w-fit ${book.status === 'available' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                            {book.status === 'available' ? 'Disponível' : 'Emprestado'}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    // CAROUSEL MODE
                    <div className="absolute inset-0 w-full h-full">
                        
                        {/* SLIDE 1: HOME / NOTICES */}
                        <div className={`absolute inset-0 p-4 max-w-7xl mx-auto transition-all duration-500 flex flex-col md:flex-row gap-4 h-full ${activeSlide === 0 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full pointer-events-none'}`}>
                            {/* Main Notice (Left/Top) - Takes available space */}
                            <div className="flex-grow bg-gradient-to-br from-indigo-900/20 to-purple-900/10 rounded-3xl p-6 md:p-10 border border-white/10 flex flex-col justify-center relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                                    <svg className="w-48 h-48 md:w-80 md:h-80 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                                </div>
                                <div className="relative z-10">
                                    <h3 className="text-cyan-400 font-bold tracking-[0.2em] uppercase text-xs mb-3 animate-slide-right">Destaque da Semana</h3>
                                    <h2 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight max-w-2xl">Semana da Literatura Brasileira</h2>
                                    <p className="text-gray-300 text-sm md:text-lg max-w-xl leading-relaxed line-clamp-3 md:line-clamp-none">
                                        Não perca as palestras com autores convidados e workshops de escrita criativa acontecendo de 15 a 20 de Novembro no Auditório Principal.
                                    </p>
                                    <button className="mt-6 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-white font-bold text-sm w-fit transition-all backdrop-blur-md">
                                        Ver Programação
                                    </button>
                                </div>
                            </div>

                            {/* Sidebar Stats & Book (Right/Bottom) - Fixed width on Desktop */}
                            <div className="flex-shrink-0 w-full md:w-80 flex flex-col gap-4 h-[200px] md:h-full">
                                {/* Stats Grid */}
                                <div className="grid grid-cols-2 gap-2 h-1/2 md:h-auto">
                                    <div className="bg-[#1c1c1e] border border-white/10 rounded-2xl p-3 flex flex-col items-center justify-center">
                                        <span className="text-xl font-bold text-white">{books.length}</span>
                                        <span className="text-[9px] text-gray-500 uppercase font-bold">Acervo</span>
                                    </div>
                                    <div className="bg-[#1c1c1e] border border-white/10 rounded-2xl p-3 flex flex-col items-center justify-center">
                                        <span className="text-xl font-bold text-green-400">{books.filter(b => b.status === 'available').length}</span>
                                        <span className="text-[9px] text-gray-500 uppercase font-bold">Livre</span>
                                    </div>
                                </div>
                                
                                {/* Random Book Suggestion */}
                                <div className="flex-grow bg-[#1c1c1e] rounded-3xl p-5 border border-white/10 relative overflow-hidden flex flex-col justify-end group cursor-pointer no-swipe">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                                    {randomBook && (
                                        <div className="relative z-10">
                                            <span className="text-[9px] font-bold bg-cyan-500 text-black px-2 py-0.5 rounded w-fit mb-2 block">SUGESTÃO</span>
                                            <h3 className="text-lg font-bold text-white leading-tight line-clamp-2">{randomBook.title}</h3>
                                            <p className="text-gray-400 text-xs mt-1 truncate">{randomBook.author}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* SLIDE 2: TOP BOOKS & RECOMMENDED */}
                        <div className={`absolute inset-0 p-4 max-w-7xl mx-auto transition-all duration-500 flex flex-col h-full gap-6 ${activeSlide === 1 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'}`}>
                            {/* Section 1: Horizontal Top Books */}
                            <div className="flex-shrink-0">
                                <h2 className="text-2xl font-black text-white mb-4 flex items-center gap-2">
                                    <span className="text-yellow-500">🏆</span> Top da Semana
                                </h2>
                                <div className="w-full overflow-x-auto no-scrollbar pb-2 no-swipe" onMouseDown={e => e.stopPropagation()}>
                                    <div className="flex gap-4">
                                        {topBooks.map((book, index) => (
                                            <div key={book.id} className="min-w-[160px] w-[160px] bg-[#1c1c1e] rounded-2xl p-3 border border-white/10 relative group hover:-translate-y-1 transition-transform">
                                                {index < 3 && (
                                                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-sm shadow-lg z-10 border border-white/10" style={{ backgroundColor: index === 0 ? '#FFD700' : index === 1 ? '#C0C0C0' : '#CD7F32', color: 'black', fontWeight: 'bold' }}>
                                                        {index + 1}
                                                    </div>
                                                )}
                                                <div className="h-32 w-full bg-gray-800 rounded-xl mb-3 shadow-inner"></div>
                                                <h3 className="font-bold text-white text-sm leading-tight mb-1 truncate">{book.title}</h3>
                                                <p className="text-gray-500 text-[10px] mb-2 truncate">{book.author}</p>
                                                <div className="flex items-center gap-1 text-[10px] text-yellow-500 font-bold">
                                                    ★ {book.rating} <span className="text-gray-600 font-normal">({book.loanCount})</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Section 2: Recommended (Fills remaining space) */}
                            <div className="flex-grow min-h-0 flex flex-col">
                                <h2 className="text-xl font-bold text-white mb-4">Recomendados pela Casa</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full overflow-hidden no-swipe" onMouseDown={e => e.stopPropagation()}>
                                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5 flex gap-4 items-center hover:bg-white/10 transition-colors h-full">
                                        <div className="w-16 h-full bg-gray-700 rounded-lg flex-shrink-0"></div>
                                        <div className="flex flex-col justify-center">
                                            <h4 className="font-bold text-white text-lg">Dom Casmurro</h4>
                                            <p className="text-cyan-400 text-xs font-bold uppercase mb-1">Prof. Carlos</p>
                                            <p className="text-gray-400 text-sm italic line-clamp-3">"Um clássico indispensável sobre a dúvida e a narrativa não confiável."</p>
                                        </div>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5 flex gap-4 items-center hover:bg-white/10 transition-colors h-full">
                                        <div className="w-16 h-full bg-gray-700 rounded-lg flex-shrink-0"></div>
                                        <div className="flex flex-col justify-center">
                                            <h4 className="font-bold text-white text-lg">Sapiens</h4>
                                            <p className="text-cyan-400 text-xs font-bold uppercase mb-1">Biblio. Ana</p>
                                            <p className="text-gray-400 text-sm italic line-clamp-3">"Uma jornada fascinante pela história da nossa espécie."</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* SLIDE 3: NEW ARRIVALS */}
                        <div className={`absolute inset-0 p-4 max-w-7xl mx-auto transition-all duration-500 flex flex-col h-full ${activeSlide === 2 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'}`}>
                            <h2 className="text-2xl font-black text-white mb-4 flex-shrink-0">✨ Recém-Chegados</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 h-full overflow-hidden pb-2 no-swipe" onMouseDown={e => e.stopPropagation()}>
                                {newArrivals.map((book) => (
                                    <div key={book.id} className="bg-[#1c1c1e] rounded-2xl border border-white/10 p-4 flex gap-4 hover:border-purple-500/50 transition-colors h-full">
                                        <div className="w-24 h-full bg-gray-800 rounded-lg flex-shrink-0"></div>
                                        <div className="flex flex-col justify-center min-w-0 flex-grow">
                                            <span className="text-[9px] uppercase font-bold text-purple-400 mb-1 tracking-wider">NOVIDADE</span>
                                            <h3 className="font-bold text-white text-lg leading-tight mb-2 line-clamp-2">{book.title}</h3>
                                            <p className="text-gray-400 text-sm truncate">{book.author}</p>
                                            <div className="mt-3 flex flex-wrap gap-1">
                                                {book.keywords?.slice(0, 2).map(k => (
                                                    <span key={k} className="text-[9px] bg-white/5 px-2 py-0.5 rounded text-gray-500 whitespace-nowrap">{k}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* SLIDE 4: EVENTS */}
                        <div className={`absolute inset-0 p-4 max-w-7xl mx-auto transition-all duration-500 flex flex-col h-full ${activeSlide === 3 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'}`}>
                            <h2 className="text-2xl font-black text-white mb-4 flex-shrink-0">📅 Próximos Eventos</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow min-h-0">
                                <div className="bg-gradient-to-br from-blue-900/40 to-black rounded-3xl p-8 border border-white/10 flex flex-col justify-end relative overflow-hidden group h-full">
                                    <div className="absolute top-4 left-4 bg-white text-black px-3 py-1 rounded-lg font-bold text-xs uppercase tracking-wide shadow-lg">18 NOV • 14:00</div>
                                    <div className="relative z-10">
                                        <h3 className="text-2xl md:text-4xl font-black text-white mb-2 leading-tight">Clube do Livro: Distopias</h3>
                                        <p className="text-gray-300 text-sm md:text-base max-w-sm">Discussão aberta sobre "1984" e "Admirável Mundo Novo" com café e debates.</p>
                                    </div>
                                    <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                </div>
                                <div className="bg-gradient-to-br from-pink-900/40 to-black rounded-3xl p-8 border border-white/10 flex flex-col justify-end relative overflow-hidden group h-full">
                                    <div className="absolute top-4 left-4 bg-white text-black px-3 py-1 rounded-lg font-bold text-xs uppercase tracking-wide shadow-lg">22 NOV • 19:00</div>
                                    <div className="relative z-10">
                                        <h3 className="text-2xl md:text-4xl font-black text-white mb-2 leading-tight">Workshop: Escrita Criativa</h3>
                                        <p className="text-gray-300 text-sm md:text-base max-w-sm">Aprenda técnicas de narrativa e construção de personagens com João Silva.</p>
                                    </div>
                                    <div className="absolute inset-0 bg-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                </div>
                            </div>
                        </div>

                        {/* SLIDE 5: EXPLORE CATEGORIES */}
                        <div className={`absolute inset-0 p-4 max-w-7xl mx-auto transition-all duration-500 flex flex-col h-full ${activeSlide === 4 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'}`}>
                            <h2 className="text-2xl font-black text-white mb-4 flex-shrink-0">🔍 Explore por Tema</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-full pb-2 no-swipe" onMouseDown={e => e.stopPropagation()}>
                                {categories.map((cat) => (
                                    <button 
                                        key={cat.id} 
                                        onClick={() => setSearchTerm(cat.name)}
                                        className={`${cat.color} bg-opacity-20 hover:bg-opacity-30 border border-white/10 rounded-2xl flex flex-col items-center justify-center p-4 transition-all hover:scale-[1.02] active:scale-95 group h-full`}
                                    >
                                        <span className="text-4xl lg:text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{cat.icon}</span>
                                        <span className="font-bold text-white uppercase tracking-wider text-sm lg:text-base">{cat.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                    </div>
                )}
            </div>

            {/* Pagination Dots (Fixed Bottom) */}
            <div className="h-12 flex items-center justify-center gap-3 bg-gradient-to-t from-black to-transparent z-20 flex-shrink-0">
                {Array.from({ length: slidesCount }).map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setActiveSlide(idx)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${activeSlide === idx ? 'w-8 bg-cyan-500' : 'w-1.5 bg-gray-700 hover:bg-gray-500'}`}
                        aria-label={`Slide ${idx + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default LibraryPanel;
