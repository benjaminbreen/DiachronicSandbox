
import React from 'react';
import { useAppState } from '../hooks/useAppState';
import { BUILDING_DEFINITIONS } from '../constants';

const InfoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline-block text-blue-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
    </svg>
);

const GeminiIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline-block" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.51,2.1,12,2,11.49,2.1A10,10,0,0,0,2.1,11.49,10,10,0,0,0,12,22h.53a.5.5,0,0,0,.5-.5V21.47a.5.5,0,0,0-.5-.5H12a9,9,0,0,1,0-18h.07a.5.5,0,0,0,.5-.5V2.53a.5.5,0,0,0-.5-.5Z" />
        <path d="M19.9,12.51,20,12,19.9,11.49A10,10,0,0,0,11.49,2.1,10,10,0,0,0,2,12v.53a.5.5,0,0,0,.5.5h.03a.5.5,0,0,0,.5-.5V12a9,9,0,0,1,18,0v.07a.5.5,0,0,0,.5.5h.03a.5.5,0,0,0,.5-.5Z" />
    </svg>
);


function InformationPanel() {
  const { state, dispatch } = useAppState();
  const { activeTool, selectedBuildingId, viewer, lineOfSight } = state;

  const selectedBuilding = selectedBuildingId ? state.buildings.find(b => b.id === selectedBuildingId) : null;
  const selectedBuildingDef = selectedBuilding ? BUILDING_DEFINITIONS[selectedBuilding.type] : null;
  const obstructingBuilding = lineOfSight?.obstructingBuildingId ? state.buildings.find(b => b.id === lineOfSight.obstructingBuildingId) : null;
  const obstructingBuildingDef = obstructingBuilding ? BUILDING_DEFINITIONS[obstructingBuilding.type] : null;

  const handleDelete = () => {
    if (selectedBuildingId) {
      dispatch({ type: 'DELETE_BUILDING', payload: selectedBuildingId });
    }
  };

  const handleAskGemini = () => {
    if (selectedBuildingId) {
        dispatch({ type: 'OPEN_GEMINI_MODAL', payload: selectedBuildingId });
    }
  }

  const renderContent = () => {
    if (activeTool === 'view') {
        if(lineOfSight?.isObstructed) {
            return (
                <div>
                    <h3 className="font-bold text-lg mb-2 text-red-600">View Obstructed</h3>
                    <p>The line of sight is blocked by:</p>
                    <p className="font-semibold mt-1">{obstructingBuildingDef?.name}</p>
                    <p className="text-sm text-stone-500">Era: {obstructingBuildingDef?.era}</p>
                    <button onClick={() => dispatch({ type: 'CLEAR_VIEWER' })} className="mt-4 w-full bg-stone-500 text-white text-sm font-semibold py-2 px-4 rounded-md hover:bg-stone-600 transition-colors">Clear View</button>
                </div>
            )
        }
        if(lineOfSight && !lineOfSight.isObstructed && viewer?.targetId) {
             return (
                <div>
                    <h3 className="font-bold text-lg mb-2 text-green-600">View Clear</h3>
                    <p>The line of sight is unobstructed.</p>
                    <button onClick={() => dispatch({ type: 'CLEAR_VIEWER' })} className="mt-4 w-full bg-stone-500 text-white text-sm font-semibold py-2 px-4 rounded-md hover:bg-stone-600 transition-colors">Clear View</button>
                </div>
            )
        }

      return (
        <div>
          <h3 className="font-bold text-lg mb-2">Viewer Tool Active</h3>
          <div className="text-sm space-y-2 p-3 bg-blue-50 border border-blue-200 rounded-md">
            <p><InfoIcon/>{!viewer ? 'Click anywhere on the canvas to place a viewer.' : 'Click on a structure to test the line of sight from the viewer.'}</p>
          </div>
            {viewer && <button onClick={() => dispatch({ type: 'CLEAR_VIEWER' })} className="mt-4 w-full bg-stone-500 text-white text-sm font-semibold py-2 px-4 rounded-md hover:bg-stone-600 transition-colors">Clear View</button>}
        </div>
      );
    }

    if (selectedBuilding && selectedBuildingDef) {
      return (
        <div>
          <h3 className="font-bold text-lg mb-2">Structure Details</h3>
          <p className="font-semibold">{selectedBuildingDef.name}</p>
          <p className="text-sm text-stone-500">Era: {selectedBuildingDef.era}</p>
          <p className="text-sm text-stone-500">ID: <code className="text-xs">{selectedBuilding.id.substring(0,8)}</code></p>
          <div className="mt-4 space-y-2">
            <button
              onClick={handleAskGemini}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-semibold py-2 px-4 rounded-md hover:opacity-90 transition-opacity flex items-center justify-center"
            >
              <GeminiIcon/> Ask Gemini
            </button>
            <button
              onClick={handleDelete}
              className="w-full bg-red-500 text-white text-sm font-semibold py-2 px-4 rounded-md hover:bg-red-600 transition-colors"
            >
              Delete Structure
            </button>
          </div>
        </div>
      );
    }
    
    return (
        <div>
            <h3 className="font-bold text-lg mb-2">Information</h3>
            <div className="text-sm space-y-2 p-3 bg-stone-100 border border-stone-200 rounded-md">
                <p><InfoIcon/>Select a tool or a placed structure to see more information here.</p>
            </div>
        </div>
    );
  };

  return (
    <aside className="w-64 bg-white border-l border-stone-300 p-4 shadow-lg z-10">
      {renderContent()}
    </aside>
  );
}

export default InformationPanel;
