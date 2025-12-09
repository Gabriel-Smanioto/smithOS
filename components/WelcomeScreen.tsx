
import React, { useState } from 'react';

interface WelcomeScreenProps {
    onEnter: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onEnter }) => {
    const [step, setStep] = useState(0);

    const steps = [
        {
            id: 0,
            title: "SMITH OS",
            subtitle: "O Futuro da Gestão Educacional",
            description: "Uma arquitetura digital inovadora desenvolvida para o SENAI. Redefinindo a interação entre alunos, docentes e o ambiente de ensino.",
            icon: (
                <div className="w-24 h-24 border-2 border-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.5)] bg-black">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-cyan-400">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M15.5 8C14.5299 8 13.7942 8.44181 13.25 9.125C12.7058 8.44181 11.9701 8 11 8C9.34315 8 8 9.34315 8 11C8 12.6569 9.34315 14 11 14H13C14.6569 14 16 15.3431 16 17C16 18.6569 14.6569 20 13 20C11.3431 20 10 18.6569 10 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
            ),
            buttonText: "Conhecer o Sistema"
        },
        {
            id: 1,
            title: "Interação Natural",
            subtitle: "Controle sem Toque",
            description: "Navegue pela interface utilizando apenas gestos manuais e comandos de voz. Uma experiência fluida, higiênica e futurista, ideal para laboratórios e salas de aula.",
            icon: (
                <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center backdrop-blur-md shadow-2xl">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
                    </svg>
                </div>
            ),
            buttonText: "Próximo"
        },
        {
            id: 2,
            title: "IA Nativa SENAI",
            subtitle: "Processamento Local & Seguro",
            description: "Uma inteligência modelada sob medida para se adaptar a docentes, alunos e à infraestrutura. Seus dados são processados localmente, garantindo privacidade absoluta e tratamento rigoroso de informações sensíveis, sem envio para nuvens externas.",
            icon: (
                <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center backdrop-blur-md shadow-2xl">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                </div>
            ),
            buttonText: "Próximo"
        },
        {
            id: 3,
            title: "Ecossistema Conectado",
            subtitle: "Gestão Integrada",
            description: "Controle iluminação, temperatura, acesso e equipamentos de qualquer ambiente. O SENAI totalmente conectado em uma única plataforma segura.",
            icon: (
                <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center backdrop-blur-md shadow-2xl">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                </div>
            ),
            buttonText: "INICIAR SISTEMA"
        }
    ];

    const nextStep = () => {
        if (step < steps.length - 1) {
            setStep(step + 1);
        } else {
            onEnter();
        }
    };

    const currentData = steps[step];

    return (
        <div className="relative w-screen h-screen bg-black text-white overflow-hidden flex flex-col items-center justify-center z-50">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-900 via-black to-black"></div>
            <div className="absolute top-0 left-0 w-full h-full opacity-30 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100 contrast-150"></div>
            
            {/* Animated Orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] animate-pulse-slow"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

            <div className="relative z-10 text-center max-w-4xl px-6 flex flex-col items-center">
                
                {/* Icon Transition */}
                <div key={`icon-${step}`} className="mb-10 animate-pop-in">
                    {currentData.icon}
                </div>

                {/* Text Content Transition */}
                <div key={`text-${step}`} className="animate-slide-up flex flex-col items-center">
                    <h2 className="text-sm md:text-base font-bold text-cyan-500 uppercase tracking-[0.3em] mb-3">{currentData.subtitle}</h2>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 leading-tight">
                        {currentData.title}
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-400 mb-12 font-light leading-relaxed max-w-2xl mx-auto">
                        {currentData.description}
                    </p>
                </div>

                {/* Progress Indicators */}
                <div className="flex space-x-3 mb-10">
                    {steps.map((s) => (
                        <button 
                            key={s.id} 
                            onClick={() => setStep(s.id)}
                            className={`h-1.5 rounded-full transition-all duration-500 ${step === s.id ? 'w-12 bg-cyan-500' : 'w-3 bg-gray-800 hover:bg-gray-700'}`}
                        />
                    ))}
                </div>

                <button 
                    onClick={nextStep}
                    className="group relative inline-flex items-center justify-center px-12 py-4 text-lg font-bold text-white transition-all duration-200 bg-white/5 border border-white/20 rounded-full hover:bg-white/10 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] focus:outline-none ring-offset-2 focus:ring-2 ring-cyan-500 active:scale-95"
                >
                    <span>{currentData.buttonText}</span>
                    <svg className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </button>

                <div className="mt-16 flex justify-center space-x-8 text-xs text-gray-600 uppercase tracking-widest font-bold">
                    <span>SENAI Architecture</span>
                    <span>•</span>
                    <span>Local Intelligence</span>
                </div>
            </div>
        </div>
    );
};

export default WelcomeScreen;
