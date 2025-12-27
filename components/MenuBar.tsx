import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Search, Command } from 'lucide-react';

interface MenuBarProps {
  activeApp: string;
}

const MenuBar: React.FC<MenuBarProps> = ({ activeApp }) => {
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setDate(new Date()), 1000 * 60);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (d: Date) => {
    const options: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: 'numeric' };
    return d.toLocaleDateString('en-US', options).replace(',', '');
  };

  return (
    <div className="h-8 bg-black/20 backdrop-blur-xl flex items-center justify-between px-4 text-white/90 text-sm font-medium z-50 fixed top-0 w-full select-none shadow-sm">
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center hover:bg-white/10 rounded px-2 py-1 transition-colors cursor-pointer">
           <Command size={16} fill="currentColor" />
        </div>
        <span className="font-bold text-white cursor-pointer">{activeApp}</span>
        <div className="hidden md:flex gap-4 font-normal text-white/80">
          <span className="hover:bg-white/10 rounded px-2 py-0.5 cursor-pointer transition-colors">File</span>
          <span className="hover:bg-white/10 rounded px-2 py-0.5 cursor-pointer transition-colors">Edit</span>
          <span className="hover:bg-white/10 rounded px-2 py-0.5 cursor-pointer transition-colors">View</span>
          <span className="hover:bg-white/10 rounded px-2 py-0.5 cursor-pointer transition-colors">Window</span>
          <span className="hover:bg-white/10 rounded px-2 py-0.5 cursor-pointer transition-colors">Help</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
         <div className="flex items-center gap-3">
             <div className="hover:bg-white/10 rounded p-1 cursor-pointer transition-colors">
               <Battery size={18} />
             </div>
             <div className="hover:bg-white/10 rounded p-1 cursor-pointer transition-colors">
               <Wifi size={16} />
             </div>
             <div className="hover:bg-white/10 rounded p-1 cursor-pointer transition-colors">
               <Search size={16} />
             </div>
         </div>
         <span className="cursor-default hover:bg-white/10 rounded px-2 py-0.5 transition-colors">
            {formatDate(date)}
         </span>
      </div>
    </div>
  );
};

export default MenuBar;
