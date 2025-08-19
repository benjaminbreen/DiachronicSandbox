import React, { useRef, useState, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BuildingInstance } from '../types';
import { EXPANDED_BUILDING_DEFINITIONS } from '../constantsExpanded';
import { EXTENDED_ERA_COLORS_3D, EXTENDED_ERAS, ExtendedEra } from '../constantsExtended';
import { useAppState } from '../hooks/useAppState';
import { extendedDamageSystem } from '../damageSystemExtended';

interface Building3DCompleteProps {
    instance: BuildingInstance;
    isSelected: boolean;
    scale: number;
    offset: { x: number; y: number };
    onPersonSelect?: (personData: PersonData, personId: string) => void;
    selectedPersonId?: string | null;
    isPaused?: boolean;
    povMode?: boolean;
    povPersonId?: string | null;
}

interface PersonData {
    name: string;
    age: number;
    profession: string;
    birthPlace: string;
    visitReason: string;
    position: [number, number, number];
    color: string;
    path: [number, number, number][];
}

// Seeded random function for consistent building generation
function seededRandom(seed: number) {
    let value = seed;
    return () => {
        value = (value * 9301 + 49297) % 233280;
        return value / 233280;
    };
}

function hashCode(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash);
}

// Enhanced Stepped Pyramid with Era-Based Degradation
const SteppedPyramid: React.FC<{ 
    color: string; 
    scale: number; 
    damageLevel: number;
    buildingId: string;
    currentEra: ExtendedEra;
}> = ({ color, scale, damageLevel, buildingId, currentEra }) => {
    const steps = 6;
    const random = useMemo(() => seededRandom(hashCode(buildingId + 'pyramid')), [buildingId]);
    
    // Only use blocks for medieval+ periods (Islamic onwards)
    const eraIndex = EXTENDED_ERAS.indexOf(currentEra);
    const useBlockDegradation = eraIndex >= 4; // Islamic Period and later
    
    if (useBlockDegradation && damageLevel > 0.3) {
        // Block-based degradation for later periods - smaller ruins
        return (
            <group>
                {Array.from({ length: steps }).map((_, stepLevel) => {
                    const stepScale = (steps - stepLevel) / steps;
                    const yPos = stepLevel * scale * 0.15; // Lower height
                    
                    // Fewer blocks for smaller ruins
                    const blocksPerSide = Math.ceil(stepScale * 6); // Reduced from 8
                    const blocks: JSX.Element[] = [];
                    
                    for (let x = 0; x < blocksPerSide; x++) {
                        for (let z = 0; z < blocksPerSide; z++) {
                            const blockRandom = seededRandom(hashCode(buildingId + stepLevel + x + z))();
                            const shouldShow = blockRandom > damageLevel * 0.8;
                            
                            if (shouldShow) {
                                const xPos = (x - blocksPerSide/2) * scale * 0.15; // Smaller spacing
                                const zPos = (z - blocksPerSide/2) * scale * 0.15; // Smaller spacing
                                
                                blocks.push(
                                    <mesh key={`${stepLevel}-${x}-${z}`} position={[xPos, yPos, zPos]} castShadow receiveShadow>
                                        <boxGeometry args={[scale * 0.12, scale * 0.15, scale * 0.12]} />
                                        <meshStandardMaterial 
                                            color={color} 
                                            roughness={0.9}
                                        />
                                    </mesh>
                                );
                            }
                        }
                    }
                    
                    return <group key={stepLevel}>{blocks}</group>;
                })}
            </group>
        );
    } else {
        // Traditional pyramid degradation for early periods
        return (
            <group>
                {Array.from({ length: steps }).map((_, i) => {
                    const stepScale = (steps - i) / steps;
                    const yPos = i * scale * 0.2;
                    
                    // Progressive damage - higher steps disappear first
                    const stepDamageThreshold = 0.15 * (steps - i);
                    const stepDamage = random();
                    const shouldShowStep = damageLevel < stepDamageThreshold || stepDamage > damageLevel;
                    
                    if (!shouldShowStep) return null;
                    
                    // Size variation based on damage
                    const sizeVariation = damageLevel > 0.2 ? 0.7 + random() * 0.3 : 1;
                    
                    return (
                        <mesh key={i} position={[0, yPos, 0]} castShadow receiveShadow>
                            <boxGeometry args={[
                                scale * 1.5 * stepScale * sizeVariation,
                                scale * 0.25, 
                                scale * 1.5 * stepScale * sizeVariation
                            ]} />
                            <meshStandardMaterial 
                                color={color} 
                                roughness={0.85 + damageLevel * 0.15}
                                transparent={damageLevel > 0.5}
                                opacity={Math.max(0.6, 1 - damageLevel * 0.4)}
                            />
                        </mesh>
                    );
                })}
            </group>
        );
    }
};

