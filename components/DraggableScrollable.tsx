
import React, { useRef, useState, MouseEvent, ReactNode } from 'react';

interface DraggableScrollableProps {
    children: ReactNode;
    className?: string;
    style?: React.CSSProperties;
    direction?: 'horizontal' | 'vertical' | 'both';
}

export const DraggableScrollable: React.FC<DraggableScrollableProps> = ({ 
    children, 
    className = "", 
    style = {},
    direction = 'both' 
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [startY, setStartY] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const [scrollTop, setScrollTop] = useState(0);

    const handleMouseDown = (e: MouseEvent) => {
        if (!ref.current) return;
        setIsDragging(true);
        setStartX(e.pageX - ref.current.offsetLeft);
        setStartY(e.pageY - ref.current.offsetTop);
        setScrollLeft(ref.current.scrollLeft);
        setScrollTop(ref.current.scrollTop);
    };

    const handleMouseLeave = () => {
        setIsDragging(false);
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const handleMouseMove = (e: MouseEvent) => {
        if (!isDragging || !ref.current) return;
        e.preventDefault();

        if (direction === 'horizontal' || direction === 'both') {
            const x = e.pageX - ref.current.offsetLeft;
            const walkX = (x - startX) * 1.5; // Speed multiplier
            ref.current.scrollLeft = scrollLeft - walkX;
        }

        if (direction === 'vertical' || direction === 'both') {
            const y = e.pageY - ref.current.offsetTop;
            const walkY = (y - startY) * 1.5; // Speed multiplier
            ref.current.scrollTop = scrollTop - walkY;
        }
    };

    return (
        <div
            ref={ref}
            className={`overflow-auto cursor-grab active:cursor-grabbing no-scrollbar ${className}`}
            style={style}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
        >
            {children}
        </div>
    );
};
