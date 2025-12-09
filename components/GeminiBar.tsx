
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { PlusIcon, SoundBarsIcon, ThinkingIcon, CloseIcon, SunIcon, MoonIcon, CloudIcon, RainIcon } from './Icons';
import { WeatherData } from '../types';

// --- CUSTOM ICONS & GRAPHICS ---

const SparkleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M9.5 2L11.5 7.5L17 9.5L11.5 11.5L9.5 17L7.5 11.5L2 9.5L7.5 7.5L9.5 2Z" />
        <path d="M19 14L20 17L23 18L20 19L19 22L18 19L15 18L18 17L19 14Z" />
    </svg>
);

const SendIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
    </svg>
);

const WeatherIcon: React.FC<{ condition: string; isDay?: boolean; className?: string }> = ({ condition, isDay = true, className }) => {
    const lowerCondition = condition.toLowerCase();
    if (lowerCondition.includes('sol') || lowerCondition.includes('clear') || lowerCondition.includes('limpo')) {
        return isDay ? <SunIcon className={className} /> : <MoonIcon className={className} />;
    }
    if (lowerCondition.includes('chuva') || lowerCondition.includes('rain')) {
        return <RainIcon className={className} />;
    }
    if (lowerCondition.includes('nublado') || lowerCondition.includes('nuvens') || lowerCondition.includes('clouds')) {
        return <CloudIcon className={className} />;
    }
    return isDay ? <SunIcon className={className} /> : <MoonIcon className={className} />;
};

interface AssistantProps {
    isActive: boolean;
    isThinking: boolean;
    isTypingMode: boolean;
    transcript: string;
    reply: string | null;
    userQuery: string | null;
    weatherData: WeatherData | null;
    showWeather: boolean;
    onClose: () => void;
    onTextCommand: (command: string) => void;
    onModeSwitch?: () => void;
}