// Huts Village Component for PyramidTown and WorkersVillage
const HutsVillage: React.FC<{
    color: string;
    scale: number;
    width: number;
    height: number;
    buildingId: string;
}> = ({ color, scale, width, height, buildingId }) => {
    const random = useMemo(() => seededRandom(hashCode(buildingId + 'huts')), [buildingId]);
    
    const huts = useMemo(() => {
        const hutArray: { pos: [number, number, number]; size: number; roofColor: string }[] = [];
        const hutsPerRow = Math.floor(width / (scale * 8));
        const rows = Math.floor(height / (scale * 8));
        
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < hutsPerRow; col++) {
                if (random() > 0.3) { // Some empty spaces
                    const xPos = (col - hutsPerRow/2) * scale * 8 + (random() - 0.5) * scale * 2;
                    const zPos = (row - rows/2) * scale * 8 + (random() - 0.5) * scale * 2;
                    const hutSize = scale * (2 + random() * 1.5);
                    const roofColors = ['#8B4513', '#654321', '#7B3F00', '#A0522D'];
                    
                    hutArray.push({
                        pos: [xPos, hutSize * 0.5, zPos],
                        size: hutSize,
                        roofColor: roofColors[Math.floor(random() * roofColors.length)]
                    });
                }
            }
        }
        return hutArray;
    }, [scale, width, height, buildingId, random]);
    
    return (
        <group>
            {huts.map((hut, i) => (
                <group key={i} position={hut.pos}>
                    {/* Hut walls */}
                    <mesh castShadow receiveShadow>
                        <boxGeometry args={[hut.size, hut.size, hut.size]} />
                        <meshStandardMaterial color={color} roughness={0.9} />
                    </mesh>
                    {/* Hut roof */}
                    <mesh position={[0, hut.size * 0.7, 0]} castShadow>
                        <coneGeometry args={[hut.size * 0.8, hut.size * 0.6, 4]} />
                        <meshStandardMaterial color={hut.roofColor} roughness={0.8} />
                    </mesh>
                </group>
            ))}
        </group>
    );
};

// Sphinx Component
const Sphinx: React.FC<{
    color: string;
    scale: number;
}> = ({ color, scale }) => {
    return (
        <group>
            {/* Sphinx body */}
            <mesh position={[0, scale * 0.8, 0]} castShadow receiveShadow>
                <boxGeometry args={[scale * 3, scale * 1.5, scale * 8]} />
                <meshStandardMaterial color={color} roughness={0.8} />
            </mesh>
            {/* Sphinx head */}
            <mesh position={[0, scale * 2, scale * 4]} castShadow receiveShadow>
                <boxGeometry args={[scale * 2, scale * 2.5, scale * 2]} />
                <meshStandardMaterial color={color} roughness={0.8} />
            </mesh>
            {/* Paws */}
            <mesh position={[-scale * 1, scale * 0.3, scale * 5]} castShadow receiveShadow>
                <boxGeometry args={[scale * 0.8, scale * 0.6, scale * 2]} />
                <meshStandardMaterial color={color} roughness={0.8} />
            </mesh>
            <mesh position={[scale * 1, scale * 0.3, scale * 5]} castShadow receiveShadow>
                <boxGeometry args={[scale * 0.8, scale * 0.6, scale * 2]} />
                <meshStandardMaterial color={color} roughness={0.8} />
            </mesh>
        </group>
    );
};

// Lighthouse Component (for Ptolemaic period)
const Lighthouse: React.FC<{
    color: string;
    scale: number;
}> = ({ color, scale }) => {
    const height = scale * 20;
    return (
        <group>
            {/* Base */}
            <mesh position={[0, scale * 2, 0]} castShadow receiveShadow>
                <boxGeometry args={[scale * 4, scale * 4, scale * 4]} />
                <meshStandardMaterial color={color} roughness={0.7} />
            </mesh>
            {/* Middle section */}
            <mesh position={[0, scale * 8, 0]} castShadow receiveShadow>
                <boxGeometry args={[scale * 3, scale * 8, scale * 3]} />
                <meshStandardMaterial color={color} roughness={0.7} />
            </mesh>
            {/* Top section */}
            <mesh position={[0, scale * 15, 0]} castShadow receiveShadow>
                <boxGeometry args={[scale * 2, scale * 6, scale * 2]} />
                <meshStandardMaterial color={color} roughness={0.7} />
            </mesh>
            {/* Light beacon */}
            <mesh position={[0, scale * 19, 0]} castShadow>
                <sphereGeometry args={[scale * 1.2, 8, 8]} />
                <meshStandardMaterial 
                    color="#ffff88" 
                    emissive="#ffaa00"
                    emissiveIntensity={0.6}
                />
            </mesh>
        </group>
    );
};

