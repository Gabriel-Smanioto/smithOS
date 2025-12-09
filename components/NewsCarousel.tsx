
import React, { useState, useEffect } from 'react';
import { NewsArticle } from '../types';

// IMPORTANT: Replace with your own NewsAPI key.
const API_KEY = "8c7fd42629f240ddb1b7f1317b9"; 

const NewsCarousel: React.FC = () => {
    const [articles, setArticles] = useState<NewsArticle[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchNews = async () => {
            const today = new Date();
            const yesterday = new Date(today);
            yesterday.setDate(yesterday.getDate() - 1);
            const fromDate = yesterday.toISOString().split('T')[0];

            const url = `https://newsapi.org/v2/everything?q=technology&from=${fromDate}&language=pt&sortBy=publishedAt&apiKey=${API_KEY}`;
            
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                if (data.articles && data.articles.length > 0) {
                    setArticles(data.articles.slice(0, 5));
                } else {
                    setError("Nenhuma notícia encontrada.");
                }
            } catch (e) {
                console.error("Failed to fetch news:", e);
                setError("Falha ao carregar notícias.");
            }
        };

        fetchNews();
    }, []);

    useEffect(() => {
        if (articles.length > 1) {
            const intervalId = setInterval(() => {
                setCurrentIndex((prevIndex) => (prevIndex + 1) % articles.length);
            }, 8000);
            return () => clearInterval(intervalId);
        }
    }, [articles.length]);

    const currentArticle = articles[currentIndex];

    if (error) {
        return (
            <div className="relative w-full p-6 bg-gray-100/70 dark:bg-black/70 rounded-b-xl">
                <h2 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 mb-2">{error}</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">Por favor, verifique sua chave de API ou a conexão com a internet.</p>
            </div>
        );
    }
    
    if (!currentArticle) {
        return (
             <div className="relative w-full p-6 bg-gray-100/70 dark:bg-black/70 rounded-b-xl">
                <h2 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 mb-2 animate-pulse">Carregando notícias...</h2>
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4 animate-pulse mt-2"></div>
            </div>
        );
    }

    return (
        <div className="relative w-full p-4 md:p-6 bg-gray-100/70 dark:bg-black/70 rounded-b-xl">
            <h2 className="text-xl md:text-2xl font-bold text-cyan-600 dark:text-cyan-400 mb-2">{currentArticle.title}</h2>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-4 h-10 overflow-hidden">{currentArticle.description}</p>
            <a href={currentArticle.url} target="_blank" rel="noopener noreferrer" className="text-xs text-cyan-600 hover:text-cyan-800 dark:text-cyan-400 dark:hover:text-white transition-colors duration-200">
                Ler matéria completa →
            </a>
            
            <div className="absolute bottom-4 right-6 flex space-x-2">
                {articles.map((_, index) => (
                    <button 
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${currentIndex === index ? 'bg-cyan-500 dark:bg-cyan-400' : 'bg-gray-400/50 dark:bg-gray-500/50 hover:bg-gray-500 dark:hover:bg-gray-400'}`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default NewsCarousel;