
import React, { forwardRef } from 'react';
import { HandCursor as HandCursorType } from '../types';

interface Props {
  cursor: HandCursorType;
}

export const HandCursor = forwardRef<HTMLDivElement, Props>(({ cursor }, ref) => {
  // Oculta via CSS se não estiver ativo, para evitar desmontar o componente e perder a referência
  const visibility = cursor.active ? 'visible' : 'hidden';

  return (
    <div
      ref={ref}
      className="fixed pointer-events-none z-[9999] transition-transform duration-75 ease-out will-change-transform flex items-center justify-center"
      style={{
        left: 0,
        top: 0,
        visibility: visibility as any,
        // A posição inicial é 0,0. O movimento é controlado via ref.style.transform no App.tsx
        // Isso remove o lag do React State Update loop
      }}
    >
      {/* Main Cursor Dot */}
      <div
        className={`rounded-full border-2 backdrop-blur-md transition-all duration-200 shadow-[0_0_20px_rgba(6,182,212,0.6)] ${
          cursor.isPinching
            ? 'w-4 h-4 bg-cyan-400 border-white scale-90'
            : 'w-6 h-6 bg-white/20 border-white/90 scale-100'
        }`}
      />
      
      {/* Scroll/Drag Indicator Ring (Shows when pinching/dragging) */}
      <div
        className={`absolute rounded-full border-2 border-cyan-400 transition-all duration-300 ${
          cursor.isPinching 
            ? 'w-10 h-10 opacity-100 scale-100 rotate-90' 
            : 'w-14 h-14 opacity-0 scale-150'
        }`}
      >
        {/* Arrows to indicate scroll capability */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full ${cursor.isPinching ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}>
             <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-1 w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_5px_cyan]"></div>
             <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -mb-1 w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_5px_cyan]"></div>
             <div className="absolute left-0 top-1/2 -translate-y-1/2 -ml-1 w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_5px_cyan]"></div>
             <div className="absolute right-0 top-1/2 -translate-y-1/2 -mr-1 w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_5px_cyan]"></div>
        </div>
      </div>
      
      {/* Click Ripple Effect */}
      <div className={`absolute inset-0 rounded-full bg-cyan-500/30 transition-all duration-500 ${cursor.isPinching ? 'w-full h-full opacity-0' : 'w-0 h-0 opacity-0'}`}></div>
    </div>
  );
});

HandCursor.displayName = 'HandCursor';
