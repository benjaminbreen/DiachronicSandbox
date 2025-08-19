
import React, { useEffect } from 'react';
import { useAppState } from '../hooks/useAppState';
import { getBuildingInfoFromGemini } from '../lib/gemini';
import { BUILDING_DEFINITIONS } from '../constants';

const LoadingSpinner = () => (
    <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
    </div>
)

function GeminiInfoModal() {
  const { state, dispatch } = useAppState();
  const { isGeminiModalOpen, geminiIsLoading, geminiResponse, geminiQueryBuildingId } = state;

  const building = geminiQueryBuildingId ? state.buildings.find(b => b.id === geminiQueryBuildingId) : null;
  const buildingDef = building ? BUILDING_DEFINITIONS[building.type] : null;

  useEffect(() => {
    if (isGeminiModalOpen && buildingDef && !geminiResponse && !geminiIsLoading) {
      dispatch({ type: 'SET_GEMINI_LOADING', payload: true });
      getBuildingInfoFromGemini(buildingDef)
        .then(response => {
          dispatch({ type: 'SET_GEMINI_RESPONSE', payload: response });
        })
        .catch(error => {
          dispatch({ type: 'SET_GEMINI_RESPONSE', payload: 'An error occurred. Please try again.' });
        });
    }
  }, [isGeminiModalOpen, buildingDef, geminiResponse, geminiIsLoading, dispatch]);

  if (!isGeminiModalOpen) return null;

  return (
    <div 
        className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
        onClick={() => dispatch({ type: 'CLOSE_GEMINI_MODAL' })}
    >
      <div 
        className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <header className="p-4 border-b flex justify-between items-center">
          <h2 className="text-lg font-bold">
            Gemini Insights: <span className="text-blue-600">{buildingDef?.name}</span>
          </h2>
          <button 
            onClick={() => dispatch({ type: 'CLOSE_GEMINI_MODAL' })}
            className="text-stone-500 hover:text-stone-800"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>
        <main className="p-6 overflow-y-auto">
          {geminiIsLoading && <LoadingSpinner />}
          {geminiResponse && (
            <div className="prose max-w-none whitespace-pre-wrap font-sans text-stone-700">
                {geminiResponse}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default GeminiInfoModal;
