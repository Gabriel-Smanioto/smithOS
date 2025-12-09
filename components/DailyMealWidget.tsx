
import React, { useState, useEffect, useRef } from 'react';
import { CartItem } from './CanteenPanel';
import { TrashIcon, CopyIcon } from './Icons';

type PaymentStep = 'form' | 'method' | 'interaction' | 'pix-details' | 'processing' | 'success' | 'ticket';
type PaymentMethod = 'credit' | 'debit' | 'pix' | 'counter' | null;

interface DailyMealWidgetProps {
    cart?: CartItem[];
    cartTotal?: number;
    onUpdateQuantity?: (name: string, delta: number) => void;
    onRemoveFromCart?: (name: string) => void;
    onClearCart?: () => void;
    onAddMoreItems?: () => void;
    onAddToCart?: (item: { name: string, price: string }) => void;
}

const DailyMealWidget: React.FC<DailyMealWidgetProps> = ({ 
    cart = [], 
    cartTotal = 0, 
    onUpdateQuantity, 
    onRemoveFromCart, 
    onClearCart,
    onAddMoreItems,
    // onAddToCart não é mais usado aqui
}) => {
    const [step, setStep] = useState<PaymentStep>('form');
    const [method, setMethod] = useState<PaymentMethod>(null);
    const [orderNumber, setOrderNumber] = useState<number>(0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [pixCopied, setPixCopied] = useState(false);
    
    // Ref para controlar o timeout da simulação de cartão, permitindo cancelamento
    const interactionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    
    const [formData, setFormData] = useState({
        name: '',
        room: '',
        time: '',
        request: '' // Usado para obs
    });

    // Se o carrinho ficar vazio, garante que volta pro form
    useEffect(() => {
        if (step !== 'form' && cart.length === 0 && !formData.name) {
            setStep('form');
        }
    }, [cart.length]);

    // Limpa timers ao desmontar
    useEffect(() => {
        return () => {
            if (interactionTimerRef.current) clearTimeout(interactionTimerRef.current);
        };
    }, []);

    // Timer para reset automático
    useEffect(() => {
        let timer: ReturnType<typeof setInterval>;
        if (step === 'ticket') {
            timer = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        handleReset();
                        return 30;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [step]);

    const handleReset = () => {
        setStep('form');
        setMethod(null);
        setFormData({ name: '', room: '', time: '', request: '' });
        setTimeLeft(30);
        setPixCopied(false);
        if (interactionTimerRef.current) clearTimeout(interactionTimerRef.current);
        if (onClearCart) onClearCart();
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setOrderNumber(Math.floor(Math.random() * 900) + 100); 
        setStep('method');
    };

    const handleMethodSelect = (selectedMethod: PaymentMethod) => {
        setMethod(selectedMethod);
        
        if (selectedMethod === 'pix') {
            setStep('pix-details');
        } else if (selectedMethod === 'credit' || selectedMethod === 'debit') {
            setStep('interaction');
            // Salva o timer na ref para poder cancelar se o usuário clicar em Voltar
            interactionTimerRef.current = setTimeout(() => {
                setStep('processing');
            }, 4000); // Aumentei um pouco para dar tempo de ler/cancelar
        } else {
            setStep('processing');
        }
    };

    const handleCancelInteraction = () => {
        if (interactionTimerRef.current) {
            clearTimeout(interactionTimerRef.current);
        }
        setStep('method');
    };

    const handleConfirmPix = () => {
        setStep('processing');
    };

    const handleCopyPix = () => {
        // Simulação de cópia
        navigator.clipboard.writeText("00020126580014BR.GOV.BCB.PIX0136123e4567-e89b-12d3-a456-426614174000520400005303986540510.005802BR5913CANTINA SENAI6008CAMPINAS62070503***6304E2CA");
        setPixCopied(true);
        setTimeout(() => setPixCopied(false), 3000);
    };

    // Efeito para transição de processamento
    useEffect(() => {
        if (step === 'processing') {
            const duration = method === 'counter' ? 3000 : 5000;
            const timer = setTimeout(() => {
                if (method === 'counter') {
                    setStep('ticket');
                } else {
                    setStep('success');
                }
            }, duration);
            return () => clearTimeout(timer);
        }
    }, [step, method]);

    useEffect(() => {
        if (step === 'success') {
            const timer = setTimeout(() => {
                setStep('ticket');
            }, 2500);
            return () => clearTimeout(timer);
        }
    }, [step]);

    // --- RENDERIZADORES ---

    const renderMethodSelection = () => (
        <div className="flex-grow flex flex-col p-8 bg-[#1c1c1e] animate-slide-up h-full">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Como deseja pagar?</h3>
            <div className="text-center mb-6">
                <span className="text-4xl font-black text-green-500 animate-pop-in block">R$ {(cart.length > 0 ? cartTotal : 0).toFixed(2).replace('.', ',')}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 flex-grow content-center">
                <button onClick={() => handleMethodSelect('credit')} className="bg-white/10 hover:bg-cyan-600 hover:text-white transition-all duration-300 p-6 rounded-2xl flex flex-col items-center justify-center gap-3 border border-white/5 group interactive-card animate-pop-in delay-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-cyan-400 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                    <span className="font-bold text-lg">Crédito</span>
                </button>
                <button onClick={() => handleMethodSelect('debit')} className="bg-white/10 hover:bg-cyan-600 hover:text-white transition-all duration-300 p-6 rounded-2xl flex flex-col items-center justify-center gap-3 border border-white/5 group interactive-card animate-pop-in delay-100">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-cyan-400 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                    <span className="font-bold text-lg">Débito</span>
                </button>
                <button onClick={() => handleMethodSelect('pix')} className="bg-white/10 hover:bg-emerald-600 hover:text-white transition-all duration-300 p-6 rounded-2xl flex flex-col items-center justify-center gap-3 border border-white/5 group interactive-card animate-pop-in delay-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-emerald-400 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" /></svg>
                    <span className="font-bold text-lg">Pix</span>
                </button>
                <button onClick={() => handleMethodSelect('counter')} className="bg-white/10 hover:bg-orange-600 hover:text-white transition-all duration-300 p-6 rounded-2xl flex flex-col items-center justify-center gap-3 border border-white/5 group interactive-card animate-pop-in delay-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-orange-400 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                    <span className="font-bold text-lg">No Balcão</span>
                </button>
            </div>
            <button onClick={() => setStep('form')} className="mt-6 text-gray-400 hover:text-white transition-colors">Cancelar</button>
        </div>
    );

    const renderPixDetails = () => (
        <div className="flex-grow flex flex-col h-full bg-[#1c1c1e] animate-slide-up relative overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b border-white/10 text-center">
                <h3 className="text-2xl font-bold text-white mb-1">Pagamento via Pix</h3>
                <p className="text-gray-400 text-sm">Escaneie o QR Code abaixo</p>
            </div>

            <div className="flex-grow overflow-y-auto custom-scrollbar p-6">
                <div className="flex flex-col md:flex-row gap-8 items-center justify-center h-full">
                    {/* QR Code Section */}
                    <div className="bg-white p-4 rounded-3xl shadow-2xl animate-pop-in">
                        <img 
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=00020126580014BR.GOV.BCB.PIX0136123e4567-e89b-12d3-a456-4266141740005204000053039865405${cartTotal.toFixed(2).replace('.','')}5802BR5913CANTINA SENAI6008CAMPINAS62070503***6304E2CA`}
                            alt="Pix QR Code"
                            className="w-48 h-48 md:w-56 md:h-56 object-contain mix-blend-multiply"
                        />
                    </div>

                    {/* Details Section */}
                    <div className="flex flex-col gap-6 w-full max-w-sm animate-fade-in-right">
                        <div className="text-center md:text-left">
                            <span className="text-sm text-gray-400 font-bold uppercase tracking-wider">Valor Total</span>
                            <div className="text-5xl font-black text-emerald-400 mt-1">
                                R$ {cartTotal.toFixed(2).replace('.', ',')}
                            </div>
                        </div>

                        <div className="bg-white/5 rounded-2xl p-4 border border-white/5 space-y-3">
                            <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                <span className="text-gray-400 text-sm">Destinatário</span>
                                <span className="text-white font-bold text-sm">Cantina Escolar SENAI</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                <span className="text-gray-400 text-sm">CNPJ</span>
                                <span className="text-white font-bold text-sm font-mono">12.345.678/0001-99</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400 text-sm">Itens</span>
                                <span className="text-white font-bold text-sm">{cart.reduce((a, b) => a + b.quantity, 0)} itens</span>
                            </div>
                        </div>

                        {/* Copy Paste Code */}
                        <div>
                            <span className="text-xs text-gray-500 font-bold uppercase ml-1 mb-1 block">Pix Copia e Cola</span>
                            <div className="flex gap-2">
                                <div className="bg-black/30 rounded-xl px-3 py-3 flex-grow border border-white/10 overflow-hidden relative">
                                    <div className="absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-black/30 to-transparent"></div>
                                    <p className="text-gray-400 text-xs font-mono truncate select-all">
                                        00020126580014BR.GOV.BCB.PIX0136123e4567...
                                    </p>
                                </div>
                                <button 
                                    onClick={handleCopyPix}
                                    className={`p-3 rounded-xl transition-all duration-200 flex items-center justify-center ${pixCopied ? 'bg-green-600 text-white' : 'bg-white/10 text-white hover:bg-white/20'}`}
                                >
                                    {pixCopied ? (
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                    ) : (
                                        <CopyIcon className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-6 border-t border-white/10 flex gap-4 bg-[#1c1c1e]">
                <button 
                    onClick={() => setStep('method')}
                    className="flex-1 py-4 rounded-xl border border-white/10 text-gray-400 font-bold hover:bg-white/5 hover:text-white transition-colors"
                >
                    Voltar
                </button>
                <button 
                    onClick={handleConfirmPix}
                    className="flex-[2] py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xl rounded-xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                >
                    <span>Confirmar Pagamento</span>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
            </div>
        </div>
    );

    const renderCardInteraction = () => (
        <div className="flex-grow flex flex-col items-center justify-center p-8 bg-[#1c1c1e] animate-slide-up text-center h-full relative">
            <div className="flex-grow flex flex-col items-center justify-center">
                <div className="w-32 h-32 bg-white/5 rounded-full flex items-center justify-center mb-8 relative">
                    <div className="absolute inset-0 rounded-full border-2 border-cyan-500 animate-ping opacity-75"></div>
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h6.768a17.968 17.968 0 01-1.939-1.244m-2.658-4.088a5.502 5.502 0 01.111-4.088 5.502 5.502 0 014.088-1.11m2.846 3.783a12.022 12.022 0 00-1.745-1.746M12 3v2.25m6.879 5.25l-2.25 2.25M17.121 5.25l-2.25 2.25M7.5 12h1" />
                    </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2 animate-pulse">Aproxime ou Insira</h3>
                <p className="text-gray-400">Aguardando leitura do cartão...</p>
            </div>
            
            <button 
                onClick={handleCancelInteraction}
                className="mt-6 text-gray-400 hover:text-white transition-colors px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 font-medium text-sm w-full md:w-auto"
            >
                Cancelar Operação
            </button>
        </div>
    );

    const renderProcessing = () => (
        <div className="flex-grow flex flex-col items-center justify-center p-8 bg-[#1c1c1e] animate-slide-up text-center h-full">
            <div className="mb-8">
                <svg className="animate-spin h-16 w-16 text-cyan-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
                {method === 'counter' ? 'Gerando Ficha...' : 'Confirmando Compra...'}
            </h3>
            <p className="text-gray-400 text-sm">
                {method === 'counter' ? 'Enviando pedido para impressão...' : 'Não remova o cartão se inserido.'}
            </p>
        </div>
    );

    const renderSuccess = () => (
        <div className="absolute inset-0 bg-emerald-600 flex flex-col items-center justify-center p-8 animate-pop-in z-50">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-2xl animate-bounce">
                <svg className="w-12 h-12 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                </svg>
            </div>
            <h2 className="text-4xl font-black text-white mb-2 tracking-tighter">SUCESSO!</h2>
            <p className="text-emerald-100 text-lg font-medium">Pagamento Aprovado</p>
        </div>
    );

    const renderTicket = () => (
        <div className="flex flex-col h-full p-6 bg-[#1c1c1e] animate-slide-up relative">
            <div className="flex-grow flex items-center justify-center w-full">
                <div className="bg-white text-black w-full max-w-sm rounded-xl shadow-2xl relative overflow-hidden flex flex-col transform hover:scale-105 transition-transform duration-300">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-gray-200 to-transparent opacity-30"></div>
                    <div className="p-6 pb-4 border-b-2 border-dashed border-gray-300 text-center">
                        <h2 className="text-3xl font-black mb-1 tracking-tighter">PEDIDO #{orderNumber}</h2>
                        {method === 'counter' && <p className="text-orange-600 font-bold text-sm uppercase mb-1 tracking-wider bg-orange-100 py-1 rounded">Pagar no Balcão</p>}
                        {method === 'pix' && <p className="text-emerald-600 font-bold text-sm uppercase mb-1 tracking-wider bg-emerald-100 py-1 rounded">Pago via Pix</p>}
                        <p className="text-gray-500 font-mono text-xs uppercase tracking-widest">Cantina duas Marias Senai Zerbini</p>
                    </div>
                    <div className="p-6 flex flex-col items-center justify-center bg-gray-50">
                        <div className="p-2 bg-white rounded-xl shadow-sm border border-gray-200">
                            <img 
                                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=PEDIDO-${orderNumber}`}
                                alt="QR Code do Pedido"
                                className="w-40 h-40 object-contain mix-blend-multiply"
                            />
                        </div>
                        <p className="mt-4 text-xs text-gray-500 font-bold text-center leading-tight tracking-tight uppercase">
                            {method === 'counter' ? 'Apresente este código no caixa' : 'Aponte a câmera para acompanhar\nou cancelar o pedido'}
                        </p>
                    </div>
                    <div className="px-6 pb-6 pt-2 space-y-2">
                        <div className="flex justify-between text-sm border-b border-gray-100 pb-2">
                            <span className="text-gray-600">Cliente</span>
                            <span className="font-bold truncate max-w-[150px]">{formData.name}</span>
                        </div>
                        {cart.length > 0 && (
                            <div className="flex justify-between text-sm border-b border-gray-100 pb-2">
                                <span className="text-gray-600">Itens</span>
                                <span className="font-bold">{cart.reduce((a, b) => a + b.quantity, 0)}</span>
                            </div>
                        )}
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Local</span>
                            <span className="font-bold">{formData.room}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex-shrink-0 flex flex-col gap-3 mt-4">
                <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-colors border border-white/10 text-sm active:scale-95">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                    Imprimir
                </button>
                <button onClick={handleReset} className="w-full py-4 bg-green-600 hover:bg-green-500 text-white font-black text-xl rounded-xl shadow-lg transition-all active:scale-[0.98]">
                    CONCLUÍDO ({timeLeft}s)
                </button>
            </div>
        </div>
    );

    const renderCartSummary = () => (
        <div className="flex flex-col h-full bg-[#1c1c1e] animate-slide-right">
            {/* Header Title */}
            <div className="p-6 pb-2">
                <h2 className="text-3xl font-black text-white flex items-center gap-2">
                    <span className="text-orange-500">Revisão do Pedido</span>
                </h2>
            </div>

            <div className="flex-grow flex flex-col md:flex-row gap-6 p-6 pt-2 overflow-hidden">
                
                {/* Left Column: Cart Items */}
                <div className="flex-1 flex flex-col min-h-0 bg-white/5 rounded-3xl p-4 border border-white/5 animate-slide-up delay-100">
                    <h3 className="text-lg font-bold text-gray-300 mb-4 flex items-center justify-between">
                        <span>Itens no Carrinho</span>
                        <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-1 rounded-lg animate-pulse">{cart.length} itens</span>
                    </h3>
                    
                    <div className="flex-grow overflow-y-auto custom-scrollbar space-y-3 pr-2">
                        {cart.map((item, index) => (
                            <div 
                                key={`${item.name}-${index}`} 
                                className="flex items-center justify-between p-3 bg-black/20 rounded-xl border border-white/5 animate-slide-right"
                                style={{ animationDelay: `${index * 50}ms` }}
                            >
                                <div className="flex-grow">
                                    <h4 className="font-bold text-white text-base leading-tight">{item.name}</h4>
                                    <p className="text-gray-400 text-xs mt-1">{item.price}</p>
                                </div>
                                
                                <div className="flex items-center gap-3 ml-2">
                                    <div className="flex items-center bg-black/40 rounded-lg p-1">
                                        <button 
                                            onClick={() => onUpdateQuantity && onUpdateQuantity(item.name, -1)}
                                            className="w-7 h-7 flex items-center justify-center hover:bg-white/10 rounded text-gray-300 transition-colors active:scale-90"
                                        >-</button>
                                        <span className="w-7 text-center font-bold text-sm">{item.quantity}</span>
                                        <button 
                                            onClick={() => onUpdateQuantity && onUpdateQuantity(item.name, 1)}
                                            className="w-7 h-7 flex items-center justify-center hover:bg-white/10 rounded text-gray-300 transition-colors active:scale-90"
                                        >+</button>
                                    </div>
                                    <button 
                                        onClick={() => onRemoveFromCart && onRemoveFromCart(item.name)}
                                        className="text-red-400 hover:text-red-300 p-2 hover:bg-red-500/10 rounded-lg transition-colors"
                                    >
                                        <TrashIcon className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                        
                        <button 
                            onClick={onAddMoreItems}
                            className="w-full py-3 border-2 border-dashed border-gray-600 hover:border-gray-400 text-gray-400 hover:text-gray-200 rounded-xl font-bold uppercase text-xs transition-all hover:bg-white/5 active:scale-99"
                        >
                            + Adicionar mais itens
                        </button>
                    </div>
                    
                    {/* Total in Left Column */}
                    <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-end">
                        <span className="text-gray-400 font-bold uppercase tracking-widest text-xs">Subtotal</span>
                        <span className="text-2xl font-black text-white">R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
                    </div>
                </div>

                {/* Right Column: User Form & Custom Request */}
                <div className="flex-1 flex flex-col min-h-0 bg-white/5 rounded-3xl p-4 border border-white/5 animate-slide-up delay-200">
                    <h3 className="text-lg font-bold text-gray-300 mb-4">Identificação</h3>
                    
                    <div className="flex-grow overflow-y-auto custom-scrollbar pr-2 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">Seu Nome</label>
                                <input 
                                    type="text" 
                                    required
                                    value={formData.name}
                                    onChange={e => setFormData({...formData, name: e.target.value})}
                                    placeholder="Ex: João Silva"
                                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">Local / Sala</label>
                                <input 
                                    type="text" 
                                    required
                                    value={formData.room}
                                    onChange={e => setFormData({...formData, room: e.target.value})}
                                    placeholder="Ex: Lab 3"
                                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">Horário</label>
                                <input 
                                    type="time" 
                                    required
                                    value={formData.time}
                                    onChange={e => setFormData({...formData, time: e.target.value})}
                                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="pt-2">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">Observações Adicionais</label>
                            <textarea 
                                value={formData.request}
                                onChange={e => setFormData({...formData, request: e.target.value})}
                                placeholder="Ex: Preciso de talheres descartáveis..."
                                className="w-full h-32 bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none resize-none transition-all"
                            ></textarea>
                        </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/10">
                         <button 
                            onClick={handleFormSubmit}
                            disabled={!formData.name || !formData.room}
                            className="w-full py-4 bg-green-600 hover:bg-green-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-bold text-xl rounded-xl shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 animate-pop-in"
                        >
                            <span>Pagar R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="bg-[#1c1c1e]/80 backdrop-blur-xl rounded-[32px] flex flex-col h-full shadow-2xl border border-white/10 overflow-hidden relative transition-all duration-500">
            
            {step === 'form' ? (
                cart.length > 0 ? (
                    // MODO CARRINHO
                    renderCartSummary()
                ) : (
                    // MODO VAZIO
                    <div className="h-full flex flex-col items-center justify-center text-center p-8 animate-pop-in">
                        <div className="w-32 h-32 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/5 animate-pulse">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">Seu carrinho está vazio</h3>
                        <p className="text-gray-400 mb-8 max-w-xs">Navegue pelo cardápio e adicione itens deliciosos para começar seu pedido.</p>
                        <button 
                            onClick={onAddMoreItems}
                            className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-cyan-900/20 hover:scale-105 active:scale-95"
                        >
                            Ir para o Cardápio
                        </button>
                    </div>
                )
            ) : (
                // --- FLUXO DE PAGAMENTO ---
                <>
                    {step === 'method' && renderMethodSelection()}
                    {step === 'pix-details' && renderPixDetails()}
                    {step === 'interaction' && renderCardInteraction()}
                    {step === 'processing' && renderProcessing()}
                    {step === 'success' && renderSuccess()}
                    {step === 'ticket' && renderTicket()}
                </>
            )}
        </div>
    );
};

export default DailyMealWidget;
