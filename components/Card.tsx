import React from 'react';
import { TopicCard } from '../types';

interface Props {
  // Mode 1: Topic Card (VisionHand OS Demo - Legacy)
  data?: TopicCard;
  
  // Mode 2: Generic Content Card (SmithOS Widgets)
  title?: string;
  children?: React.ReactNode;
  className?: string;
  
  // Interaction props
  onClick?: (id: string) => void;
  isHovered?: boolean;
  isPressed?: boolean;
}

export const Card: React.FC<Props> = ({ 
  data, 
  onClick, 
  isHovered, 
  isPressed,
  title,
  children,
  className
}) => {
  // Mode 1: Topic Card (Legacy Demo Style)
  if (data) {
    const scale = isPressed ? 0.95 : isHovered ? 1.05 : 1;
    const brightness = isHovered ? 1.1 : 1;
    const shadow = isHovered
      ? `0 20px 40px -5px ${data.color}40`
      : '0 4px 6px -1px rgba(0, 0, 0, 0.1)';

    return (
      <div
        id={`card-${data.id}`}
        data-clickable="true"
        className="relative group rounded-2xl p-6 glass-panel transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] select-none"
        style={{
          transform: `scale(${scale})`,
          filter: `brightness(${brightness})`,
          boxShadow: shadow,
          borderColor: isHovered ? data.color : 'rgba(255,255,255,0.1)',
        }}
        onClick={() => onClick && onClick(data.id)}
      >
        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-between">
          <div>
            <div 
              className="w-12 h-12 rounded-full mb-4 flex items-center justify-center text-xl font-bold"
              style={{ backgroundColor: `${data.color}30`, color: data.color }}
            >
              {data.title.charAt(0)}
            </div>
            <h3 className="text-2xl font-bold mb-2 text-white tracking-tight">{data.title}</h3>
            <p className="text-gray-300 leading-relaxed text-sm font-medium">{data.description}</p>
          </div>
          
          <div className="mt-4">
              <div 
                  className={`h-1 rounded-full transition-all duration-300 ${isHovered ? 'w-full' : 'w-12'}`}
                  style={{ backgroundColor: data.color }}
              />
          </div>
        </div>

        {/* Hover Glow Effect */}
        <div 
          className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
          style={{
              background: `radial-gradient(600px circle at var(--cursor-x, 50%) var(--cursor-y, 50%), ${data.color}15, transparent 40%)`
          }}
        />
      </div>
    );
  }

  // Mode 2: Generic Content Card (SmithOS Widget Style)
  return (
    <div className={`bg-white/50 dark:bg-black/20 backdrop-blur-sm rounded-lg p-6 flex flex-col h-full ${className || ''}`}>
      {title && <h3 className="text-lg font-bold text-cyan-600 dark:text-cyan-400 mb-4 flex-shrink-0">{title}</h3>}
      <div className="flex-grow overflow-y-auto custom-scrollbar">
        {children}
      </div>
    </div>
  );
};