import React from 'react';
import { BuildingInstance } from '../types';
import { EXPANDED_BUILDING_DEFINITIONS } from '../constantsExpanded';

interface BuildingSvgProps {
    instance: BuildingInstance;
    isSelected: boolean;
}

const ERA_COLORS = {
    "Old Kingdom": "#D97706",
    "New Kingdom": "#92400E",
    "Ptolemaic Period": "#7F1D1D",
}

export const BuildingSvgEnhanced: React.FC<BuildingSvgProps> = ({ instance, isSelected }) => {
    const definition = EXPANDED_BUILDING_DEFINITIONS[instance.type] || 
                      EXPANDED_BUILDING_DEFINITIONS[instance.type.split('-')[0]];
    
    console.log(`🎨 BuildingSvgEnhanced: Rendering "${instance.type}" -> "${definition?.name}" (def exists: ${!!definition})`);
    
    if (!definition) {
        console.error(`❌ BuildingSvgEnhanced: No definition found for type "${instance.type}"`);
        return null;
    }
    
    const fillColor = ERA_COLORS[definition.era];
    const strokeColor = isSelected ? "#06B6D4" : "#000000";
    const strokeWidth = isSelected ? 3 : 1;
    const opacity = 0.8;
    
    const commonProps = {
        fill: fillColor,
        stroke: strokeColor,
        strokeWidth,
        opacity,
    };
    
    const renderSvg = () => {
        const name = definition.name.toLowerCase();
        const { width, height } = definition.dimensions;
        
        // Stepped Pyramid
        if (name.includes('step') || name.includes('stepped')) {
            return (
                <g>
                    <rect x={width * 0.1} y={height * 0.7} width={width * 0.8} height={height * 0.2} {...commonProps} />
                    <rect x={width * 0.2} y={height * 0.5} width={width * 0.6} height={height * 0.2} {...commonProps} />
                    <rect x={width * 0.3} y={height * 0.3} width={width * 0.4} height={height * 0.2} {...commonProps} />
                    <rect x={width * 0.4} y={height * 0.1} width={width * 0.2} height={height * 0.2} {...commonProps} />
                </g>
            );
        }
        
        // Bent Pyramid
        if (name.includes('bent')) {
            return (
                <g>
                    <polygon 
                        points={`${width/2},${height * 0.1} ${width * 0.8},${height * 0.5} ${width * 0.9},${height * 0.9} ${width * 0.1},${height * 0.9} ${width * 0.2},${height * 0.5}`}
                        {...commonProps}
                    />
                </g>
            );
        }
        
        // Sphinx
        if (name.includes('sphinx')) {
            return (
                <g>
                    {/* Body */}
                    <ellipse cx={width * 0.4} cy={height * 0.6} rx={width * 0.35} ry={height * 0.3} {...commonProps} />
                    {/* Head */}
                    <rect x={width * 0.65} y={height * 0.4} width={width * 0.2} height={height * 0.4} {...commonProps} />
                    {/* Paws */}
                    <rect x={width * 0.1} y={height * 0.7} width={width * 0.25} height={height * 0.15} {...commonProps} />
                    <rect x={width * 0.1} y={height * 0.3} width={width * 0.25} height={height * 0.15} {...commonProps} />
                </g>
            );
        }
        
        // Obelisk
        if (name.includes('obelisk')) {
            return (
                <g>
                    <polygon 
                        points={`${width * 0.4},${height * 0.05} ${width * 0.6},${height * 0.05} ${width * 0.55},${height * 0.95} ${width * 0.45},${height * 0.95}`}
                        {...commonProps}
                    />
                    <polygon 
                        points={`${width * 0.35},${height * 0.05} ${width * 0.65},${height * 0.05} ${width * 0.5},${height * 0.001}`}
                        {...commonProps}
                        fill={strokeColor}
                    />
                </g>
            );
        }
        
        // Hypostyle Hall
        if (name.includes('hypostyle')) {
            return (
                <g>
                    <rect x={width * 0.1} y={height * 0.1} width={width * 0.8} height={height * 0.8} {...commonProps} opacity={0.5} />
                    {/* Columns */}
                    {[0.25, 0.5, 0.75].map(x => 
                        [0.25, 0.5, 0.75].map(y => (
                            <circle 
                                key={`${x}-${y}`}
                                cx={width * x} 
                                cy={height * y} 
                                r={width * 0.05} 
                                {...commonProps}
                            />
                        ))
                    )}
                </g>
            );
        }
        
        // Mastaba
        if (name.includes('mastaba')) {
            return (
                <polygon 
                    points={`${width * 0.15},${height * 0.2} ${width * 0.85},${height * 0.2} ${width * 0.95},${height * 0.8} ${width * 0.05},${height * 0.8}`}
                    {...commonProps}
                />
            );
        }
        
        // Valley/Mortuary Temple
        if (name.includes('valley') || name.includes('mortuary') || name.includes('sun temple')) {
            return (
                <g>
                    <rect x={width * 0.1} y={height * 0.2} width={width * 0.8} height={height * 0.6} {...commonProps} />
                    {/* Entrance pillars */}
                    <rect x={width * 0.2} y={height * 0.1} width={width * 0.1} height={height * 0.8} {...commonProps} />
                    <rect x={width * 0.7} y={height * 0.1} width={width * 0.1} height={height * 0.8} {...commonProps} />
                </g>
            );
        }
        
        // Default shapes based on type
        switch(instance.type) {
            case 'Pyramid':
                return <polygon points={`${width/2},${height * 0.1} ${width * 0.9},${height * 0.9} ${width * 0.1},${height * 0.9}`} {...commonProps} />;
                
            case 'PylonTemple':
                return (
                    <g>
                        <rect x={width * 0.05} y={height * 0.1} width={width * 0.35} height={height * 0.8} {...commonProps} />
                        <rect x={width * 0.6} y={height * 0.1} width={width * 0.35} height={height * 0.8} {...commonProps} />
                        <rect x={width * 0.35} y={height * 0.4} width={width * 0.3} height={height * 0.4} {...commonProps} />
                    </g>
                );
                
            case 'Causeway':
                return <rect x={width * 0.02} y={height * 0.3} width={width * 0.96} height={height * 0.4} {...commonProps} />;
                
            case 'Chapel':
                return (
                    <g>
                        <rect x={width * 0.2} y={height * 0.3} width={width * 0.6} height={height * 0.6} {...commonProps} />
                        <polygon 
                            points={`${width * 0.1},${height * 0.3} ${width * 0.9},${height * 0.3} ${width * 0.5},${height * 0.1}`}
                            {...commonProps}
                        />
                    </g>
                );
                
            default:
                return <rect x={width * 0.05} y={height * 0.05} width={width * 0.9} height={height * 0.9} {...commonProps} />;
        }
    };
    
    return (
        <svg
            width="100%"
            height="100%"
            viewBox={`0 0 ${definition.dimensions.width} ${definition.dimensions.height}`}
            className="w-full h-full drop-shadow-md group-hover:drop-shadow-xl transition-all"
            style={{ overflow: 'visible' }}
        >
            {renderSvg()}
            
            {/* Building name label */}
            <text 
                x="50%" 
                y="50%" 
                dominantBaseline="middle" 
                textAnchor="middle" 
                className="pointer-events-none select-none"
                style={{ 
                    fontSize: '8px',
                    fill: 'white',
                    stroke: 'black',
                    strokeWidth: 0.5,
                    fontWeight: 'bold',
                    textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
                }}
            >
                {definition.name}
            </text>
            
            {/* Selection indicator */}
            {isSelected && (
                <rect
                    x="0"
                    y="0"
                    width={definition.dimensions.width}
                    height={definition.dimensions.height}
                    fill="none"
                    stroke="#06B6D4"
                    strokeWidth="3"
                    strokeDasharray="5,5"
                    className="animate-pulse"
                />
            )}
        </svg>
    );
};