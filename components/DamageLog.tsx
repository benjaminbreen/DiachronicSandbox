/**
 * Damage Log Component
 * Displays historical damage events with dates and causes
 */

import React, { useState } from 'react';
import { useAppState } from '../hooks/useAppState';
import { extendedDamageSystem } from '../damageSystemExtended';

const DamageLog: React.FC = () => {
    const { state } = useAppState();
    const { buildings, currentEra, selectedBuildingId } = state;
    const [isExpanded, setIsExpanded] = useState(false);

    // Get damage events for the selected building, or show summary for all buildings
    const getDamageEvents = () => {
        if (selectedBuildingId) {
            // Show events for selected building only
            const selectedBuilding = buildings.find(b => b.id === selectedBuildingId);
            if (!selectedBuilding) return [];
            
            return extendedDamageSystem.generateDamageEvents(selectedBuildingId, currentEra as any);
        } else {
            // Show recent events from all buildings
            const allEvents = buildings.flatMap(building => 
                extendedDamageSystem.generateDamageEvents(building.id, currentEra as any)
            );
            return allEvents
                .sort((a, b) => b.year - a.year) // Most recent first
                .slice(0, 10); // Limit to recent events
        }
    };

    const damageEvents = getDamageEvents();
    
    if (damageEvents.length === 0) {
        return null;
    }

    const selectedBuilding = selectedBuildingId ? 
        buildings.find(b => b.id === selectedBuildingId) : null;

    return (
        <div className="bg-stone-100 border-l-4 border-amber-500 shadow-lg max-w-md">
            {/* Header */}
            <div 
                className="p-3 cursor-pointer hover:bg-stone-200 transition-colors"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center justify-between">
                    <h3 className="font-bold text-stone-800 text-sm flex items-center">
                        📜 Damage Chronicles
                        {selectedBuilding && (
                            <span className="ml-2 text-xs font-normal text-stone-600">
                                - {selectedBuilding.type}
                            </span>
                        )}
                    </h3>
                    <div className="flex items-center space-x-2">
                        <span className="text-xs text-stone-500 bg-stone-300 px-2 py-1 rounded">
                            {damageEvents.length} events
                        </span>
                        <svg 
                            className={`w-4 h-4 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Event List */}
            {isExpanded && (
                <div className="border-t border-stone-300">
                    <div className="max-h-80 overflow-y-auto">
                        {damageEvents.map((event, index) => (
                            <div 
                                key={event.id}
                                className={`p-3 border-b border-stone-200 hover:bg-stone-50 transition-colors
                                    ${index === 0 ? 'bg-amber-50' : ''}`}
                            >
                                {/* Event Header */}
                                <div className="flex items-start justify-between mb-2">
                                    <div className="flex items-center space-x-2">
                                        <span className="text-xs font-bold text-amber-700 bg-amber-200 px-2 py-1 rounded">
                                            {event.year} CE
                                        </span>
                                        <span className="text-xs text-stone-500 capitalize">
                                            {event.damageType.replace('_', ' ')}
                                        </span>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs font-medium text-stone-600">
                                            {event.era}
                                        </div>
                                        <div className="text-xs text-red-600 font-bold">
                                            {(event.severity * 100).toFixed(0)}% damage
                                        </div>
                                    </div>
                                </div>

                                {/* Event Description */}
                                <p className="text-sm text-stone-700 leading-relaxed mb-2">
                                    {event.cause}
                                </p>

                                {/* Affected Parts */}
                                {event.affectedParts.length > 0 && (
                                    <div className="flex flex-wrap gap-1">
                                        <span className="text-xs text-stone-500">Affected:</span>
                                        {event.affectedParts.map((part, i) => (
                                            <span 
                                                key={i}
                                                className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded"
                                            >
                                                {part}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                    
                    {/* Footer */}
                    <div className="p-2 text-center text-xs text-stone-500 bg-stone-50">
                        {selectedBuilding ? 
                            `Showing damage history for ${selectedBuilding.type}` :
                            `Showing recent damage across all buildings in ${currentEra}`
                        }
                    </div>
                </div>
            )}
        </div>
    );
};

export default DamageLog;