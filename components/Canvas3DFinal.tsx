/**
 * Final 3D Canvas Component with All Features
 * Integrates fixed building degradation, interactive people, and damage log
 */

import React, { Suspense, useState, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sky, PerspectiveCamera, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { useAppState } from '../hooks/useAppState';
import { Building3DComplete } from './Building3DComplete';
import { ProceduralSacredPaths } from './ProceduralSacredPaths';
import { TimeOfDaySlider } from './TimeOfDaySlider';
import { EnhancedEnvironment } from './EnhancedEnvironment';
import { PersonInfoPanel } from './PersonInfoPanel';
import { EXTENDED_ERAS } from '../constantsExtended';
import { EXPANDED_BUILDING_DEFINITIONS } from '../constantsExpanded';
import { PERIOD_COLOR_PALETTES, LIGHTING_PRESETS } from '../constantsEnhanced';

const CANVAS_SCALE = 0.1;
const CANVAS_WIDTH = 1200;
const CANVAS_HEIGHT = 800;

interface PersonData {
    name: string;
    age: number;
    profession: string;
    birthPlace: string;
    visitReason: string;
}

/**
 * POV Camera Component - follows selected person
 */
function POVCamera({ povPersonId, children }: { povPersonId: string | null; children?: React.ReactNode }) {
    const { camera, scene } = useThree();
    const personPositionRef = useRef<THREE.Vector3>(new THREE.Vector3());
    const targetPositionRef = useRef<THREE.Vector3>(new THREE.Vector3());
    
    useFrame(() => {
        if (!povPersonId) return;
        
        // Find the person in the scene
        const personObject = scene.getObjectByName(povPersonId);
        if (personObject) {
            personObject.getWorldPosition(personPositionRef.current);
            
            // Set camera position slightly behind and above the person
            const offset = new THREE.Vector3(0, 3, -5);
            offset.applyQuaternion(personObject.quaternion);
            
            targetPositionRef.current.copy(personPositionRef.current).add(offset);
            
            // Smooth camera movement
            camera.position.lerp(targetPositionRef.current, 0.1);
            
            // Look ahead of the person
            const lookAhead = new THREE.Vector3(0, 0, 5);
            lookAhead.applyQuaternion(personObject.quaternion);
            const lookTarget = personPositionRef.current.clone().add(lookAhead);
            
            camera.lookAt(lookTarget);
        }
    });
    
    return null;
}

/**
 * 3D Scene Component
 */
export function SceneWithPersonSelect({ onPersonSelect, selectedPersonId, isPaused, povMode, povPersonId, timeOfDay }: { 
    onPersonSelect: (personData: PersonData, personId: string) => void;
    selectedPersonId: string | null;
    isPaused: boolean;
    povMode: boolean;
    povPersonId: string | null;
    timeOfDay: number;
}) {
    const { state } = useAppState();
    const { buildings, currentEra, selectedBuildingId } = state;

    const currentEraIndex = EXTENDED_ERAS.indexOf(currentEra as any);
    const visibleBuildings = buildings.filter(b => {
        const bDef = EXPANDED_BUILDING_DEFINITIONS[b.type] || 
                     EXPANDED_BUILDING_DEFINITIONS[b.type.split('-')[0]];
        if (!bDef) return false;
        return EXTENDED_ERAS.indexOf(bDef.era as any) <= currentEraIndex;
    });

    console.log(`🏛️ Canvas3DFinal: Rendering ${visibleBuildings.length} buildings in ${currentEra}`);

    // Dynamic lighting based on time of day
    const isDaytime = timeOfDay >= 6 && timeOfDay <= 18;
    const isNight = timeOfDay < 6 || timeOfDay > 19;
    const isDawn = timeOfDay >= 5 && timeOfDay <= 7;
    const isDusk = timeOfDay >= 17 && timeOfDay <= 19;
    
    // More realistic atmospheric lighting
    const getAtmosphericLighting = () => {
        if (isNight) {
            return {
                ambientIntensity: 0.15,
                ambientColor: "#1a1a2e", // Cool dark blue
                sunIntensity: 0,
                sunColor: "#000000"
            };
        } else if (timeOfDay >= 5.5 && timeOfDay < 7) {
            // Dawn - warm, soft light
            const t = (timeOfDay - 5.5) / 1.5;
            return {
                ambientIntensity: 0.3 + t * 0.3,
                ambientColor: "#ffd4a3", // Warm peach
                sunIntensity: 0.4 + t * 0.8,
                sunColor: "#ffb366" // Soft orange
            };
        } else if (timeOfDay >= 17 && timeOfDay < 19) {
            // Dusk - golden hour
            const t = (timeOfDay - 17) / 2;
            return {
                ambientIntensity: 0.6 - t * 0.4,
                ambientColor: "#ffc999", // Golden
                sunIntensity: 1.2 - t * 1.2,
                sunColor: "#ff9966" // Warm orange
            };
        } else {
            // Daytime - warm golden sunlight (like image 2)
            return {
                ambientIntensity: 0.6,
                ambientColor: "#ffeaa7", // Warm golden
                sunIntensity: 1.2,
                sunColor: "#fff5b4" // Golden white
            };
        }
    };
    
    const lighting = getAtmosphericLighting();
    
    // Sun position changes with time
    const sunAngle = ((timeOfDay - 6) / 12) * Math.PI; // Sun rises at 6, sets at 18
    const sunX = Math.sin(sunAngle) * 150;
    const sunY = Math.cos(sunAngle) * 80 + 40;
    const sunZ = Math.cos(sunAngle) * 80;

    // Calculate sky color based on time of day
    const getSkyColor = () => {
        if (timeOfDay >= 6 && timeOfDay <= 18) {
            // Daytime - blue sky
            if (timeOfDay >= 7 && timeOfDay <= 17) {
                return "#87ceeb"; // Sky blue
            } else if (timeOfDay >= 5.5 && timeOfDay < 7) {
                // Dawn transition
                const t = (timeOfDay - 5.5) / 1.5;
                return new THREE.Color().lerpColors(
                    new THREE.Color("#2c3e50"), // Pre-dawn dark blue
                    new THREE.Color("#87ceeb"), // Day blue
                    t
                );
            } else {
                // Dusk transition  
                const t = (timeOfDay - 17) / 1;
                return new THREE.Color().lerpColors(
                    new THREE.Color("#87ceeb"), // Day blue
                    new THREE.Color("#2c3e50"), // Evening dark blue
                    t
                );
            }
        } else {
            // Night - dark sky
            return "#0a0a1a"; // Very dark blue, almost black
        }
    };

    return (
        <>
            {/* Dynamic Sky */}
            {isDaytime ? (
                <Sky
                    distance={450000}
                    sunPosition={[sunX, Math.max(sunY, 10), sunZ]}
                    inclination={0}
                    azimuth={0.25}
                />
            ) : (
                /* Night Sky with Stars */
                <group>
                    {/* Dark sky background sphere */}
                    <mesh>
                        <sphereGeometry args={[900, 32, 32]} />
                        <meshBasicMaterial 
                            color="#0a0a1a"
                            side={THREE.BackSide}
                            transparent={false}
                        />
                    </mesh>
                    {/* Stars layer */}
                    <Stars
                        radius={300}
                        depth={50}
                        count={5000}
                        factor={6}
                        saturation={0}
                        fade={true}
                        speed={0.1}
                    />
                </group>
            )}
            
            {/* Dynamic Lighting */}
            <ambientLight intensity={lighting.ambientIntensity} color={lighting.ambientColor} />
            {lighting.sunIntensity > 0 && (
                <directionalLight
                    position={[sunX, Math.max(sunY, 5), sunZ]}
                    intensity={lighting.sunIntensity}
                    castShadow
                    shadow-mapSize={[2048, 2048]}
                    shadow-camera-far={500}
                    shadow-camera-near={0.1}
                    shadow-camera-left={-100}
                    shadow-camera-right={100}
                    shadow-camera-top={100}
                    shadow-camera-bottom={-100}
                    color={lighting.sunColor}
                />
            )}
            
            {/* Moon light at night */}
            {isNight && (
                <directionalLight
                    position={[-50, 60, -80]}
                    intensity={0.3}
                    color="#87ceeb"
                    castShadow={false}
                />
            )}
            
            {/* Ground */}
            <mesh position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                <planeGeometry args={[2000, 2000]} />
                <meshStandardMaterial color="#f0e6c4" roughness={0.9} />
            </mesh>

            {/* The Nile River */}
            <mesh position={[-120, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                <planeGeometry args={[25, 1200]} />
                <meshStandardMaterial 
                    color="#1e90ff" 
                    metalness={0.2} 
                    roughness={0.1}
                    transparent
                    opacity={0.9}
                />
            </mesh>
            

            {/* Enhanced Environment */}
            <EnhancedEnvironment timeOfDay={timeOfDay} />

            {/* Buildings */}
            {visibleBuildings.map(instance => {
                const definition = EXPANDED_BUILDING_DEFINITIONS[instance.type] || 
                                 EXPANDED_BUILDING_DEFINITIONS[instance.type.split('-')[0]];
                console.log(`🎯 3D: Rendering "${instance.type}" (${definition?.name}) at (${instance.position.x}, ${instance.position.y})`);
                
                return (
                    <Building3DComplete
                        key={instance.id}
                        instance={instance}
                        isSelected={instance.id === selectedBuildingId}
                        scale={CANVAS_SCALE}
                        offset={{ x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT / 2 }}
                        onPersonSelect={onPersonSelect}
                        selectedPersonId={selectedPersonId}
                        isPaused={isPaused}
                        povMode={povMode}
                        povPersonId={povPersonId}
                    />
                );
            })}

            {/* Sacred Processional Paths */}
            <ProceduralSacredPaths />
            
            {/* POV Camera */}
            {povMode && <POVCamera povPersonId={povPersonId} />}
            
            {/* Enhanced camera controls - disabled during POV mode */}
            {!povMode && (
                <OrbitControls 
                    makeDefault 
                    minDistance={20} 
                    maxDistance={300}
                    enablePan={true}
                    enableZoom={true}
                    enableRotate={true}
                    minPolarAngle={Math.PI / 6}
                    maxPolarAngle={Math.PI / 2.2}
                    dampingFactor={0.05}
                    rotateSpeed={0.5}
                    panSpeed={0.8}
                />
            )}

        </>
    );
}

/**
 * Final Canvas3D Component
 */
function Canvas3DFinal() {
    console.log('Canvas3DFinal: Initializing complete 3D view with all features');
    const [timeOfDay, setTimeOfDay] = useState(12);
    const [selectedPerson, setSelectedPerson] = useState<{data: PersonData, id: string} | null>(null);
    const [isPaused, setIsPaused] = useState(false);
    const [povMode, setPovMode] = useState(false);
    const [povPersonId, setPovPersonId] = useState<string | null>(null);

    const handlePersonSelect = (personData: PersonData, personId: string) => {
        setSelectedPerson({ data: personData, id: personId });
    };

    const handlePersonClose = () => {
        setSelectedPerson(null);
    };

    const handlePOVMode = () => {
        if (selectedPerson) {
            console.log('POV Mode activated for:', selectedPerson.data.name);
            setPovMode(true);
            setPovPersonId(selectedPerson.id);
            setIsPaused(true); // Pause to make POV mode easier to control
        }
    };
    
    return (
        <div className="flex-grow relative overflow-hidden bg-gradient-to-b from-sky-200 to-amber-100 cursor-grab active:cursor-grabbing">
            <TimeOfDaySlider onTimeChange={setTimeOfDay} />
            
            {/* Control Panel */}
            <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
                {/* Pause Button */}
                <button
                    onClick={() => setIsPaused(!isPaused)}
                    className={`px-4 py-2 rounded-lg border-2 font-semibold transition-all duration-200 shadow-lg backdrop-blur-sm ${
                        isPaused 
                            ? 'bg-green-500/90 text-white border-green-600 hover:bg-green-600/90 hover:scale-105' 
                            : 'bg-yellow-500/90 text-white border-yellow-600 hover:bg-yellow-600/90 hover:scale-105'
                    }`}
                >
                    {isPaused ? '▶️ Resume' : '⏸️ Pause'}
                </button>

                {/* Exit POV Mode Button */}
                {povMode && (
                    <button
                        onClick={() => {
                            setPovMode(false);
                            setPovPersonId(null);
                            setSelectedPerson(null);
                        }}
                        className="px-4 py-2 rounded-lg border-2 font-semibold transition-all duration-200 shadow-lg backdrop-blur-sm bg-red-500/90 text-white border-red-600 hover:bg-red-600/90 hover:scale-105"
                    >
                        🚪 Exit POV
                    </button>
                )}

                {/* Night Mode Info */}
                {timeOfDay < 6 || timeOfDay > 19 ? (
                    <div className="px-3 py-1 rounded-md bg-blue-900/70 text-blue-100 text-sm backdrop-blur-sm border border-blue-700">
                        🌙 Night Sky Active
                    </div>
                ) : null}
            </div>
            <Canvas 
                shadows 
                camera={{ 
                    position: [50, 80, 100], 
                    fov: 60,
                    near: 0.1,
                    far: 1000
                }}
                gl={{
                    antialias: true,
                    toneMapping: THREE.ACESFilmicToneMapping,
                    toneMappingExposure: 1.0,
                    shadowMap: {
                        enabled: true,
                        type: THREE.PCFSoftShadowMap
                    }
                }}
                onCreated={({ gl }) => {
                    gl.shadowMap.enabled = true;
                    gl.shadowMap.type = THREE.PCFSoftShadowMap;
                    gl.toneMapping = THREE.ACESFilmicToneMapping;
                    gl.toneMappingExposure = 1.0;
                }}
            >
                <Suspense fallback={null}>
                    <SceneWithPersonSelect 
                        onPersonSelect={handlePersonSelect}
                        selectedPersonId={selectedPerson?.id || null}
                        isPaused={isPaused}
                        povMode={povMode}
                        povPersonId={povPersonId}
                        timeOfDay={timeOfDay}
                    />
                </Suspense>
            </Canvas>
            
            {/* Person Info Panel - rendered outside Canvas */}
            {selectedPerson && (
                <PersonInfoPanel
                    person={selectedPerson.data}
                    onClose={handlePersonClose}
                    onPOVMode={handlePOVMode}
                />
            )}
        </div>
    );
}

export default Canvas3DFinal;