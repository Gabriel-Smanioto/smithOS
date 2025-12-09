import React from 'react';
import { TopicCard } from '../types';

interface Props {
  topic: TopicCard;
  onClose: () => void;
  isHovered: boolean;
  isPressed: boolean;
}

export const DetailModal: React.FC<Props> = ({ topic, onClose, isHovered, isPressed }) => {
  // Button state styles
  const btnScale = isPressed ? 0.95 : isHovered ? 1.05 : 1;
  const btnBg = isHovered ? 'bg-red-500' : 'bg-white/10';
  const btnText = isHovered ? 'text-white' : 'text-red-400';

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative max-w-2xl w-full bg-neutral-900/90 border border-white/10 rounded-3xl p-8 shadow-2xl overflow-hidden">
        
        {/* Decorative Glow */}
        <div 
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-[100px] opacity-40 pointer-events-none"
          style={{ backgroundColor: topic.color }}
        />

        <div className="relative z-10">
            <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                    <div 
                        className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg"
                        style={{ backgroundColor: topic.color, color: '#000' }}
                    >
                        {topic.title.charAt(0)}
                    </div>
                    <div>
                        <h2 className="text-4xl font-bold text-white tracking-tight">{topic.title}</h2>
                        <p className="text-white/50 font-mono text-sm uppercase tracking-widest">System ID: {topic.id}</p>
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                <div className="p-6 rounded-xl bg-white/5 border border-white/5">
                    <h3 className="text-lg font-medium text-cyan-400 mb-2">System Analysis</h3>
                    <p className="text-xl text-gray-200 leading-relaxed">{topic.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                        <span className="text-xs text-white/40 uppercase">Visual Prompt</span>
                        <p className="text-sm text-white/70 mt-1 font-mono line-clamp-2">{topic.imagePrompt}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                         <span className="text-xs text-white/40 uppercase">Status</span>
                         <div className="flex items-center gap-2 mt-1">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"/>
                            <span className="text-sm text-white/70">Online & Interactive</span>
                         </div>
                    </div>
                </div>
            </div>

            {/* Close Button - Interactive */}
            <div className="mt-10 flex justify-end">
                <div
                    id="btn-close"
                    data-clickable="true"
                    className={`px-8 py-4 rounded-full font-bold tracking-wide transition-all duration-200 flex items-center gap-2 cursor-pointer border border-white/10 ${btnBg} ${btnText}`}
                    style={{ transform: `scale(${btnScale})` }}
                >
                    <span>CLOSE INTERFACE</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};