// Column Hall (for temples)
const ColumnHall: React.FC<{
    color: string;
    width: number;
    height: number;
    scale: number;
}> = ({ color, width, height, scale }) => {
    const columns = [];
    const colsX = Math.floor(width / (scale * 6));
    const colsZ = Math.floor(height / (scale * 6));
    
    for (let x = 0; x < colsX; x++) {
        for (let z = 0; z < colsZ; z++) {
            const xPos = (x - colsX/2) * scale * 6;
            const zPos = (z - colsZ/2) * scale * 6;
            
            columns.push(
                <group key={`${x}-${z}`} position={[xPos, 0, zPos]}>
                    {/* Column base */}
                    <mesh position={[0, scale * 0.5, 0]} castShadow receiveShadow>
                        <cylinderGeometry args={[scale * 1.2, scale * 1.2, scale]} />
                        <meshStandardMaterial color={color} roughness={0.8} />
                    </mesh>
                    {/* Column shaft */}
                    <mesh position={[0, scale * 4, 0]} castShadow receiveShadow>
                        <cylinderGeometry args={[scale * 0.8, scale * 1, scale * 6]} />
                        <meshStandardMaterial color={color} roughness={0.8} />
                    </mesh>
                    {/* Column capital */}
                    <mesh position={[0, scale * 7.5, 0]} castShadow receiveShadow>
                        <cylinderGeometry args={[scale * 1.4, scale * 0.8, scale]} />
                        <meshStandardMaterial color={color} roughness={0.8} />
                    </mesh>
                </group>
            );
        }
    }
    
    return (
        <group>
            {columns}
            {/* Roof */}
            <mesh position={[0, scale * 9, 0]} castShadow receiveShadow>
                <boxGeometry args={[width, scale * 0.5, height]} />
                <meshStandardMaterial color={color} roughness={0.9} />
            </mesh>
        </group>
    );
};

// Obelisk Component
const Obelisk: React.FC<{
    color: string;
    scale: number;
    isTwin?: boolean;
}> = ({ color, scale, isTwin = false }) => {
    const height = scale * 15;
    const base = scale * 1.5;
    
    if (isTwin) {
        return (
            <group>
                <group position={[-scale * 2, 0, 0]}>
                    <mesh castShadow receiveShadow>
                        <boxGeometry args={[base, height, base]} />
                        <meshStandardMaterial color={color} roughness={0.7} />
                    </mesh>
                    <mesh position={[0, height * 0.55, 0]} castShadow>
                        <coneGeometry args={[base * 0.7, height * 0.1, 4]} />
                        <meshStandardMaterial color={color} roughness={0.7} />
                    </mesh>
                </group>
                <group position={[scale * 2, 0, 0]}>
                    <mesh castShadow receiveShadow>
                        <boxGeometry args={[base, height, base]} />
                        <meshStandardMaterial color={color} roughness={0.7} />
                    </mesh>
                    <mesh position={[0, height * 0.55, 0]} castShadow>
                        <coneGeometry args={[base * 0.7, height * 0.1, 4]} />
                        <meshStandardMaterial color={color} roughness={0.7} />
                    </mesh>
                </group>
            </group>
        );
    }
    
    return (
        <group>
            <mesh castShadow receiveShadow>
                <boxGeometry args={[base, height, base]} />
                <meshStandardMaterial color={color} roughness={0.7} />
            </mesh>
            <mesh position={[0, height * 0.55, 0]} castShadow>
                <coneGeometry args={[base * 0.7, height * 0.1, 4]} />
                <meshStandardMaterial color={color} roughness={0.7} />
            </mesh>
        </group>
    );
};

