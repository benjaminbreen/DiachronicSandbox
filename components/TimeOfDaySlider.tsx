import React, { useState } from 'react';

interface TimeOfDaySliderProps {
  onTimeChange: (time: number) => void;
}

export const TimeOfDaySlider: React.FC<TimeOfDaySliderProps> = ({ onTimeChange }) => {
  const [time, setTime] = useState(12); // 12 noon default
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setTime(newTime);
    onTimeChange(newTime);
  };
  
  const getTimeLabel = (hour: number) => {
    if (hour < 6) return 'Night';
    if (hour < 8) return 'Dawn';
    if (hour < 10) return 'Morning';
    if (hour < 14) return 'Noon';
    if (hour < 17) return 'Afternoon';
    if (hour < 19) return 'Sunset';
    if (hour < 21) return 'Dusk';
    return 'Night';
  };
  
  const getTimeEmoji = (hour: number) => {
    if (hour < 6 || hour >= 21) return '🌙';
    if (hour < 8) return '🌅';
    if (hour < 17) return '☀️';
    if (hour < 19) return '🌇';
    return '🌆';
  };
  
  return (
    <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 bg-white/95 backdrop-blur-md rounded-xl p-5 shadow-xl border border-white/20 z-10 transition-all duration-300 hover:scale-105">
      <div className="flex items-center space-x-4">
        <div className="text-3xl animate-pulse">{getTimeEmoji(time)}</div>
        <div className="flex flex-col">
          <label className="text-sm text-stone-700 font-bold mb-2 tracking-wide">
            Time of Day: <span className="text-amber-600">{getTimeLabel(time)}</span> ({time.toFixed(1)}:00)
          </label>
          <div className="relative">
            <input
              type="range"
              min="0"
              max="24"
              step="0.5"
              value={time}
              onChange={handleChange}
              className="w-72 h-3 rounded-full appearance-none cursor-pointer slider-enhanced"
              style={{
                background: `linear-gradient(to right, 
                  #1e3a8a 0%, 
                  #4c1d95 15%, 
                  #fbbf24 35%, 
                  #f59e0b 50%, 
                  #fbbf24 65%, 
                  #4c1d95 85%, 
                  #1e3a8a 100%)`
              }}
            />
            {/* Position indicator */}
            <div 
              className="absolute top-1/2 w-4 h-4 bg-white border-2 border-stone-400 rounded-full shadow-lg pointer-events-none transform -translate-y-1/2 transition-all duration-200"
              style={{ left: `${(time / 24) * 100}%`, marginLeft: '-8px' }}
            />
          </div>
          <div className="flex justify-between text-xs text-stone-600 mt-2 font-medium">
            <span>0:00</span>
            <span>6:00</span>
            <span>12:00</span>
            <span>18:00</span>
            <span>24:00</span>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .slider-enhanced::-webkit-slider-thumb {
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: white;
          border: 2px solid #666;
          cursor: pointer;
          box-shadow: 0 2px 6px rgba(0,0,0,0.3);
          transition: transform 0.2s;
        }
        
        .slider-enhanced::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 4px 12px rgba(0,0,0,0.4);
        }
        
        .slider-enhanced::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: white;
          border: 2px solid #666;
          cursor: pointer;
          box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        }
      `}</style>
    </div>
  );
};