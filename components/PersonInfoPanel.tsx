import React from 'react';

interface PersonData {
    name: string;
    age: number;
    profession: string;
    birthPlace: string;
    visitReason: string;
}

interface PersonInfoPanelProps {
    person: PersonData;
    onClose: () => void;
    onPOVMode: () => void;
}

export const PersonInfoPanel: React.FC<PersonInfoPanelProps> = ({ person, onClose, onPOVMode }) => {
    return (
        <div className="fixed right-4 top-1/2 transform -translate-y-1/2 w-80 bg-gradient-to-b from-black/95 to-stone-900/95 text-white rounded-xl shadow-2xl z-50 backdrop-blur-md border border-amber-500/50 animate-in slide-in-from-right duration-300">
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-600 to-amber-700 p-4 rounded-t-xl border-b border-amber-500/30">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold text-white drop-shadow-sm">{person.name}</h2>
                    <button 
                        onClick={onClose}
                        className="text-white hover:text-red-300 text-2xl font-bold transition-colors duration-200 hover:scale-110 transform"
                    >
                        ×
                    </button>
                </div>
                <p className="text-amber-100 text-sm mt-1 opacity-90">📜 Visitor Information</p>
            </div>
            
            {/* Content */}
            <div className="p-6 space-y-4">
                {/* Basic Info */}
                <div className="bg-gray-800 bg-opacity-50 p-4 rounded-lg">
                    <h3 className="text-amber-400 font-semibold mb-3 text-sm uppercase tracking-wide">Personal Details</h3>
                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <span className="text-gray-300">Age:</span>
                            <span className="text-white font-medium">{person.age} years</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-300">Profession:</span>
                            <span className="text-amber-200 font-medium">{person.profession}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-300">Birth Place:</span>
                            <span className="text-white">{person.birthPlace}</span>
                        </div>
                    </div>
                </div>
                
                {/* Visit Purpose */}
                <div className="bg-gray-800 bg-opacity-50 p-4 rounded-lg">
                    <h3 className="text-amber-400 font-semibold mb-3 text-sm uppercase tracking-wide">Visit Purpose</h3>
                    <p className="text-gray-100 italic leading-relaxed">
                        "{person.visitReason}"
                    </p>
                </div>
                
                {/* Actions */}
                <div className="flex space-x-3 pt-2">
                    <button
                        onClick={onPOVMode}
                        className="flex-1 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white px-4 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl hover:scale-105 transform"
                    >
                        <span>👁️</span>
                        <span>Follow (POV Mode)</span>
                    </button>
                    
                    <button
                        onClick={onClose}
                        className="bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-500 hover:to-gray-600 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 transform"
                    >
                        Close
                    </button>
                </div>
                
                {/* Historical Context */}
                <div className="bg-amber-900 bg-opacity-30 p-4 rounded-lg border border-amber-600 border-opacity-30">
                    <h3 className="text-amber-400 font-semibold mb-2 text-sm uppercase tracking-wide">Historical Context</h3>
                    <p className="text-amber-100 text-sm leading-relaxed">
                        {getProfessionContext(person.profession)}
                    </p>
                </div>
            </div>
        </div>
    );
};

function getProfessionContext(profession: string): string {
    const contexts: Record<string, string> = {
        'Priest': 'Religious officials were highly respected in ancient Egypt, responsible for temple rituals, maintaining divine statues, and preserving sacred knowledge.',
        'Scribe': 'Literate officials who recorded important information, managed administrative tasks, and held significant social status in Egyptian society.',
        'Stone Mason': 'Skilled craftsmen who shaped the limestone blocks for pyramids and temples, using copper tools and wooden sledges for construction.',
        'Guard': 'Protectors of sacred sites and royal tombs, often stationed at strategic points to prevent grave robbing and maintain order.',
        'Merchant': 'Traders who facilitated commerce along the Nile, exchanging goods between different regions and contributing to Egypt\'s prosperity.',
        'Pilgrim': 'Devout visitors traveling to sacred sites for religious purposes, seeking blessings or fulfilling spiritual obligations.',
        'Noble': 'Members of the elite class, often related to royal families or holding high administrative positions in the pharaoh\'s government.',
        'Worker': 'Common laborers who performed various tasks from farming to construction, forming the backbone of Egyptian civilization.'
    };
    
    return contexts[profession] || 'An important member of ancient Egyptian society, contributing to the rich cultural heritage of this civilization.';
}