// Enhanced Smooth Pyramid with Era-Based Degradation
const SmoothPyramid: React.FC<{ 
    color: string; 
    scale: number; 
    damageLevel: number;
    buildingId: string;
    currentEra: ExtendedEra;
}> = ({ color, scale, damageLevel, buildingId, currentEra }) => {
    // Only use blocks for medieval+ periods
    const eraIndex = EXTENDED_ERAS.indexOf(currentEra);
    const useBlockDegradation = eraIndex >= 4; // Islamic Period and later
    
    if (useBlockDegradation && damageLevel > 0.4) {
        // Block-based degradation for later periods - smaller than solid pyramid
        const random = useMemo(() => seededRandom(hashCode(buildingId + 'smooth')), [buildingId]);
        
        const blocks = useMemo(() => {
            const blockArray: { pos: [number, number, number]; size: number; show: boolean }[] = [];
            const resolution = 8; // Reduced resolution for smaller ruins
            
            for (let x = 0; x < resolution; x++) {
                for (let y = 0; y < resolution; y++) {
                    for (let z = 0; z < resolution; z++) {
                        const worldX = (x - resolution/2) * scale * 0.1; // Smaller spacing
                        const worldY = y * scale * 0.08; // Lower height
                        const worldZ = (z - resolution/2) * scale * 0.1; // Smaller spacing
                        
                        // Pyramid shape - smaller than original
                        const heightRatio = 1 - (y / resolution);
                        const maxRadius = heightRatio * scale * 0.5; // Much smaller radius
                        const distance = Math.sqrt(worldX * worldX + worldZ * worldZ);
                        
                        if (distance <= maxRadius) {
                            const blockDamage = random();
                            const shouldShow = blockDamage > damageLevel * 0.6;
                            
                            blockArray.push({
                                pos: [worldX, worldY, worldZ],
                                size: scale * 0.08, // Smaller blocks
                                show: shouldShow
                            });
                        }
                    }
                }
            }
            return blockArray;
        }, [scale, damageLevel, buildingId, random]);
        
        return (
            <group>
                {blocks.map((block, i) => (
                    block.show ? (
                        <mesh key={i} position={block.pos} castShadow receiveShadow>
                            <boxGeometry args={[block.size, block.size, block.size]} />
                            <meshStandardMaterial color={color} roughness={0.9} />
                        </mesh>
                    ) : null
                ))}
            </group>
        );
    } else {
        // Traditional cone pyramid for early periods
        const opacity = Math.max(0.7, 1 - damageLevel * 0.3);
        const pyramidScale = Math.max(0.5, 1 - damageLevel * 0.4);
        
        return (
            <mesh castShadow receiveShadow scale={[pyramidScale, pyramidScale, pyramidScale]}>
                <coneGeometry args={[scale * 0.9, scale * 1.1, 4]} />
                <meshStandardMaterial 
                    color={color} 
                    roughness={0.8 + damageLevel * 0.2}
                    transparent={damageLevel > 0.3}
                    opacity={opacity}
                />
            </mesh>
        );
    }
};

// Interactive Person Component with Walking Animation
const InteractivePerson: React.FC<{
    personData: PersonData;
    onSelect: () => void;
    isSelected: boolean;
    buildingCenter: [number, number, number];
    isPaused: boolean;
    personId: string;
}> = ({ personData, onSelect, isSelected, buildingCenter, isPaused, personId }) => {
    const meshRef = useRef<THREE.Group>(null!);
    const progressRef = useRef(Math.random() * personData.path.length);
    
    useFrame((state, delta) => {
        if (!meshRef.current || personData.path.length < 2 || isPaused) return;
        
        // Walking animation along path
        const speed = 0.5 + Math.random() * 0.3;
        progressRef.current += delta * speed;
        if (progressRef.current >= personData.path.length - 1) {
            progressRef.current = 0;
        }
        
        const currentIndex = Math.floor(progressRef.current);
        const nextIndex = Math.min(currentIndex + 1, personData.path.length - 1);
        const t = progressRef.current - currentIndex;
        
        const current = personData.path[currentIndex];
        const next = personData.path[nextIndex];
        
        // Interpolate position
        meshRef.current.position.x = current[0] + (next[0] - current[0]) * t;
        meshRef.current.position.y = current[1] + Math.sin(state.clock.elapsedTime * 6) * 0.02;
        meshRef.current.position.z = current[2] + (next[2] - current[2]) * t;
        
        // Face direction of movement
        if (next[0] !== current[0] || next[2] !== current[2]) {
            const direction = Math.atan2(next[2] - current[2], next[0] - current[0]);
            meshRef.current.rotation.y = -direction + Math.PI / 2;
        }
        
        // Selection animation
        if (isSelected) {
            meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 4) * 0.1);
        } else {
            meshRef.current.scale.setScalar(1);
        }
    });
    
    const handleClick = (e: any) => {
        e.stopPropagation();
        onSelect();
    };
    
    const [isHovered, setIsHovered] = useState(false);
    
    return (
        <group 
            ref={meshRef} 
            name={personId}
            onClick={handleClick}
            onPointerOver={(e) => {
                e.stopPropagation();
                setIsHovered(true);
                document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
                setIsHovered(false);
                document.body.style.cursor = 'auto';
            }}
            scale={0.4}
        >
            {/* Body */}
            <mesh position={[0, 0.5, 0]} castShadow>
                <capsuleGeometry args={[0.15, 0.5, 4, 8]} />
                <meshStandardMaterial 
                    color={personData.color}
                    emissive={isSelected ? '#ffaa00' : (isHovered ? '#333333' : '#000000')}
                    emissiveIntensity={isSelected ? 0.6 : (isHovered ? 0.3 : 0)}
                />
            </mesh>
            
            {/* Head */}
            <mesh position={[0, 1.1, 0]} castShadow>
                <sphereGeometry args={[0.2, 8, 8]} />
                <meshStandardMaterial 
                    color={personData.color}
                    emissive={isSelected ? '#ffaa00' : (isHovered ? '#333333' : '#000000')}
                    emissiveIntensity={isSelected ? 0.6 : (isHovered ? 0.3 : 0)}
                />
            </mesh>
            
            {/* Selection ring */}
            {isSelected && (
                <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                    <ringGeometry args={[0.8, 1.0, 16]} />
                    <meshBasicMaterial 
                        color="#ffaa00" 
                        transparent 
                        opacity={0.8}
                        side={THREE.DoubleSide}
                    />
                </mesh>
            )}
            
            {/* Hover tooltip placeholder */}
            {isHovered && !isSelected && (
                <mesh position={[0, 2, 0]}>
                    <planeGeometry args={[2, 0.5]} />
                    <meshBasicMaterial 
                        color="#000000" 
                        transparent 
                        opacity={0.8}
                        side={THREE.DoubleSide}
                    />
                </mesh>
            )}
        </group>
    );
};

