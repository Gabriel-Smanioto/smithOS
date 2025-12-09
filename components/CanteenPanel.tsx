
import React, { useState, useMemo } from 'react';
import { User } from '../types';
import CanteenMenuWidget from './CanteenMenuWidget';
import DailyMealWidget from './DailyMealWidget';

interface CanteenPanelProps {
    user: User;
    onLogout: () => void;
    onRequestLogin: () => void;
}

export interface CartItem {
    name: string;
    price: string;
    quantity: number;
}

const CanteenPanel: React.FC<CanteenPanelProps> = ({ user, onLogout, onRequestLogin }) => {
    const [activeView, setActiveView] = useState<'menu' | 'meal'>('menu');
    const [cart, setCart] = useState<CartItem[]>([]);
    const isGuest = user.registrationNumber === 'GUEST';

    // Helper para converter string de preço (R$ 6,00) para number (6.00)
    const parsePrice = (priceStr: string) => {
        return parseFloat(priceStr.replace('R$', '').replace(',', '.').trim());
    };

    const cartTotal = useMemo(() => {
        return cart.reduce((acc, item) => acc + (parsePrice(item.price) * item.quantity), 0);
    }, [cart]);

    const addToCart = (item: { name: string, price: string }) => {
        setCart(prev => {
            const existing = prev.find(i => i.name === item.name);
            if (existing) {
                return prev.map(i => i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i);
            }
            return [...prev, { ...item, quantity: 1 }];
        });
        // Feedback visual opcional ou toast poderia ser chamado aqui
    };

    const removeFromCart = (itemName: string) => {
        setCart(prev => prev.filter(i => i.name !== itemName));
    };

    const updateQuantity = (itemName: string, delta: number) => {
        setCart(prev => prev.map(i => {
            if (i.name === itemName) {
                const newQty = i.quantity + delta;
                return newQty > 0 ? { ...i, quantity: newQty } : i;
            }
            return i;
        }));
    };

    const clearCart = () => {
        setCart([]);
    };

    return (
        <div className="relative w-full h-full p-4 md:p-6 bg-[#0a0a0a] text-white overflow-hidden flex flex-col">
            
            {/* Header / Nav */}
            <div className="flex justify-between items-center mb-8 px-2 flex-shrink-0">
                <div className="flex items-center gap-4 bg-white/5 rounded-full p-2 border border-white/10">
                    <button 
                        onClick={() => setActiveView('menu')}
                        className={`px-6 md:px-8 py-3 md:py-4 rounded-full text-sm md:text-lg font-bold uppercase tracking-wider transition-all duration-300 ${activeView === 'menu' ? 'bg-cyan-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                    >
                        Cardápio
                    </button>
                    <button 
                        onClick={() => setActiveView('meal')}
                        className={`px-6 md:px-8 py-3 md:py-4 rounded-full text-sm md:text-lg font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-3 ${activeView === 'meal' ? 'bg-orange-500 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                    >
                        <span>Carrinho</span>
                        {cartTotal > 0 && (
                            <span className="bg-white text-orange-600 px-2 py-0.5 rounded-md text-xs font-black">
                                R$ {cartTotal.toFixed(2).replace('.', ',')}
                            </span>
                        )}
                    </button>
                </div>
                
                {isGuest ? (
                    <button 
                        onClick={onRequestLogin}
                        className="flex items-center gap-3 px-6 py-4 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-colors text-sm font-bold uppercase tracking-wider"
                    >
                        <span className="w-3 h-3 bg-gray-500 rounded-full"></span>
                        Admin
                    </button>
                ) : (
                    <button 
                        onClick={onLogout}
                        className="flex items-center gap-3 px-6 py-4 bg-cyan-900/30 hover:bg-cyan-900/50 rounded-full border border-cyan-500/30 transition-colors text-sm font-bold uppercase tracking-wider text-cyan-400"
                    >
                        Admin ({user.nickname}) • Sair
                    </button>
                )}
            </div>

            {/* Content Area */}
            <div className="flex-grow w-full h-full overflow-hidden relative">
                {/* Menu Layer */}
                <div className={`absolute inset-0 transition-all duration-500 transform ${activeView === 'menu' ? 'translate-x-0 opacity-100 pointer-events-auto' : '-translate-x-20 opacity-0 pointer-events-none'}`}>
                    <CanteenMenuWidget onAddToCart={addToCart} />
                </div>

                {/* Meal/Cart Layer */}
                <div className={`absolute inset-0 transition-all duration-500 transform ${activeView === 'meal' ? 'translate-x-0 opacity-100 pointer-events-auto' : 'translate-x-20 opacity-0 pointer-events-none'}`}>
                    <DailyMealWidget 
                        cart={cart} 
                        cartTotal={cartTotal}
                        onUpdateQuantity={updateQuantity}
                        onRemoveFromCart={removeFromCart}
                        onClearCart={clearCart}
                        onAddMoreItems={() => setActiveView('menu')}
                        onAddToCart={addToCart}
                    />
                </div>
            </div>
        </div>
    );
};

export default CanteenPanel;
