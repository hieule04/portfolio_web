import React, { useState } from 'react';
import { AppID, WindowState } from './types';
import { APPS } from './constants';
import MenuBar from './components/MenuBar';
import Dock from './components/Dock';
import Window from './components/Window';

// Initial state for windows
const initialWindowStates: Record<AppID, WindowState> = {
  [AppID.FINDER]: { isOpen: true, isMinimized: false, isMaximized: false, zIndex: 1, position: { x: 50, y: 50 }, size: { width: 800, height: 500 } },
  [AppID.SAFARI]: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: 0, position: { x: 80, y: 80 }, size: { width: 900, height: 600 } },
  [AppID.TERMINAL]: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: 0, position: { x: 150, y: 150 }, size: { width: 600, height: 400 } },
  [AppID.MAIL]: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: 0, position: { x: 200, y: 200 }, size: { width: 600, height: 400 } },
  [AppID.GENIE]: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: 0, position: { x: 300, y: 100 }, size: { width: 400, height: 600 } },
  [AppID.SETTINGS]: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: 0, position: { x: 0, y: 0 }, size: { width: 0, height: 0 } },
  [AppID.PHOTOS]: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: 0, position: { x: 0, y: 0 }, size: { width: 0, height: 0 } },
};

const App: React.FC = () => {
  const [windowStates, setWindowStates] = useState<Record<AppID, WindowState>>(initialWindowStates);
  const [activeAppId, setActiveAppId] = useState<AppID>(AppID.FINDER);
  const [maxZIndex, setMaxZIndex] = useState(1);

  const activeAppTitle = APPS.find(app => app.id === activeAppId)?.title || 'Finder';

  const handleOpenApp = (id: AppID) => {
    setWindowStates(prev => {
      const isAlreadyOpen = prev[id].isOpen;
      const isMinimized = prev[id].isMinimized;
      const newZ = maxZIndex + 1;
      
      setMaxZIndex(newZ);
      setActiveAppId(id);

      if (isAlreadyOpen && !isMinimized) {
         // Bring to front
         return {
            ...prev,
            [id]: { ...prev[id], zIndex: newZ }
         };
      }

      return {
        ...prev,
        [id]: { ...prev[id], isOpen: true, isMinimized: false, zIndex: newZ }
      };
    });
  };

  const handleClose = (id: AppID) => {
    setWindowStates(prev => ({
      ...prev,
      [id]: { ...prev[id], isOpen: false }
    }));
    // If closing active app, default back to Finder or generic
    if (activeAppId === id) setActiveAppId(AppID.FINDER);
  };

  const handleMinimize = (id: AppID) => {
    setWindowStates(prev => ({
      ...prev,
      [id]: { ...prev[id], isMinimized: true }
    }));
    setActiveAppId(AppID.FINDER); // De-focus
  };

  const handleMaximize = (id: AppID) => {
    setWindowStates(prev => ({
      ...prev,
      [id]: { ...prev[id], isMaximized: !prev[id].isMaximized }
    }));
    handleFocus(id);
  };

  const handleFocus = (id: AppID) => {
    if (activeAppId === id) return;
    const newZ = maxZIndex + 1;
    setMaxZIndex(newZ);
    setActiveAppId(id);
    setWindowStates(prev => ({
      ...prev,
      [id]: { ...prev[id], zIndex: newZ }
    }));
  };

  const handleMove = (id: AppID, x: number, y: number) => {
    setWindowStates(prev => ({
      ...prev,
      [id]: { ...prev[id], position: { x, y } }
    }));
  };

  // Get list of open app IDs for the Dock indicator
  const openAppIds = (Object.keys(windowStates) as AppID[]).filter(id => windowStates[id].isOpen);

  return (
    <div 
      className="relative w-screen h-screen overflow-hidden bg-cover bg-center font-sans text-gray-900"
      style={{ backgroundImage: 'url(https://picsum.photos/1920/1080?blur=2)' }}
    >
      {/* Background overlay for better contrast if needed */}
      <div className="absolute inset-0 bg-black/10 pointer-events-none" />

      <MenuBar activeApp={activeAppTitle} />

      {/* Desktop Area - container for windows */}
      <div className="relative w-full h-full pt-8 pb-20">
        {APPS.map(app => (
          <Window
            key={app.id}
            id={app.id}
            title={app.title}
            windowState={windowStates[app.id]}
            onClose={handleClose}
            onMinimize={handleMinimize}
            onMaximize={handleMaximize}
            onFocus={handleFocus}
            onMove={handleMove}
          >
            {app.component}
          </Window>
        ))}
      </div>

      <Dock 
        apps={APPS} 
        openApps={openAppIds} 
        onAppClick={handleOpenApp} 
      />
    </div>
  );
};

export default App;