export const Building3DComplete: React.FC<Building3DCompleteProps> = ({ 
    instance, 
    isSelected, 
    scale, 
    offset, 
    onPersonSelect,
    selectedPersonId,
    isPaused = false,
    povMode = false,
    povPersonId = null
}) => {
    const { state } = useAppState();
    const [isHovered, setIsHovered] = useState(false);
    const meshRef = useRef<THREE.Group>(null!);

    const definition = EXPANDED_BUILDING_DEFINITIONS[instance.type] || 
                      EXPANDED_BUILDING_DEFINITIONS[instance.type.split('-')[0]];

    if (!definition) {
        console.error(`❌ Building3DComplete: No definition found for type "${instance.type}"`);
        return null;
    }

    // Calculate damage level using extended system
    const currentDamage = useMemo(() => {
        return extendedDamageSystem.calculateCumulativeDamage(instance.id, state.currentEra as any);
    }, [instance.id, state.currentEra]);

    const color = EXTENDED_ERA_COLORS_3D[definition.era] || '#B45309';

    // Building scale - pyramids need to be much bigger
    const buildingScale = instance.type.includes('Pyramid') ? 1.8 : 0.6;
    const w = definition.dimensions.width * scale * buildingScale;
    const h = definition.dimensions.height * scale * buildingScale;

    const position: [number, number, number] = [
        (instance.position.x - offset.x) * scale + (w / 2),
        0,
        (instance.position.y - offset.y) * scale + (h / 2)
    ];

    const rotationY = -instance.rotation * (Math.PI / 180);

    // Generate people with logical walking paths around buildings
    const people = useMemo(() => {
        const random = seededRandom(hashCode(instance.id + 'people'));
        const peopleData: PersonData[] = [];

        // Building collision area - larger than the visual building to create buffer
        const buildingWidth = w;
        const buildingHeight = h;
        // Larger buffer for pyramids, smaller for other buildings
        const isPyramid = instance.type.includes('Pyramid');
        const bufferMultiplier = isPyramid ? 1.2 : 0.8; // 120% buffer for pyramids, 80% for others
        const collisionBuffer = Math.max(buildingWidth, buildingHeight) * bufferMultiplier;
        
        // Check if a point is inside the building collision area
        const isInsideBuilding = (x: number, z: number) => {
            const distanceFromCenter = Math.sqrt(
                Math.pow(x - position[0], 2) + Math.pow(z - position[2], 2)
            );
            return distanceFromCenter < collisionBuffer;
        };

        // Era-specific names and professions
        const currentEraIndex = EXTENDED_ERAS.indexOf(state.currentEra as ExtendedEra);
        
        const namesByEra = [
            ['Kheti', 'Hetepheres', 'Khufu', 'Hemiunu', 'Ankh-es-en-sepa', 'Nebet'],  // Old Kingdom
            ['Amenhotep', 'Nefertiti', 'Ramses', 'Seti', 'Hatshepsut', 'Thutmose'], // New Kingdom
            ['Cleopatra', 'Ptolemy', 'Arsinoe', 'Berenice', 'Apollodorus', 'Demetrius'], // Ptolemaic
            ['Marcus', 'Julia', 'Gaius', 'Livia', 'Antonius', 'Octavia'], // Roman
            ['Ahmed', 'Fatima', 'Hassan', 'Aisha', 'Omar', 'Khadija'], // Islamic
            ['Mehmet', 'Ayşe', 'Ibrahim', 'Hafsa', 'Süleyman', 'Safiye'], // Ottoman
            ['Mohammed', 'Sahra', 'Ahmed', 'Nadia', 'Karim', 'Amira'] // Modern
        ];
        
        const professionsByEra = [
            ['High Priest', 'Master Builder', 'Royal Scribe', 'Stone Mason', 'Pyramid Guardian', 'Mortuary Priest'], // Old Kingdom
            ['Temple Priest', 'Military Scribe', 'Royal Guard', 'Tomb Painter', 'Royal Architect', 'Court Official'], // New Kingdom
            ['Ptolemaic Scholar', 'Library Scribe', 'Greek Merchant', 'Royal Astronomer', 'Court Physician', 'Temple Singer'], // Ptolemaic
            ['Roman Governor', 'Centurion', 'Tax Collector', 'Roman Engineer', 'Provincial Scribe', 'Military Tribune'], // Roman
            ['Islamic Scholar', 'Imam', 'Merchant', 'Calligrapher', 'Astronomer', 'Court Physician'], // Islamic
            ['Ottoman Administrator', 'Janissary', 'Tax Farmer', 'Palace Scribe', 'Market Inspector', 'Religious Judge'], // Ottoman
            ['Archaeologist', 'Tourist Guide', 'Conservator', 'Site Manager', 'Documentary Filmmaker', 'Heritage Specialist'] // Modern
        ];
        
        const placesByEra = [
            ['Memphis', 'Heliopolis', 'Dahshur', 'Saqqara', 'Meidum', 'Abu Rawash'], // Old Kingdom
            ['Thebes', 'Karnak', 'Luxor', 'Deir el-Medina', 'Valley of Kings', 'Abydos'], // New Kingdom
            ['Alexandria', 'Edfu', 'Dendera', 'Kom Ombo', 'Philae', 'Syene'], // Ptolemaic
            ['Alexandria', 'Antinoöpolis', 'Oxyrhynchus', 'Hermopolis', 'Aswan', 'Berenice'], // Roman
            ['Fustat', 'Old Cairo', 'Aswan', 'Qus', 'Esna', 'Edfu'], // Islamic
            ['Cairo', 'Istanbul', 'Damascus', 'Rosetta', 'Suez', 'Aswan'], // Ottoman
            ['Cairo', 'Giza', 'London', 'New York', 'Paris', 'Tokyo'] // Modern
        ];
        
        const reasonsByEra = [
            ['Overseeing pyramid construction', 'Performing burial rites', 'Delivering royal decree', 'Inspecting stonework', 'Conducting religious ceremony', 'Managing workforce'],
            ['Temple maintenance', 'Royal procession', 'Military inspection', 'Tomb decoration', 'Festival preparation', 'Court business'],
            ['Scholarly research', 'Library consultation', 'Trade negotiation', 'Astronomical observation', 'Medical consultation', 'Cultural exchange'],
            ['Administrative duties', 'Tax collection', 'Military patrol', 'Engineering survey', 'Legal proceedings', 'Trade inspection'],
            ['Religious pilgrimage', 'Scholarly debate', 'Trade business', 'Manuscript copying', 'Astronomical study', 'Medical practice'],
            ['Administrative inspection', 'Military duty', 'Tax assessment', 'Record keeping', 'Market supervision', 'Legal arbitration'],
            ['Archaeological excavation', 'Tourism', 'Conservation work', 'Site documentation', 'Film production', 'Heritage assessment']
        ];
        
        const names = namesByEra[Math.min(currentEraIndex, namesByEra.length - 1)];
        const professions = professionsByEra[Math.min(currentEraIndex, professionsByEra.length - 1)];
        const places = placesByEra[Math.min(currentEraIndex, placesByEra.length - 1)];
        const reasons = reasonsByEra[Math.min(currentEraIndex, reasonsByEra.length - 1)];

        // Era-specific population density
        const populationByEra = [3, 4, 3, 2, 3, 2, 1]; // Old Kingdom had lots of workers, Modern has fewer
        const basePeople = populationByEra[Math.min(currentEraIndex, populationByEra.length - 1)];
        const numPeople = basePeople + Math.floor(random() * 2); // Add some variation

        for (let i = 0; i < numPeople; i++) {
            // More varied path types and sizes - but ensure they avoid building
            const baseRadius = Math.max(w, h) * 0.7; // Start with building buffer
            const pathRadius = baseRadius + (1.0 + random() * 1.5); // Add extra distance from building
            const pathPoints: [number, number, number][] = [];
            const pathTypes = ['circle', 'rectangle', 'figure8', 'line'];
            const pathType = pathTypes[Math.floor(random() * pathTypes.length)];
            
            // Helper function to generate valid points that avoid building
            const generateValidPoint = (x: number, z: number): [number, number, number] => {
                if (isInsideBuilding(x, z)) {
                    // If point is inside building, push it outward
                    const angle = Math.atan2(z - position[2], x - position[0]);
                    const safeDistance = collisionBuffer + random() * baseRadius;
                    return [
                        position[0] + Math.cos(angle) * safeDistance,
                        0.2,
                        position[2] + Math.sin(angle) * safeDistance
                    ];
                }
                return [x, 0.2, z];
            };
            
            if (pathType === 'circle') {
                // Circular path around building
                for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 8) {
                    const x = position[0] + Math.cos(angle) * pathRadius;
                    const z = position[2] + Math.sin(angle) * pathRadius;
                    pathPoints.push(generateValidPoint(x, z));
                }
            } else if (pathType === 'rectangle') {
                // Rectangular path around building
                const corners = [
                    [position[0] - pathRadius, position[2] - pathRadius],
                    [position[0] + pathRadius, position[2] - pathRadius],
                    [position[0] + pathRadius, position[2] + pathRadius],
                    [position[0] - pathRadius, position[2] + pathRadius],
                ];
                
                corners.forEach(([x, z], cornerIndex) => {
                    const nextCorner = corners[(cornerIndex + 1) % corners.length];
                    for (let step = 0; step < 4; step++) {
                        const t = step / 4;
                        const interpX = x + (nextCorner[0] - x) * t;
                        const interpZ = z + (nextCorner[1] - z) * t;
                        pathPoints.push(generateValidPoint(interpX, interpZ));
                    }
                });
            } else if (pathType === 'figure8') {
                // Figure-8 path around building
                for (let t = 0; t < Math.PI * 2; t += Math.PI / 12) {
                    const scale = pathRadius * 0.8;
                    const x = position[0] + Math.sin(t) * scale;
                    const z = position[2] + Math.sin(t * 2) * scale * 0.5;
                    pathPoints.push(generateValidPoint(x, z));
                }
            } else {
                // Line path (back and forth) avoiding building
                const steps = 8;
                for (let step = 0; step < steps; step++) {
                    const t = step / (steps - 1);
                    const direction = Math.floor(step / 4) % 2 === 0 ? 1 : -1;
                    const x = position[0] + (t * 2 - 1) * pathRadius * direction;
                    const z = position[2] + Math.sin(t * Math.PI) * pathRadius * 0.3;
                    pathPoints.push(generateValidPoint(x, z));
                }
            }

            peopleData.push({
                name: names[Math.floor(random() * names.length)],
                age: 20 + Math.floor(random() * 50),
                profession: professions[Math.floor(random() * professions.length)],
                birthPlace: places[Math.floor(random() * places.length)],
                visitReason: reasons[Math.floor(random() * reasons.length)],
                position: pathPoints[0] || [position[0], 0.2, position[2]],
                color: ['#8B7355', '#A0826D', '#7A6A50', '#FFFFFF', '#E6D4A3'][Math.floor(random() * 5)],
                path: pathPoints
            });
        }

        return peopleData;
    }, [instance.id, w, h, position]);

    const handleClick = (e: any) => {
        e.stopPropagation();
        // Don't select building if a person is already selected
        if (!selectedPersonId) {
            // dispatch({ type: 'SELECT_BUILDING', payload: instance.id });
        }
    };

    const handlePointerOver = (e: any) => {
        e.stopPropagation();
        setIsHovered(true);
        document.body.style.cursor = 'pointer';
    };

    const handlePointerOut = () => {
        setIsHovered(false);
        document.body.style.cursor = 'auto';
    };

    const handlePersonSelect = (personIndex: number) => {
        const personId = `${instance.id}-person-${personIndex}`;
        if (onPersonSelect) {
            onPersonSelect(people[personIndex], personId);
        }
    };

    const renderBuilding = () => {
        const commonProps = { castShadow: true, receiveShadow: true };
        const damageScale = Math.max(0.4, 1 - currentDamage * 0.6);

        switch (instance.type) {
            case 'Pyramid':
                return (
                    <SmoothPyramid 
                        color={color} 
                        scale={w * 2.5} 
                        damageLevel={currentDamage}
                        buildingId={instance.id}
                        currentEra={state.currentEra as ExtendedEra}
                    />
                );
                
            case 'StepPyramid':
                return (
                    <SteppedPyramid 
                        color={color} 
                        scale={w * 2.0} 
                        damageLevel={currentDamage}
                        buildingId={instance.id}
                        currentEra={state.currentEra as ExtendedEra}
                    />
                );
                
            case 'SmallPyramid':
                return (
                    <SmoothPyramid 
                        color={color} 
                        scale={w * 1.5} 
                        damageLevel={currentDamage}
                        buildingId={instance.id}
                        currentEra={state.currentEra as ExtendedEra}
                    />
                );
                
            case 'Mastaba':
                // Check if this is a village that should be rendered as huts
                if (instance.type === 'PyramidTown' || instance.type === 'WorkersVillage') {
                    return (
                        <HutsVillage 
                            color={color}
                            scale={scale}
                            width={w}
                            height={h}
                            buildingId={instance.id}
                        />
                    );
                }
                
                return (
                    <mesh {...commonProps} scale={[damageScale, damageScale, damageScale]}>
                        <boxGeometry args={[w, h * 0.3, h]} />
                        <meshStandardMaterial 
                            color={color} 
                            emissive={isSelected ? '#00ffff' : '#000000'} 
                            emissiveIntensity={0.3}
                            roughness={0.8 + currentDamage * 0.2}
                            transparent={currentDamage > 0.6}
                            opacity={Math.max(0.5, 1 - currentDamage * 0.5)}
                        />
                    </mesh>
                );
                
            case 'ValleyTemple':
                return (
                    <mesh {...commonProps} scale={[damageScale, damageScale, damageScale]}>
                        <boxGeometry args={[w, h * 0.6, h]} />
                        <meshStandardMaterial 
                            color={color} 
                            emissive={isSelected ? '#00ffff' : '#000000'} 
                            emissiveIntensity={0.3}
                        />
                    </mesh>
                );
                
            case 'Causeway':
                return (
                    <mesh {...commonProps} scale={[damageScale, damageScale, damageScale]}>
                        <boxGeometry args={[w, h * 0.2, h]} />
                        <meshStandardMaterial 
                            color={color} 
                            emissive={isSelected ? '#00ffff' : '#000000'} 
                            emissiveIntensity={0.3}
                        />
                    </mesh>
                );
                
            case 'Chapel':
                // Special rendering for obelisks
                if (instance.type === 'Obelisk') {
                    return (
                        <Obelisk 
                            color={color}
                            scale={scale}
                        />
                    );
                }
                
                if (instance.type === 'TwinObelisks') {
                    return (
                        <Obelisk 
                            color={color}
                            scale={scale}
                            isTwin={true}
                        />
                    );
                }
                
                if (instance.type === 'Lighthouse') {
                    return (
                        <Lighthouse 
                            color={color}
                            scale={scale}
                        />
                    );
                }
                
                if (instance.type === 'Colossus') {
                    return (
                        <Sphinx 
                            color={color}
                            scale={scale * 1.5}
                        />
                    );
                }
                
                return (
                    <mesh {...commonProps} scale={[damageScale, damageScale, damageScale]}>
                        <boxGeometry args={[w, w, w]} />
                        <meshStandardMaterial 
                            color={color} 
                            emissive={isSelected ? '#00ffff' : '#000000'} 
                            emissiveIntensity={0.3}
                        />
                    </mesh>
                );
                
            case 'PylonTemple':
                // Special rendering for hypostyle halls
                if (instance.type === 'HypostyleHall') {
                    return (
                        <ColumnHall 
                            color={color}
                            width={w}
                            height={h}
                            scale={scale}
                        />
                    );
                }
                
                return (
                    <group scale={[damageScale, damageScale, damageScale]}>
                        <mesh {...commonProps} position={[-w * 0.3, 0, 0]}>
                            <boxGeometry args={[w * 0.6, h * 0.8, h]} />
                            <meshStandardMaterial 
                                color={color} 
                                emissive={isSelected ? '#00ffff' : '#000000'} 
                                emissiveIntensity={0.3}
                            />
                        </mesh>
                        <mesh {...commonProps} position={[w * 0.3, 0, 0]}>
                            <boxGeometry args={[w * 0.6, h * 0.8, h]} />
                            <meshStandardMaterial 
                                color={color} 
                                emissive={isSelected ? '#00ffff' : '#000000'} 
                                emissiveIntensity={0.3}
                            />
                        </mesh>
                    </group>
                );
                
            default:
                return null;
        }
    };

    return (
        <>
            <group
                ref={meshRef}
                position={position}
                rotation={[0, rotationY, 0]}
                onClick={handleClick}
                onPointerOver={handlePointerOver}
                onPointerOut={handlePointerOut}
            >
                {renderBuilding()}
            </group>
            
            {/* Interactive People */}
            {people.map((person, index) => {
                const personId = `${instance.id}-person-${index}`;
                return (
                    <InteractivePerson
                        key={personId}
                        personData={person}
                        onSelect={() => handlePersonSelect(index)}
                        isSelected={selectedPersonId === personId}
                        buildingCenter={position}
                        isPaused={isPaused}
                        personId={personId}
                    />
                );
            })}
        </>
    );
};