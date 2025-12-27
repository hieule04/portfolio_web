import React, { useState, useEffect, useRef } from 'react';
import { AppID, WindowState } from '../types';
import { X, Minus, Square, Maximize2 } from 'lucide-react';

interface WindowProps {
  id: AppID;
  title: string;
  windowState: WindowState;
  onClose: (id: AppID) => void;
  onMinimize: (id: AppID) => void;
  onMaximize: (id: AppID) => void;
  onFocus: (id: AppID) => void;
  onMove: (id: AppID, x: number, y: number) => void;
  children: React.ReactNode;
}

const Window: React.FC<WindowProps> = ({
  id,
  title,
  windowState,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onMove,
  children,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const windowRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (windowState.isMaximized) return;
    setIsDragging(true);
    const rect = windowRef.current?.getBoundingClientRect();
    if (rect) {
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
    onFocus(id);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        onMove(id, e.clientX - dragOffset.x, e.clientY - dragOffset.y);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset, id, onMove]);

  if (!windowState.isOpen || windowState.isMinimized) return null;

  const style: React.CSSProperties = windowState.isMaximized
    ? {
        top: 32, // Menu bar height
        left: 0,
        width: '100%',
        height: 'calc(100% - 32px - 80px)', // Minus menu bar and dock area
        zIndex: windowState.zIndex,
      }
    : {
        top: windowState.position.y,
        left: windowState.position.x,
        width: windowState.size.width,
        height: windowState.size.height,
        zIndex: windowState.zIndex,
      };

  return (
    <div
      ref={windowRef}
      className={`absolute flex flex-col bg-[#1e1e1ecc] backdrop-blur-xl rounded-lg shadow-2xl border border-white/10 overflow-hidden transition-shadow duration-200 ${
        isDragging ? 'cursor-grabbing' : ''
      }`}
      style={style}
      onMouseDown={() => onFocus(id)}
    >
      {/* Title Bar */}
      <div
        className="h-10 bg-white/5 border-b border-white/5 flex items-center px-4 select-none justify-between shrink-0"
        onMouseDown={handleMouseDown}
        onDoubleClick={() => onMaximize(id)}
      >
        <div className="flex gap-2 group">
          <button
            onClick={(e) => { e.stopPropagation(); onClose(id); }}
            className="w-3 h-3 rounded-full bg-[#ff5f57] flex items-center justify-center text-black/50 hover:text-black/80"
          >
            <X size={8} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onMinimize(id); }}
            className="w-3 h-3 rounded-full bg-[#febc2e] flex items-center justify-center text-black/50 hover:text-black/80"
          >
            <Minus size={8} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onMaximize(id); }}
            className="w-3 h-3 rounded-full bg-[#28c840] flex items-center justify-center text-black/50 hover:text-black/80"
          >
             {windowState.isMaximized ? <Square size={8} className="opacity-0 group-hover:opacity-100 transition-opacity" /> : <Maximize2 size={8} className="opacity-0 group-hover:opacity-100 transition-opacity" />}
          </button>
        </div>
        <div className="text-white/80 text-sm font-medium">{title}</div>
        <div className="w-14"></div> {/* Spacer for balance */}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto text-white p-1 scrollbar-hide relative">
         {children}
      </div>
    </div>
  );
};

export default Window;
