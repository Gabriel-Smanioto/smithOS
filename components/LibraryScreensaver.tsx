
import React, { useState, useEffect } from 'react';

interface LibraryScreensaverProps {
    onWake: () => void;
}

const quotes = [
    { text: "Um livro é um sonho que você segura na mão.", author: "Neil Gaiman" },
    { text: "Não há amigo tão leal quanto um livro.", author: "Ernest Hemingway" },
    { text: "Ler é viajar sem sair do lugar.", author: "Victor Hugo" },
    { text: "Os livros são espelhos: neles só se vê o que possuímos dentro.", author: "Carlos Ruiz Zafón" },
    { text: "A leitura de um bom livro é um diálogo incessante: o livro fala e a alma responde.", author: "André Maurois" },
    { text: "Quem não lê, mal fala, mal ouve, mal vê.", author: "Malba Tahan" },
    { text: "Muitos homens iniciaram uma nova era na sua vida a partir da leitura de um livro.", author: "Henry David Thoreau" }
];

const LibraryScreensaver: React.FC<LibraryScreensaverProps> = ({ onWake }) => {
    const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
    const [fade, setFade] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setFade(false);
            setTimeout(() => {
                setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
                setFade(true);
            }, 1000); // Wait for fade out
        }, 8000); // Change every 8 seconds

        return () => clearInterval(interval);
    }, []);

    const currentQuote = quotes[currentQuoteIndex];

    return (
        <div 
            onClick={onWake}
            onMouseMove={onWake}
            onTouchStart={onWake}
            className="fixed inset-0 z-[999] bg-black cursor-none flex flex-col items-center justify-center select-none"
        >
            {/* Background Ambient */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-900 via-black to-black opacity-80"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-cyan-900/10 rounded-full blur-[150px] animate-pulse-slow"></div>

            <div className={`relative z-10 max-w-4xl px-8 text-center transition-opacity duration-1000 ease-in-out ${fade ? 'opacity-100' : 'opacity-0'}`}>
                <h1 className="text-4xl md:text-6xl font-serif text-gray-200 leading-tight mb-8 italic">
                    "{currentQuote.text}"
                </h1>
                <p className="text-xl md:text-2xl text-cyan-500 font-light tracking-widest uppercase">
                    — {currentQuote.author}
                </p>
            </div>

            <div className="absolute bottom-10 text-white/20 text-sm animate-pulse font-mono">
                Toque para explorar o acervo
            </div>
        </div>
    );
};

export default LibraryScreensaver;