// --- MAIN COMPONENT ---
const GeminiBar: React.FC<AssistantProps> = ({ isActive, isThinking, isTypingMode, transcript, reply, userQuery, weatherData, showWeather, onClose, onTextCommand, onModeSwitch }) => {
    const [isRendered, setIsRendered] = useState(false);
    const [showContent, setShowContent] = useState(false);
    const [viewMode, setViewMode] = useState<'bar' | 'expanded' | 'weather'>('bar');
    const [textInput, setTextInput] = useState('');
    
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const audioContextRef = useRef<AudioContext | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const animationFrameIdRef = useRef<number | null>(null);
    const responseBodyRef = useRef<HTMLDivElement>(null);
    
    const isError = useMemo(() => (reply ? reply.toLowerCase().startsWith('erro') : false), [reply]);

    // --- AUDIO VISUALIZER SETUP ---
    useEffect(() => {
        if (isActive && !isTypingMode) {
            const setupAudioVisualizer = async () => {
                try {
                    if (!streamRef.current) {
                         streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
                    }
                    
                    if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
                        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
                        audioContextRef.current = new AudioContextClass();
                    }

                    const context = audioContextRef.current;
                    if(!context) return;

                    const analyser = context.createAnalyser();
                    analyser.fftSize = 64; // Lower FFT size for smoother, blob-like movement
                    analyser.smoothingTimeConstant = 0.85; // Increased smoothing for more fluid movement
                    analyserRef.current = analyser;

                    const source = context.createMediaStreamSource(streamRef.current);
                    source.connect(analyser);
                    sourceRef.current = source;

                    const bufferLength = analyser.frequencyBinCount;
                    const dataArray = new Uint8Array(bufferLength);

                    const draw = () => {
                        if (!analyserRef.current || !containerRef.current) return;
                        analyserRef.current.getByteFrequencyData(dataArray);
                        
                        // Calculate average volume
                        let sum = 0;
                        for(let i = 0; i < bufferLength; i++) {
                            sum += dataArray[i];
                        }
                        const avg = sum / bufferLength;
                        
                        // Normalize to 0-1 range, with a gentle boost curve
                        const intensity = Math.min(1, (avg / 50)); 
                        
                        // Apply to CSS variable for organic pulsing
                        containerRef.current.style.setProperty('--audio-intensity', intensity.toString());
                        animationFrameIdRef.current = requestAnimationFrame(draw);
                    };
                    draw();
                } catch (err) {
                    console.warn("Audio visualizer init failed", err);
                }
            };
            setupAudioVisualizer();
        }

        return () => {
            if (animationFrameIdRef.current) cancelAnimationFrame(animationFrameIdRef.current);
        };
    }, [isActive, isTypingMode]);

    // --- CLEANUP ---
    useEffect(() => {
        if (!isActive) {
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
                streamRef.current = null;
            }
            if (audioContextRef.current) {
                audioContextRef.current.close();
                audioContextRef.current = null;
            }
        }
    }, [isActive]);


    // --- STATE MANAGEMENT ---
    useEffect(() => {
        if (isActive) {
            setIsRendered(true);
            // Small delay for enter animation
            setTimeout(() => setShowContent(true), 10);
            
            // Determine Mode
            if (showWeather && weatherData) {
                setViewMode('weather');
            } else if (reply || userQuery) {
                setViewMode('expanded');
            } else {
                setViewMode('bar');
            }

            if (isTypingMode) {
                setTimeout(() => inputRef.current?.focus(), 200);
            }
        } else {
            setShowContent(false);
            setTimeout(() => {
                setIsRendered(false);
                setViewMode('bar');
                setTextInput('');
            }, 600); // Match transition duration
        }
    }, [isActive, reply, userQuery, weatherData, showWeather, isTypingMode]);

    // Auto-scroll
    useEffect(() => {
        if (responseBodyRef.current) {
            const scrollOptions: ScrollToOptions = {
                top: responseBodyRef.current.scrollHeight,
                behavior: 'smooth'
            };
            responseBodyRef.current.scrollTo(scrollOptions);
        }
    }, [reply]);


    const handleTextSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (textInput.trim() && !isThinking) {
            onTextCommand(textInput.trim());
            setTextInput('');
        }
    };

    if (!isRendered) return null;

    // --- DYNAMIC STYLES ---
    
    // Determine container dimensions based on mode
    let containerClasses = "";
    if (viewMode === 'bar') {
        containerClasses = "w-[90%] max-w-[500px] h-[70px] rounded-[35px]";
    } else if (viewMode === 'expanded') {
         containerClasses = "w-[92%] max-w-[650px] h-[60vh] max-h-[550px] rounded-[40px]";
    } else if (viewMode === 'weather') {
        containerClasses = "w-[90%] max-w-[380px] h-[480px] rounded-[40px]";
    }

    return (
        <div 
            className="fixed inset-0 z-50 flex items-end justify-center pb-10 pointer-events-none"
        >
            {/* Dark Overlay when expanded - Smooth Fade */}
            <div 
                className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-700 ease-in-out ${viewMode !== 'bar' ? 'opacity-100' : 'opacity-0'}`} 
                onClick={onClose}
                style={{ pointerEvents: viewMode !== 'bar' ? 'auto' : 'none' }}
            />

            <div 
                ref={containerRef}
                style={{ '--audio-intensity': 0 } as React.CSSProperties}
                className={`
                    relative pointer-events-auto
                    transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-transform
                    ${containerClasses}
                    ${showContent ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-90'}
                `}
            >
                {/* --- ORGANIC GLOW EFFECT (SmithOS Blue/Cyan Liquid Style) --- */}
                <div className="absolute -inset-[1px] rounded-[inherit] overflow-hidden pointer-events-none z-0">
                    <div className="absolute inset-0 bg-[#0f172a]" /> {/* Deep dark blue base */}
                    
                    {/* Liquid Light Orbs - Layered for depth */}
                    <div className="absolute top-1/2 left-1/2 w-[150%] h-[150%] opacity-60 mix-blend-screen filter blur-[50px] animate-liquid-slow"
                         style={{ background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)' }} /> {/* Cyan */}
                    
                    <div className="absolute top-1/2 left-1/2 w-[120%] h-[120%] opacity-50 mix-blend-screen filter blur-[40px] animate-liquid-fast"
                         style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)' }} /> {/* Blue */}

                    {/* Audio Reactive Pulse Overlay */}
                    <div 
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] opacity-40 mix-blend-plus-lighter filter blur-[30px] transition-transform duration-75 ease-linear"
                        style={{ 
                            background: 'conic-gradient(from 180deg, transparent, #22d3ee, transparent)', 
                            transform: `translate(-50%, -50%) scale(calc(0.8 + var(--audio-intensity) * 0.4)) rotate(calc(var(--audio-intensity) * 20deg))` 
                        }}
                    />
                    
                    {/* Inner Shine for Glass Edge */}
                    <div className="absolute inset-0 rounded-[inherit] border border-white/10 shadow-[inset_0_0_20px_rgba(255,255,255,0.05)]" />
                </div>

                {/* --- MAIN CONTENT CONTAINER --- */}
                <div className="absolute inset-[1px] bg-black/60 backdrop-blur-[40px] rounded-[inherit] overflow-hidden flex flex-col z-10 shadow-2xl">
                    
                    {/* HEADER / INPUT AREA */}
                    <div className={`relative z-20 flex items-center px-5 py-2 transition-all duration-500 ${viewMode === 'bar' ? 'h-full' : 'h-[70px] border-b border-white/5'}`}>
                        
                        {/* LEFT ICON (Sparkle or Spinner) */}
                        <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 shadow-lg mr-3 group">
                            {isThinking && !reply ? (
                                <ThinkingIcon className="w-5 h-5 text-cyan-300 animate-spin duration-1000" />
                            ) : (
                                <SparkleIcon className={`w-5 h-5 text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] transition-transform duration-500 ${isActive && !isTypingMode ? 'scale-110' : 'scale-100'}`} />
                            )}
                        </div>

                        {/* MIDDLE CONTENT (Input or Status) */}
                        <div className="flex-grow relative h-10 flex items-center overflow-hidden">
                            {isTypingMode ? (
                                <form onSubmit={handleTextSubmit} className="w-full flex items-center animate-fade-in-right">
                                    <input
                                        ref={inputRef}
                                        type="text"
                                        value={textInput}
                                        onChange={e => setTextInput(e.target.value)}
                                        placeholder="Digite com o Smith..."
                                        className="w-full bg-transparent border-none text-white text-lg placeholder-white/30 focus:ring-0 p-0 font-light tracking-wide"
                                        autoFocus
                                    />
                                    {textInput && (
                                        <button type="submit" className="ml-2 p-2 bg-cyan-500 text-white rounded-full hover:bg-cyan-400 transition-colors shadow-lg hover:scale-110 active:scale-95 duration-200">
                                            <SendIcon className="w-3.5 h-3.5" />
                                        </button>
                                    )}
                                </form>
                            ) : (
                                <div 
                                    className="w-full h-full flex items-center cursor-text group"
                                    onClick={() => onModeSwitch && onModeSwitch()}
                                >
                                    <p className={`text-lg font-light tracking-wide transition-all duration-500 truncate ${transcript ? 'text-white' : 'text-white/60'}`}>
                                        {isThinking && !reply ? (
                                            <span className="animate-pulse">Processando...</span>
                                        ) : (
                                            transcript || "Como posso ajudar?"
                                        )}
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* RIGHT ACTIONS */}
                        <div className="flex-shrink-0 flex items-center ml-3 gap-2">
                             {/* Mode Switcher */}
                            {!isTypingMode && (
                                <button 
                                    onClick={() => onModeSwitch && onModeSwitch()}
                                    className="p-2 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-all duration-200"
                                    title="Digitar"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                                    </svg>
                                </button>
                            )}
                            
                            <button 
                                onClick={onClose}
                                className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/15 text-white/70 hover:text-white transition-all duration-200 backdrop-blur-md border border-transparent hover:border-white/10"
                            >
                                <CloseIcon className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* EXPANDED CONTENT AREA */}
                    {viewMode === 'expanded' && (
                         <div 
                            ref={responseBodyRef}
                            className="flex-grow overflow-y-auto custom-scrollbar p-6 pt-2 space-y-6 opacity-0 animate-fade-in-up"
                            style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}
                        >
                            {/* User Bubble */}
                            {userQuery && (
                                <div className="flex justify-end">
                                    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl rounded-tr-sm px-5 py-3 max-w-[85%] shadow-sm">
                                        <p className="text-white/90 text-[15px] leading-relaxed">{userQuery}</p>
                                    </div>
                                </div>
                            )}

                            {/* AI Response */}
                            {(reply || isThinking) && (
                                <div className="flex justify-start items-start animate-fade-in">
                                     {/* Avatar */}
                                     <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 mr-3 flex-shrink-0 shadow-[0_0_12px_rgba(6,182,212,0.5)] border border-white/10 mt-1" />
                                     
                                     <div className="max-w-[90%]">
                                        {reply ? (
                                            <div className="space-y-3 text-white/90 leading-relaxed text-[16px] font-light tracking-wide">
                                                {reply.split('\n').map((line, i) => (
                                                    <p key={i}>{line}</p>
                                                ))}
                                            </div>
                                        ) : (
                                             <div className="flex space-x-1.5 mt-3 px-1">
                                                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                            </div>
                                        )}
                                        {isError && (
                                            <div className="mt-2 text-sm text-red-400 font-medium bg-red-500/10 px-3 py-2 rounded-lg border border-red-500/20 inline-block">
                                                Falha no processamento. Tente novamente.
                                            </div>
                                        )}
                                     </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* WEATHER MODE */}
                    {viewMode === 'weather' && weatherData && (
                        <div className="flex-grow p-8 flex flex-col items-center text-white animate-fade-in-up opacity-0" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
                            <h2 className="text-2xl font-bold tracking-tight">{weatherData.location}</h2>
                            <p className="text-base text-cyan-200 font-medium mb-8 capitalize bg-cyan-900/30 px-3 py-1 rounded-full border border-cyan-500/20 mt-2">{weatherData.condition}</p>
                            
                            <div className="w-32 h-32 mb-4 drop-shadow-[0_0_40px_rgba(6,182,212,0.4)] transition-transform duration-500 hover:scale-110">
                                <WeatherIcon condition={weatherData.condition} isDay={weatherData.isDay} className="w-full h-full" />
                            </div>
                            
                            <div className="text-8xl font-thin tracking-tighter mb-8 relative text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">
                                {weatherData.temperature}°
                            </div>

                            <div className="w-full grid grid-cols-5 gap-2">
                                {weatherData.hourly.slice(0, 5).map((hour, i) => (
                                    <div key={i} className="flex flex-col items-center bg-white/5 rounded-2xl p-2 border border-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors">
                                        <span className="text-[10px] text-white/50 mb-1 font-bold">{hour.time}</span>
                                        <WeatherIcon condition={hour.condition} isDay={hour.isDay} className="w-5 h-5 my-1 text-cyan-100" />
                                        <span className="text-sm font-bold">{hour.temp}°</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                </div>
            </div>

            <style>{`
                @keyframes liquid-slow {
                    0% { transform: translate(-50%, -50%) rotate(0deg) scale(1); border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
                    33% { transform: translate(-50%, -50%) rotate(120deg) scale(1.1); border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; }
                    66% { transform: translate(-50%, -50%) rotate(240deg) scale(0.9); border-radius: 40% 60% 30% 70% / 60% 40% 60% 40%; }
                    100% { transform: translate(-50%, -50%) rotate(360deg) scale(1); border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
                }
                @keyframes liquid-fast {
                    0% { transform: translate(-50%, -50%) rotate(0deg) scale(0.9); border-radius: 50% 50% 30% 70% / 50% 70% 30% 50%; }
                    50% { transform: translate(-50%, -50%) rotate(180deg) scale(1.1); border-radius: 30% 70% 70% 30% / 70% 30% 70% 30%; }
                    100% { transform: translate(-50%, -50%) rotate(360deg) scale(0.9); border-radius: 50% 50% 30% 70% / 50% 70% 30% 50%; }
                }
                .animate-liquid-slow {
                    animation: liquid-slow 10s linear infinite;
                }
                .animate-liquid-fast {
                    animation: liquid-fast 7s linear infinite reverse;
                }
                .animate-fade-in-right {
                    animation: fadeInRight 0.3s ease-out forwards;
                }
                @keyframes fadeInRight {
                    from { opacity: 0; transform: translateX(-10px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                .animate-fade-in-up {
                    animation: fadeInUp 0.5s ease-out forwards;
                }
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                     animation: fadeIn 0.5s ease-out forwards;
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default GeminiBar;
