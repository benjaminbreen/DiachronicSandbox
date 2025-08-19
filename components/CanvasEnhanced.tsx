import React, { useRef, useEffect, useState } from 'react';
import { useAppState } from '../hooks/useAppState';
import { ERAS } from '../constants';
import { EXPANDED_BUILDING_DEFINITIONS } from '../constantsExpanded';
import { BuildingInstance, BuildingType } from '../types';
import { lineIntersectsRotatedRect } from '../lib/geometry';
import { BuildingSvgEnhanced } from './BuildingSvgEnhanced';

const RotationHandle: React.FC<{
    instance: BuildingInstance,
    canvasRef: React.RefObject<HTMLDivElement>
}> = ({ instance, canvasRef }) => {
    const { dispatch } = useAppState();

    const handleMouseDown = (e: React.MouseEvent) => {
        e.stopPropagation();
        dispatch({ type: 'SET_ROTATING_ID', payload: instance.id });
    };

    return (
        <div
            className="absolute -top-6 left-1/2 -translate-x-1/2 w-5 h-5 bg-blue-500 rounded-full cursor-alias border-2 border-white shadow-md hover:scale-125 transition-transform"
            onMouseDown={handleMouseDown}
            style={{ zIndex: 12 }}
        />
    )
}

const Building: React.FC<{ instance: BuildingInstance; canvasRef: React.RefObject<HTMLDivElement> }> = ({ instance, canvasRef }) => {
    const { state, dispatch } = useAppState();
    const { currentEra, selectedBuildingId, activeTool, draggingBuildingId } = state;
    const definition = EXPANDED_BUILDING_DEFINITIONS[instance.type] || 
                      EXPANDED_BUILDING_DEFINITIONS[instance.type.split('-')[0]];
    
    if (!definition) return null;
    
    const eraIndex = ERAS.indexOf(definition.era);
    const currentEraIndex = ERAS.indexOf(currentEra);
    const isVisible = eraIndex <= currentEraIndex;
    const isSelected = selectedBuildingId === instance.id;

    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        if (activeTool !== 'build' || draggingBuildingId) return;
        e.stopPropagation();
        dispatch({ type: 'SELECT_BUILDING', payload: instance.id });
        dispatch({ type: 'SET_DRAGGING_ID', payload: instance.id });
    };

    const handleBuildingClick = (e: React.MouseEvent) => {
        if (activeTool === 'view' && state.viewer && !state.viewer.targetId) {
            e.stopPropagation();
            dispatch({ type: 'SET_VIEWER', payload: { position: state.viewer.position, targetId: instance.id } });
        }
    };

    return (
        <div
            onMouseDown={handleMouseDown}
            onClick={handleBuildingClick}
            className={`absolute transition-opacity duration-500 group
                ${!isVisible ? 'opacity-20 pointer-events-none' : 'opacity-100'}
                ${activeTool === 'build' && isVisible ? 'cursor-move' : ''}
                ${activeTool === 'view' && isVisible ? 'cursor-pointer' : ''}
            `}
            style={{
                left: instance.position.x,
                top: instance.position.y,
                width: definition.dimensions.width,
                height: definition.dimensions.height,
                transform: `rotate(${instance.rotation}deg)`,
                zIndex: isSelected ? 10 : 1,
            }}
        >
            <BuildingSvgEnhanced instance={instance} isSelected={isSelected} />
            {isSelected && activeTool === 'build' && <RotationHandle instance={instance} canvasRef={canvasRef}/>}
        </div>
    );
};


const ViewerMarker = () => {
    const { state } = useAppState();
    if (!state.viewer || state.activeTool !== 'view') return null;

    return (
        <div className="absolute w-6 h-6 -translate-x-3 -translate-y-3" style={{ left: state.viewer.position.x, top: state.viewer.position.y, zIndex: 20 }}>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-blue-500 drop-shadow-lg" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
            </svg>
        </div>
    );
};

