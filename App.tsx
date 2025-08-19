import React from 'react';
import { AppStateProvider, useAppState } from './hooks/useAppState';
import CanvasEnhanced from './components/CanvasEnhanced';
import Canvas3DFinal from './components/Canvas3DFinal';
import ControlSidebarExpanded from './components/ControlSidebarExpanded';
import TimelineExtended from './components/TimelineExtended';
import InformationPanel from './components/InformationPanel';
import GeminiInfoModal from './components/GeminiInfoModal';
import ViewToggle from './components/ViewToggle';
import DamageLog from './components/DamageLog';

const AppContent = () => {
  const { state } = useAppState();

  return (
    <div className="w-screen h-screen flex flex-col font-sans overflow-hidden bg-stone-100">
      <header className="p-4 border-b border-stone-300 bg-white shadow-sm z-20 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-stone-700">The Diachronic Sandbox</h1>
          <p className="text-sm text-stone-500">Exploring visibility and chronology in ancient landscapes.</p>
        </div>
        <ViewToggle />
      </header>
      <div className="flex-grow flex relative">
        <ControlSidebarExpanded />
        <main className="flex-grow flex flex-col">
          {state.viewMode === '2d' ? <CanvasEnhanced /> : <Canvas3DFinal />}
          <TimelineExtended />
        </main>
        <InformationPanel />
      </div>
      
      {/* Damage Log - positioned over the main content */}
      <div className="absolute bottom-4 right-4 z-30">
        <DamageLog />
      </div>
      
      <GeminiInfoModal />
    </div>
  );
}


function App() {
  return (
    <AppStateProvider>
      <AppContent />
    </AppStateProvider>
  );
}

export default App;