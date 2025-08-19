import React from 'react';
import { useAppState } from '../hooks/useAppState';
import { ALL_EXPANDED_BUILDINGS } from '../constantsExpanded';
import { BuildingDefinition, BuildingType } from '../types';

const BuildIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M17.293 1.293A2 2 0 0015.879 1H4.121A2 2 0 002.707 2.707L1 5.414V17a2 2 0 002 2h14a2 2 0 002-2V5.414L17.293 1.293zM10 6a2 2 0 110-4 2 2 0 010 4zM3 17v-8h14v8H3z" />
        <path d="M6 14a1 1 0 11-2 0 1 1 0 012 0zm5-2a1 1 0 100-2 1 1 0 000 2z" />
    </svg>
  );
  
const ViewIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
    </svg>
);


const BuildingCard: React.FC<{ building: BuildingDefinition }> = ({ building }) => {
    const { state } = useAppState();
    const isEraActive = building.era === state.currentEra;
  
    const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
      if (!isEraActive) {
        e.preventDefault();
        return;
      }
      e.dataTransfer.setData("buildingType", building.type);
    };
  
    return (
      <div
        draggable={isEraActive}
        onDragStart={handleDragStart}
        className={`p-2 border rounded-md flex items-center space-x-3 transition-all duration-200 group ${
          isEraActive
            ? 'bg-white shadow-sm hover:shadow-md hover:border-blue-500 cursor-grab active:cursor-grabbing'
            : 'bg-stone-200 text-stone-400 cursor-not-allowed opacity-60 hover:animate-shake'
        }`}
      >
        <div className={`w-8 h-8 rounded-sm flex-shrink-0 transition-colors ${isEraActive ? 'bg-stone-600 group-hover:bg-blue-600' : 'bg-stone-400'}`}></div>
        <div className="flex-grow">
          <p className="font-semibold text-sm">{building.name}</p>
          <p className="text-xs text-stone-500">{building.era}</p>
        </div>
      </div>
    );
  };

function ControlSidebarExpanded() {
  const { state, dispatch } = useAppState();
  
  // Group buildings by era for better organization
  const buildingsByEra = ALL_EXPANDED_BUILDINGS.reduce((acc, building) => {
    if (!acc[building.era]) acc[building.era] = [];
    acc[building.era].push(building);
    return acc;
  }, {} as Record<string, BuildingDefinition[]>);

  return (
    <aside className="w-64 bg-white border-r border-stone-300 p-4 flex flex-col space-y-6 shadow-lg z-10 relative">
      {state.viewMode === '3d' && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-20 flex items-center justify-center p-4 text-center rounded-lg">
            <p className="font-semibold text-stone-600">Building and viewing tools are disabled in 3D mode. Switch to 2D to edit the landscape.</p>
        </div>
      )}
      <div>
        <h2 className="text-sm font-bold uppercase text-stone-500 mb-2">Tools</h2>
        <div className="flex space-x-2">
          <button
            onClick={() => dispatch({ type: 'SET_ACTIVE_TOOL', payload: 'build' })}
            className={`flex-1 p-2 rounded-md flex items-center justify-center space-x-2 text-sm transition-colors ${
              state.activeTool === 'build' ? 'bg-blue-600 text-white shadow' : 'bg-stone-200 hover:bg-stone-300'
            }`}
          >
            <BuildIcon/> <span>Build</span>
          </button>
          <button
            onClick={() => dispatch({ type: 'SET_ACTIVE_TOOL', payload: 'view' })}
            className={`flex-1 p-2 rounded-md flex items-center justify-center space-x-2 text-sm transition-colors ${
              state.activeTool === 'view' ? 'bg-blue-600 text-white shadow' : 'bg-stone-200 hover:bg-stone-300'
            }`}
          >
            <ViewIcon/> <span>View</span>
          </button>
        </div>
      </div>
      <div>
        <h2 className="text-sm font-bold uppercase text-stone-500 mb-2">Building Palette</h2>
        <p className="text-xs text-stone-600 mb-2">
            Current Era: <span className="font-bold">{state.currentEra}</span>
        </p>
        <p className="text-xs text-stone-500 mb-4">
            {buildingsByEra[state.currentEra]?.length || 0} buildings available
        </p>
        <div className="space-y-3 overflow-y-auto max-h-[calc(100vh-280px)] pr-2">
            {ALL_EXPANDED_BUILDINGS.map((b, index) => (
                <BuildingCard key={`${b.type}-${b.name}-${index}`} building={b}/>
            ))}
        </div>
      </div>
    </aside>
  );
}

export default ControlSidebarExpanded;