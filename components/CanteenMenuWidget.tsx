
import React, { useState } from 'react';
import { DraggableScrollable } from './DraggableScrollable';
import { PlusIcon, CheckIcon } from './Icons';

interface MenuItem {
    name: string;
    price: string;
}

interface MenuCategory {
    id: string;
    title: string;
    icon: string;
    items: MenuItem[];
    color: string;
}

const MENU_DATA: MenuCategory[] = [
    {
        id: 'cereais',
        title: 'Cereais, Bolachas e Bolos',
        icon: '🍪',
        color: 'bg-amber-500',
        items: [
            { name: 'Biscoitos Amanteigados (120 g)', price: 'R$ 6,00' },
            { name: 'Biscoitos Recheados (130 g)', price: 'R$ 4,50' },
            { name: 'Biscoitos tipo Cookies (80 g)', price: 'R$ 5,00' },
            { name: 'Biscoito de Polvilho (100 g)', price: 'R$ 4,00' },
            { name: 'Bolos de Sabores variados (70 g)', price: 'R$ 6,00' },
            { name: 'Snacks - salgadinho de milho (57 g)', price: 'R$ 4,00' },
            { name: 'Bolacha Maizena 200 g', price: 'R$ 4,50' },
            { name: 'Barra de Cereais 22g', price: 'R$ 3,00' },
            { name: 'Pão de Mel (60 g)', price: 'R$ 6,00' },
        ]
    },
    {
        id: 'bebidas',
        title: 'Bebidas',
        icon: '🥤',
        color: 'bg-blue-500',
        items: [
            { name: 'Achocolatado / Choc. Quente (200ml)', price: 'R$ 5,00' },
            { name: 'Água mineral com Gás (500 ml)', price: 'R$ 3,50' },
            { name: 'Água mineral sem Gás (500 ml)', price: 'R$ 3,00' },
            { name: 'Bebida a base de soja (180-200 ml)', price: 'R$ 4,00' },
            { name: 'Bebida Láctea (150-200ml)', price: 'R$ 4,00' },
            { name: 'Café Coado (50 ml)', price: 'R$ 2,50' },
            { name: 'Chá (Vários sabores) 450 ml', price: 'R$ 5,00' },
            { name: 'Refrigerante lata 210 ml', price: 'R$ 4,00' },
            { name: 'Refrigerante lata 350 ml', price: 'R$ 5,50' },
            { name: 'Pingado (150 ml)', price: 'R$ 3,50' },
            { name: 'Suco de Laranja natural (300 ml)', price: 'R$ 8,00' },
            { name: 'Sucos Néctar longa vida (200 ml)', price: 'R$ 4,50' },
            { name: 'Suco de Polpa (300 ml)', price: 'R$ 7,00' },
            { name: 'Refrigerante 600 ml', price: 'R$ 7,50' },
            { name: 'Refrigerante 2 litros', price: 'R$ 14,00' },
            { name: 'Açaí 300 ml', price: 'R$ 12,00' },
            { name: 'Água de Coco (pequena)', price: 'R$ 3,50' },
            { name: 'Água de Coco (média)', price: 'R$ 6,00' },
            { name: 'Suco 600 ml', price: 'R$ 10,00' },
            { name: 'Energil 500 ml', price: 'R$ 9,00' },
        ]
    },
    {
        id: 'salgados',
        title: 'Salgados & Lanches',
        icon: '🥐',
        color: 'bg-orange-500',
        items: [
            { name: 'Pão de Queijo', price: 'R$ 4,00' },
            { name: 'Salgados Assados (100g)', price: 'R$ 6,00' },
            { name: 'Salgados Fritos (100g)', price: 'R$ 6,00' },
            { name: 'Pastel (Sabores)', price: 'R$ 6,00' },
            { name: 'Americano', price: 'R$ 14,00' },
            { name: 'Bauru', price: 'R$ 12,00' },
            { name: 'X-Burguer', price: 'R$ 12,00' },
            { name: 'X-Salada', price: 'R$ 13,00' },
            { name: 'X-Egg', price: 'R$ 13,00' },
            { name: 'X-Tudo (hambúrguer ou frango)', price: 'R$ 18,00' },
            { name: 'Churrasco com Queijo', price: 'R$ 22,00' },
            { name: 'Lanche no Prato', price: 'R$ 24,00' },
            { name: 'Lanche Natural', price: 'R$ 10,00' },
            { name: 'Misto Frio', price: 'R$ 8,00' },
            { name: 'Misto Quente', price: 'R$ 9,00' },
            { name: 'Pão com Manteiga', price: 'R$ 4,00' },
            { name: 'Pão na Chapa', price: 'R$ 4,50' },
            { name: 'Pão com Ovo', price: 'R$ 6,00' },
            { name: 'Queijo Quente', price: 'R$ 10,00' },
        ]
    },
    {
        id: 'combos',
        title: 'Combos',
        icon: '🍟',
        color: 'bg-red-500',
        items: [
            { name: 'X-Frango + Refri + Batata', price: 'R$ 25,00' },
            { name: 'X-Salada + Refri + Batata', price: 'R$ 25,00' },
            { name: 'X-Bacon + Refri + Batata', price: 'R$ 28,00' },
            { name: 'X-Egg + Refri + Batata', price: 'R$ 26,00' },
            { name: 'X-Burguer + Refri + Batata', price: 'R$ 24,00' },
            { name: 'X-Tudo + Refri + Batata', price: 'R$ 30,00' },
        ]
    },
    {
        id: 'diversos',
        title: 'Doces & Diversos',
        icon: '🍫',
        color: 'bg-pink-500',
        items: [
            { name: 'Salada de fruta 300 ml', price: 'R$ 8,00' },
            { name: 'Salada de Pote Completa', price: 'R$ 12,00' },
            { name: 'Bolo de Pote', price: 'R$ 9,00' },
            { name: 'Mentos (sabores) 32g', price: 'R$ 3,00' },
            { name: 'Brownies 80 g', price: 'R$ 7,00' },
            { name: 'Palha Italiana / Suíça', price: 'R$ 5,00' },
            { name: 'Trufas', price: 'R$ 4,00' },
            { name: 'Trident', price: 'R$ 3,00' },
            { name: 'Bombom 20 g', price: 'R$ 2,50' },
            { name: 'Paçoquinha 20g', price: 'R$ 1,50' },
            { name: 'Stikadinho 12.3g', price: 'R$ 1,00' },
            { name: 'Trento 32g', price: 'R$ 3,00' },
            { name: 'Pão de Mel', price: 'R$ 5,00' },
            { name: 'Chocolate em Barra 30 g', price: 'R$ 4,00' },
            { name: 'Picolé de Fruta (água)', price: 'R$ 3,50' },
            { name: 'Picolé de Fruta (leite)', price: 'R$ 4,50' },
            { name: 'Salgadinho Elma Chips', price: 'R$ 7,00' },
            { name: 'Balas (Diversas)', price: 'R$ 0,50' },
            { name: 'Pirulito', price: 'R$ 1,00' },
        ]
    }
];

