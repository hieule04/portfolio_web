import React from 'react';
import { AppConfig, AppID } from '../types';

interface DockProps {
  apps: AppConfig[];
  openApps: AppID[];
  onAppClick: (id: AppID) => void;
}

const Dock: React.FC<DockProps> = ({ apps, openApps, onAppClick }) => {
  return (
    <div className="fixed bottom-2 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl p-2 flex items-end gap-2 shadow-2xl mb-2">
        {apps.map((app) => (
          <div key={app.id} className="group relative flex flex-col items-center gap-1">
            <button
              onClick={() => onAppClick(app.id)}
              className={`
                relative w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center 
                transition-all duration-300 ease-out 
                hover:scale-110 hover:-translate-y-2
                active:scale-95 active:translate-y-0
                shadow-lg
                ${app.color}
              `}
            >
              <app.icon className="text-white w-7 h-7 md:w-8 md:h-8" strokeWidth={1.5} />
            </button>
            {/* Dot indicator for open apps */}
            <div className={`w-1 h-1 rounded-full bg-white/80 transition-opacity duration-200 ${openApps.includes(app.id) ? 'opacity-100' : 'opacity-0'}`}></div>
            
            {/* Tooltip */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#1e1e1e]/80 backdrop-blur text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10">
              {app.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dock;