const LineOfSightOverlay = () => {
    const { state, dispatch } = useAppState();
    const { viewer, buildings, currentEra, lineOfSight } = state;

    useEffect(() => {
        if (!viewer || !viewer.targetId) {
            if (lineOfSight) dispatch({ type: 'SET_LINE_OF_SIGHT', payload: { isObstructed: false, obstructingBuildingId: null } });
            return;
        }

        const targetBuilding = buildings.find(b => b.id === viewer.targetId);
        if (!targetBuilding) return;

        const targetDef = EXPANDED_BUILDING_DEFINITIONS[targetBuilding.type] || 
                         EXPANDED_BUILDING_DEFINITIONS[targetBuilding.type.split('-')[0]];
        const p1 = viewer.position;
        const p2 = { x: targetBuilding.position.x + targetDef.dimensions.width / 2, y: targetBuilding.position.y + targetDef.dimensions.height / 2 };

        const currentEraIndex = ERAS.indexOf(currentEra);
        const relevantBuildings = buildings.filter(b => {
            if (b.id === viewer.targetId) return false;
            const bDef = EXPANDED_BUILDING_DEFINITIONS[b.type] || 
                        EXPANDED_BUILDING_DEFINITIONS[b.type.split('-')[0]];
            return ERAS.indexOf(bDef.era) <= currentEraIndex;
        });
        
        let obstruction = null;
        for (const building of relevantBuildings) {
            const def = EXPANDED_BUILDING_DEFINITIONS[building.type] || 
                       EXPANDED_BUILDING_DEFINITIONS[building.type.split('-')[0]];
            const rect = { ...building.position, ...def.dimensions };
            if (lineIntersectsRotatedRect(p1, p2, rect, building.rotation)) {
                obstruction = building.id;
                break;
            }
        }
        
        dispatch({ type: 'SET_LINE_OF_SIGHT', payload: { isObstructed: !!obstruction, obstructingBuildingId: obstruction } });

    }, [viewer, buildings, currentEra, dispatch]);

    if (!viewer || !viewer.targetId || !lineOfSight) return null;

    const targetBuilding = buildings.find(b => b.id === viewer.targetId);
    if (!targetBuilding) return null;
    
    const targetDef = EXPANDED_BUILDING_DEFINITIONS[targetBuilding.type] || 
                     EXPANDED_BUILDING_DEFINITIONS[targetBuilding.type.split('-')[0]];

    const p1 = viewer.position;
    const p2 = { x: targetBuilding.position.x + targetDef.dimensions.width / 2, y: targetBuilding.position.y + targetDef.dimensions.height / 2 };
    
    const isObstructed = lineOfSight.isObstructed;
    const obstructingBuilding = lineOfSight.obstructingBuildingId ? buildings.find(b => b.id === lineOfSight.obstructingBuildingId) : null;
    const obstructingDef = obstructingBuilding ? 
                           (EXPANDED_BUILDING_DEFINITIONS[obstructingBuilding.type] || 
                            EXPANDED_BUILDING_DEFINITIONS[obstructingBuilding.type.split('-')[0]]) : null;

    return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{zIndex: 15}}>
            {isObstructed && obstructingBuilding && obstructingDef && <rect
                x={obstructingBuilding.position.x}
                y={obstructingBuilding.position.y}
                width={obstructingDef.dimensions.width}
                height={obstructingDef.dimensions.height}
                className="fill-red-500 opacity-50"
                transform={`rotate(${obstructingBuilding.rotation} ${obstructingBuilding.position.x + obstructingDef.dimensions.width/2} ${obstructingBuilding.position.y + obstructingDef.dimensions.height/2})`}
            />}
            <line
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={isObstructed ? '#DC2626' : '#16A34A'}
                strokeWidth="3"
                strokeDasharray={isObstructed ? "8 4" : "none"}
                style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))' }}
            />
        </svg>
    )
};


