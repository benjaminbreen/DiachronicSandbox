import React from 'react';
import { useAppState } from '../hooks/useAppState';
import { EXTENDED_ERAS, ERA_DATE_RANGES, ExtendedEra } from '../constantsExtended';

function TimelineExtended() {
  const { state, dispatch } = useAppState();
  
  // Find current index in extended timeline
  const currentIndex = EXTENDED_ERAS.indexOf(state.currentEra as ExtendedEra);
  const validIndex = currentIndex >= 0 ? currentIndex : 0;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newIndex = parseInt(event.target.value, 10);
    const newEra = EXTENDED_ERAS[newIndex];
    // Only set era if it's valid (first 3 are the original eras)
    if (newIndex < 3) {
      dispatch({ type: 'SET_ERA', payload: newEra as any });
    } else {
      // For extended periods, we still show them but keep the same building state
      // This allows damage accumulation without new buildings
      dispatch({ type: 'SET_ERA', payload: newEra as any });
    }
  };

  const currentEra = EXTENDED_ERAS[validIndex];
  const dateRange = ERA_DATE_RANGES[currentEra];

  return (
    <footer className="w-full bg-white border-t border-stone-300 p-4 shadow-inner-top z-10">
      <div className="max-w-6xl mx-auto">
        <label htmlFor="timeline-slider" className="block text-center text-sm font-medium text-stone-700 mb-2">
          Historical Period: <span className="font-bold text-blue-600">{currentEra}</span>
          <span className="block text-xs text-stone-500 mt-1">{dateRange}</span>
        </label>
        <div className="relative">
          <input
            id="timeline-slider"
            type="range"
            min="0"
            max={EXTENDED_ERAS.length - 1}
            value={validIndex}
            onChange={handleChange}
            className="w-full h-3 bg-stone-200 rounded-lg appearance-none cursor-pointer slider"
            step="1"
          />
          <div className="flex justify-between text-xs text-stone-500 px-1 mt-2">
            {EXTENDED_ERAS.map((era, index) => (
              <span 
                key={era} 
                className={`text-center ${index === validIndex ? 'font-bold text-blue-600' : ''}`}
                style={{ 
                  fontSize: EXTENDED_ERAS.length > 5 ? '10px' : '12px',
                  lineHeight: '1.2'
                }}
              >
                {era.replace(' Period', '')}
              </span>
            ))}
          </div>
        </div>
        
        {validIndex >= 3 && (
          <div className="text-center mt-2 p-2 bg-amber-50 border border-amber-200 rounded-md">
            <p className="text-xs text-amber-700">
              <strong>Extended Period:</strong> No new construction, but existing buildings continue to accumulate historical damage and deterioration.
            </p>
          </div>
        )}
      </div>
      
      <style>{`
        .slider {
          background: linear-gradient(
            to right,
            #B45309 0%, #B45309 14.3%,
            #9A3412 14.3%, #9A3412 28.6%,
            #7F1D1D 28.6%, #7F1D1D 42.9%,
            #4F3A3C 42.9%, #4F3A3C 57.2%,
            #2C5530 57.2%, #2C5530 71.5%,
            #1A2F4A 71.5%, #1A2F4A 85.8%,
            #444444 85.8%, #444444 100%
          );
          height: 12px;
        }
        
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #ffffff;
          border: 2px solid #3b82f6;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #ffffff;
          border: 2px solid #3b82f6;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
      `}</style>
    </footer>
  );
}

export default TimelineExtended;