interface CanteenMenuWidgetProps {
    onAddToCart?: (item: { name: string, price: string }) => void;
}

const CanteenMenuWidget: React.FC<CanteenMenuWidgetProps> = ({ onAddToCart }) => {
    const [selectedCategory, setSelectedCategory] = useState<MenuCategory | null>(null);
    const [isBuildingDish, setIsBuildingDish] = useState(false);

    // Estado para montar o prato
    const [dishSelection, setDishSelection] = useState({
        base: 'Arroz Branco',
        beans: 'Feijão Preto',
        protein: 'Bisteca Suína',
        sides: ['Couve Refogada', 'Farofa Crocante', 'Laranja']
    });

    const handleAddItem = (e: React.MouseEvent, item: MenuItem) => {
        e.stopPropagation();
        if (onAddToCart) {
            onAddToCart(item);
        }
    };

    const handleAddDishToCart = () => {
        if (onAddToCart) {
            const sidesStr = dishSelection.sides.join(', ');
            const desc = `Prato do Dia (${dishSelection.base}, ${dishSelection.beans}, ${dishSelection.protein}${sidesStr ? ', ' + sidesStr : ''})`;
            
            onAddToCart({
                name: desc,
                price: 'R$ 22,00'
            });
            // Reseta e volta para o menu
            setIsBuildingDish(false);
        }
    };

    const toggleSide = (side: string) => {
        setDishSelection(prev => {
            const newSides = prev.sides.includes(side) 
                ? prev.sides.filter(s => s !== side)
                : [...prev.sides, side];
            return { ...prev, sides: newSides };
        });
    };

    return (
        <div className="bg-[#1c1c1e]/80 backdrop-blur-xl rounded-[32px] p-6 flex flex-col h-full shadow-2xl border border-white/10 relative overflow-hidden transition-all duration-500 ease-out">
            
            {/* Header */}
            <div className="flex items-center justify-between mb-4 flex-shrink-0 h-[10%] min-h-[50px] animate-slide-up">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-orange-500/20 rounded-2xl flex items-center justify-center text-orange-400">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-white tracking-tight">Cardápio Digital</h3>
                        <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mt-0.5">Selecione uma categoria</p>
                    </div>
                </div>
            </div>

            <div className="flex-grow relative overflow-hidden h-[90%]">
                {isBuildingDish ? (
                    // --- TELA DE MONTAGEM DO PRATO DO DIA ---
                    <div className="h-full flex flex-col animate-slide-right overflow-y-auto custom-scrollbar">
                        <button 
                            onClick={() => setIsBuildingDish(false)}
                            className="flex items-center gap-3 text-cyan-400 mb-4 font-bold text-lg hover:text-cyan-300 transition-all self-start py-2 px-4 rounded-xl hover:bg-white/5 active:scale-95 flex-shrink-0"
                        >
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
                            Voltar
                        </button>

                        <div className="relative h-48 w-full rounded-3xl overflow-hidden mb-6 flex-shrink-0 border border-white/10 shadow-2xl animate-pop-in">
                            <img 
                                src="https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=1600&auto=format&fit=crop" 
                                alt="Feijoada" 
                                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                            <div className="absolute bottom-4 left-6">
                                <h2 className="text-3xl font-black text-white drop-shadow-md">Monte seu Prato</h2>
                                <p className="text-gray-300 font-medium">Preço Fixo: <span className="text-green-400 font-bold">R$ 22,00</span></p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4">
                            {/* Base */}
                            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 animate-slide-up delay-100">
                                <h4 className="text-sm font-bold text-gray-400 uppercase mb-3">Base</h4>
                                <div className="space-y-2">
                                    {['Arroz Branco', 'Arroz Integral', 'Sem Arroz'].map(opt => (
                                        <label key={opt} className="flex items-center space-x-3 cursor-pointer group hover:bg-white/5 p-2 rounded-lg transition-colors">
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${dishSelection.base === opt ? 'border-cyan-500 scale-110' : 'border-gray-600'}`}>
                                                {dishSelection.base === opt && <div className="w-2.5 h-2.5 bg-cyan-500 rounded-full animate-pop-in"></div>}
                                            </div>
                                            <input type="radio" name="base" className="hidden" checked={dishSelection.base === opt} onChange={() => setDishSelection({...dishSelection, base: opt})} />
                                            <span className="text-white font-medium">{opt}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Beans */}
                            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 animate-slide-up delay-200">
                                <h4 className="text-sm font-bold text-gray-400 uppercase mb-3">Feijão</h4>
                                <div className="space-y-2">
                                    {['Feijão Preto', 'Feijão Carioca', 'Sem Feijão'].map(opt => (
                                        <label key={opt} className="flex items-center space-x-3 cursor-pointer group hover:bg-white/5 p-2 rounded-lg transition-colors">
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${dishSelection.beans === opt ? 'border-cyan-500 scale-110' : 'border-gray-600'}`}>
                                                {dishSelection.beans === opt && <div className="w-2.5 h-2.5 bg-cyan-500 rounded-full animate-pop-in"></div>}
                                            </div>
                                            <input type="radio" name="beans" className="hidden" checked={dishSelection.beans === opt} onChange={() => setDishSelection({...dishSelection, beans: opt})} />
                                            <span className="text-white font-medium">{opt}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Protein */}
                            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 animate-slide-up delay-300">
                                <h4 className="text-sm font-bold text-gray-400 uppercase mb-3">Proteína</h4>
                                <div className="space-y-2">
                                    {['Bisteca Suína', 'Frango Grelhado', 'Omelete'].map(opt => (
                                        <label key={opt} className="flex items-center space-x-3 cursor-pointer group hover:bg-white/5 p-2 rounded-lg transition-colors">
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${dishSelection.protein === opt ? 'border-cyan-500 scale-110' : 'border-gray-600'}`}>
                                                {dishSelection.protein === opt && <div className="w-2.5 h-2.5 bg-cyan-500 rounded-full animate-pop-in"></div>}
                                            </div>
                                            <input type="radio" name="protein" className="hidden" checked={dishSelection.protein === opt} onChange={() => setDishSelection({...dishSelection, protein: opt})} />
                                            <span className="text-white font-medium">{opt}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Sides */}
                            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 animate-slide-up delay-400">
                                <h4 className="text-sm font-bold text-gray-400 uppercase mb-3">Guarnições</h4>
                                <div className="space-y-2">
                                    {['Couve Refogada', 'Farofa Crocante', 'Vinagrete', 'Laranja'].map(opt => (
                                        <label key={opt} className="flex items-center space-x-3 cursor-pointer group hover:bg-white/5 p-2 rounded-lg transition-colors">
                                            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300 ${dishSelection.sides.includes(opt) ? 'bg-cyan-500 border-cyan-500 scale-110' : 'border-gray-600'}`}>
                                                {dishSelection.sides.includes(opt) && <CheckIcon className="w-3.5 h-3.5 text-black animate-pop-in" />}
                                            </div>
                                            <input type="checkbox" className="hidden" checked={dishSelection.sides.includes(opt)} onChange={() => toggleSide(opt)} />
                                            <span className="text-white font-medium">{opt}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <button 
                            onClick={handleAddDishToCart}
                            className="w-full py-5 bg-green-600 hover:bg-green-500 text-white font-bold text-xl rounded-2xl shadow-xl shadow-green-900/20 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 mt-auto mb-4 sticky bottom-0 animate-pop-in delay-500"
                        >
                            <span>Adicionar ao Pedido - R$ 22,00</span>
                            <PlusIcon className="w-6 h-6" />
                        </button>
                    </div>

                ) : selectedCategory ? (
                    // --- LISTA DE ITENS DA CATEGORIA ---
                    <div className="h-full flex flex-col animate-slide-right">
                        <button 
                            onClick={() => setSelectedCategory(null)}
                            className="flex items-center gap-3 text-cyan-400 mb-4 font-bold text-lg hover:text-cyan-300 transition-all self-start py-2 px-4 rounded-xl hover:bg-white/5 active:scale-95 flex-shrink-0"
                        >
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
                            Voltar para Categorias
                        </button>
                        
                        <div className={`p-6 rounded-3xl ${selectedCategory.color} bg-opacity-20 border border-white/10 mb-4 flex items-center gap-4 flex-shrink-0 animate-pop-in`}>
                            <span className="text-4xl animate-bounce">{selectedCategory.icon}</span>
                            <h2 className="text-3xl font-black text-white">{selectedCategory.title}</h2>
                        </div>

                        <DraggableScrollable className="flex-grow pr-3">
                            <div className="grid grid-cols-1 gap-3 pb-4">
                                {selectedCategory.items.map((item, idx) => (
                                    <div 
                                        key={idx} 
                                        className="flex justify-between items-center p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-300 group interactive-card animate-slide-up"
                                        style={{ animationDelay: `${idx * 50}ms` }}
                                    >
                                        <span className="font-bold text-gray-100 text-xl tracking-wide group-hover:text-cyan-300 transition-colors">{item.name}</span>
                                        <div className="flex items-center gap-4">
                                            <span className="font-black text-white text-xl bg-black/40 px-4 py-2 rounded-xl border border-white/10 whitespace-nowrap shadow-lg group-hover:bg-cyan-900/30 group-hover:border-cyan-500/50 transition-colors">{item.price}</span>
                                            <button 
                                                onClick={(e) => handleAddItem(e, item)}
                                                className="w-12 h-12 bg-green-600 hover:bg-green-500 rounded-xl flex items-center justify-center text-white shadow-lg active:scale-90 hover:scale-110 transition-all border border-green-400/30"
                                                title="Adicionar ao carrinho"
                                            >
                                                <PlusIcon className="w-6 h-6" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </DraggableScrollable>
                    </div>
                ) : (
                    // --- GRADE DE CATEGORIAS (MENU PRINCIPAL) ---
                    <div className="grid grid-cols-2 grid-rows-3 gap-4 h-full pb-1">
                        
                        {/* CARD ESPECIAL: PRATO DO DIA */}
                        <button
                            onClick={() => setIsBuildingDish(true)}
                            className="relative rounded-[24px] overflow-hidden group border border-yellow-500/30 transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-xl w-full h-full col-span-2 row-span-1 animate-pop-in"
                        >
                            <img 
                                src="https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=800&auto=format&fit=crop" 
                                alt="Prato do Dia" 
                                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-60 transition-all duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>
                            
                            <div className="absolute inset-0 flex items-center justify-between p-8">
                                <div className="text-left">
                                    <span className="bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block animate-pulse">Destaque</span>
                                    <h2 className="text-4xl font-black text-white leading-none mb-1 group-hover:text-yellow-200 transition-colors">Prato do Dia</h2>
                                    <p className="text-gray-300 text-sm font-medium">Personalize sua refeição completa</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-3xl font-black text-yellow-400 block group-hover:scale-110 transition-transform origin-right">R$ 22,00</span>
                                    <span className="text-xs text-white/60 font-bold uppercase tracking-widest bg-white/10 px-2 py-1 rounded">Clique para montar</span>
                                </div>
                            </div>
                        </button>

                        {/* OUTRAS CATEGORIAS */}
                        {MENU_DATA.map((category, index) => (
                            <button
                                key={category.id}
                                onClick={() => setSelectedCategory(category)}
                                className={`relative rounded-[24px] overflow-hidden group border border-white/10 transition-all duration-300 hover:scale-[1.03] active:scale-95 shadow-xl w-full h-full interactive-card animate-slide-up ${index === 4 ? 'col-span-2' : ''}`}
                                style={{ animationDelay: `${(index + 1) * 100}ms` }}
                            >
                                <div className={`absolute inset-0 ${category.color} opacity-20 group-hover:opacity-30 transition-opacity duration-500`}></div>
                                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                                    <span className="text-4xl md:text-5xl mb-2 transform group-hover:scale-125 group-hover:rotate-6 transition-transform duration-300 drop-shadow-xl filter">{category.icon}</span>
                                    <span className="font-black text-lg md:text-xl text-white uppercase tracking-tight leading-tight shadow-black drop-shadow-md max-w-[90%] group-hover:text-cyan-200 transition-colors">{category.title}</span>
                                    <span className="text-[10px] font-bold text-white/80 mt-2 font-mono bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm group-hover:bg-white/20 transition-colors">{category.items.length} ITENS</span>
                                </div>
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CanteenMenuWidget;