function CanvasEnhanced() {
  const { state, dispatch } = useAppState();
  const { buildings, activeTool, draggingBuildingId, rotatingBuildingId } = state;
  const canvasRef = useRef<HTMLDivElement>(null);
  
  const handleDragOver = (e: React.DragEvent) => e.preventDefault();
  
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!canvasRef.current) return;
    const buildingType = e.dataTransfer.getData("buildingType") as BuildingType;
    console.log(`🏗️ DROP: Received building type: "${buildingType}"`);
    if (!buildingType) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const definition = EXPANDED_BUILDING_DEFINITIONS[buildingType] || 
                      EXPANDED_BUILDING_DEFINITIONS[buildingType.split('-')[0]];
    console.log(`🏗️ DROP: Found definition:`, definition);
    const x = e.clientX - rect.left - definition.dimensions.width / 2;
    const y = e.clientY - rect.top - definition.dimensions.height / 2;
    
    console.log(`🏗️ DROP: Adding building "${buildingType}" at (${x}, ${y})`);
    dispatch({ type: 'ADD_BUILDING', payload: { type: buildingType, position: { x, y } } });
  };
  
  const handleCanvasClick = () => {
    if (activeTool === 'build') {
      dispatch({ type: 'SELECT_BUILDING', payload: null });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!draggingBuildingId && !rotatingBuildingId) return;
    if (!canvasRef.current) return;
    const parentRect = canvasRef.current.getBoundingClientRect();

    if (draggingBuildingId) {
        const draggedBuilding = state.buildings.find(b => b.id === draggingBuildingId);
        if (!draggedBuilding) return;
        const def = EXPANDED_BUILDING_DEFINITIONS[draggedBuilding.type] || 
                   EXPANDED_BUILDING_DEFINITIONS[draggedBuilding.type.split('-')[0]];
        const newX = e.clientX - parentRect.left - def.dimensions.width / 2;
        const newY = e.clientY - parentRect.top - def.dimensions.height / 2;
        dispatch({ type: 'MOVE_BUILDING', payload: { id: draggingBuildingId, position: { x: newX, y: newY } } });
    } else if (rotatingBuildingId) {
        const rotatingBuilding = state.buildings.find(b => b.id === rotatingBuildingId);
        if (!rotatingBuilding) return;

        const def = EXPANDED_BUILDING_DEFINITIONS[rotatingBuilding.type] || 
                   EXPANDED_BUILDING_DEFINITIONS[rotatingBuilding.type.split('-')[0]];
        const buildingCenterX = rotatingBuilding.position.x + def.dimensions.width / 2;
        const buildingCenterY = rotatingBuilding.position.y + def.dimensions.height / 2;
        
        const mouseX = e.clientX - parentRect.left;
        const mouseY = e.clientY - parentRect.top;

        const angleRad = Math.atan2(mouseY - buildingCenterY, mouseX - buildingCenterX);
        const angleDeg = angleRad * (180 / Math.PI) + 90; // +90 to align with top handle

        dispatch({ type: 'ROTATE_BUILDING', payload: { id: rotatingBuildingId, rotation: angleDeg } });
    }
  };

  const handleMouseUp = () => {
    if (draggingBuildingId) dispatch({ type: 'SET_DRAGGING_ID', payload: null });
    if (rotatingBuildingId) dispatch({ type: 'SET_ROTATING_ID', payload: null });
  };
  
  const handleCanvasLeftClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (activeTool !== 'view') return;
    if (!canvasRef.current) return;
    if ((e.target as HTMLElement) !== canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const position = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    
    if (!state.viewer) {
        dispatch({ type: 'SET_VIEWER', payload: { position, targetId: null } });
    }
  };


  return (
    <div 
        ref={canvasRef}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={handleCanvasClick}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseDown={handleCanvasLeftClick}
        className={`flex-grow relative overflow-hidden bg-stone-200 
            bg-[linear-gradient(to_right,rgba(200,200,200,0.8)_1px,transparent_1px),linear-gradient(to_bottom,rgba(200,200,200,0.8)_1px,transparent_1px)] 
            bg-[size:40px_40px] ${activeTool === 'view' && !state.viewer ? 'cursor-crosshair' : 'cursor-default'}`}
    >
        {/* The Nile */}
        <div className="absolute top-0 left-0 w-24 h-full bg-blue-200/50 pointer-events-none opacity-50" style={{clipPath: 'polygon(0 0, 100% 0, 80% 100%, 0% 100%)'}}></div>

      {buildings.map((b) => <Building key={b.id} instance={b} canvasRef={canvasRef} />)}
      <ViewerMarker/>
      <LineOfSightOverlay />
    </div>
  );
}

export default CanvasEnhanced;