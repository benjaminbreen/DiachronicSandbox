/**
 * Enhanced Environment Component
 * Provides realistic background elements, hills, and dynamic sky
 */

import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Stars, Cloud } from '@react-three/drei';

interface EnhancedEnvironmentProps {
    timeOfDay: number; // 0-24 hours
}

/**
 * Distant Hills Component
 * Creates layered Egyptian hills/cliffs in the background
 */
const DistantHills: React.FC<{ timeOfDay: number }> = ({ timeOfDay }) => {
    // Hill colors change based on time of day
    const getHillColor = (layer: number) => {
        const isDaytime = timeOfDay >= 6 && timeOfDay <= 18;
        const baseColors = {
            far: isDaytime ? '#8B7355' : '#4A4A4A',    // Farthest hills
            mid: isDaytime ? '#A0926B' : '#5A5A5A',    // Middle layer
            near: isDaytime ? '#B5A67D' : '#6A6A6A'    // Nearest layer
        };
        
        const colors = [baseColors.far, baseColors.mid, baseColors.near];
        return colors[layer] || baseColors.far;
    };

    return (
        <group>
            {/* Far hills layer */}
            <mesh position={[0, -20, -400]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[1000, 200]} />
                <meshStandardMaterial 
                    color={getHillColor(0)}
                    transparent
                    opacity={0.6}
                />
            </mesh>
            
            {/* Middle hills layer with more detail */}
            <mesh position={[50, -15, -300]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[800, 150]} />
                <meshStandardMaterial 
                    color={getHillColor(1)}
                    transparent
                    opacity={0.7}
                />
            </mesh>
            
            {/* Near hills layer */}
            <mesh position={[-30, -10, -200]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[600, 100]} />
                <meshStandardMaterial 
                    color={getHillColor(2)}
                    transparent
                    opacity={0.8}
                />
            </mesh>
        </group>
    );
};

/**
 * Dynamic Cloud System
 */
const DynamicClouds: React.FC<{ timeOfDay: number }> = ({ timeOfDay }) => {
    const cloudRef = React.useRef<THREE.Group>(null);
    
    useFrame((state) => {
        if (cloudRef.current) {
            // Slowly drift clouds across the sky
            cloudRef.current.rotation.y += 0.0002;
        }
    });
    
    const isDaytime = timeOfDay >= 6 && timeOfDay <= 18;
    const cloudOpacity = isDaytime ? 0.8 : 0.3;
    
    // More clouds during day, fewer at night
    const cloudCount = isDaytime ? 8 : 3;
    
    const clouds = useMemo(() => {
        const cloudElements = [];
        for (let i = 0; i < cloudCount; i++) {
            const angle = (i / cloudCount) * Math.PI * 2;
            const radius = 150 + Math.random() * 150;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;
            const y = 60 + Math.random() * 50;
            
            cloudElements.push(
                <Cloud
                    key={i}
                    position={[x, y, z]}
                    speed={0.05 + Math.random() * 0.05}
                    opacity={cloudOpacity}
                    width={80 + Math.random() * 60}   // Much larger clouds
                    depth={40 + Math.random() * 30}   // Much deeper clouds  
                    segments={8}
                />
            );
        }
        return cloudElements;
    }, [cloudCount, cloudOpacity]);
    
    return (
        <group ref={cloudRef}>
            {clouds}
        </group>
    );
};

/**
 * Night Sky with Stars and Moon
 */
const NightSky: React.FC<{ timeOfDay: number }> = ({ timeOfDay }) => {
    const moonRef = useRef<THREE.Mesh>(null);
    
    const isNight = timeOfDay < 6 || timeOfDay > 19;
    const starOpacity = isNight ? 
        Math.max(0, Math.min(1, (timeOfDay < 6 ? (6 - timeOfDay) / 3 : (timeOfDay - 19) / 3))) : 
        0;
    
    // Moon position based on time
    const moonAngle = ((timeOfDay - 18) / 12) * Math.PI; // Moon rises at 6 PM, sets at 6 AM
    const moonX = Math.sin(moonAngle) * 200;
    const moonY = Math.cos(moonAngle) * 100 + 50;
    const moonZ = Math.cos(moonAngle) * 50;
    
    useFrame((state) => {
        if (moonRef.current && isNight) {
            // Gentle glow effect
            moonRef.current.rotation.y += 0.001;
        }
    });
    
    if (!isNight && starOpacity < 0.1) return null;
    
    return (
        <group>
            {/* Stars */}
            <Stars
                radius={400}
                depth={100}
                count={3000}
                factor={6}
                saturation={0}
                fade
                speed={0.2}
            />
            
            {/* Moon */}
            {(isNight || timeOfDay < 7 || timeOfDay > 18) && (
                <mesh 
                    ref={moonRef}
                    position={[moonX, Math.max(moonY, -10), moonZ]}
                >
                    <sphereGeometry args={[8, 16, 16]} />
                    <meshStandardMaterial 
                        color="#F5F5DC" 
                        emissive="#444444"
                        emissiveIntensity={0.3}
                        roughness={0.9}
                    />
                </mesh>
            )}
        </group>
    );
};

/**
 * Ancient Egyptian Boats on the Nile
 */
const NileBoats: React.FC<{ timeOfDay: number }> = ({ timeOfDay }) => {
    const boatsRef = useRef<THREE.Group[]>([]);
    
    // Create boat geometries - positioned on the relocated river
    const boatData = useMemo(() => [
        { 
            id: 'papyrus-1', 
            type: 'papyrus', 
            speed: 0.8, 
            startZ: -500, 
            x: -120, // On the relocated river
            scale: 1.2,
            description: 'Papyrus fishing boat'
        },
        { 
            id: 'cargo-1', 
            type: 'cargo', 
            speed: 0.5, 
            startZ: -700, 
            x: -118, // On the relocated river 
            scale: 1.8,
            description: 'Stone cargo vessel'
        },
        { 
            id: 'reed-1', 
            type: 'reed', 
            speed: 1.2, 
            startZ: -350, 
            x: -122, // On the relocated river
            scale: 0.8,
            description: 'Reed boat'
        }
    ], []);
    
    useFrame((state) => {
        boatsRef.current.forEach((boat, index) => {
            if (boat) {
                const data = boatData[index];
                // Move boats along the river (north to south)
                boat.position.z += data.speed * 0.02;
                
                // Reset position when boat goes too far south
                if (boat.position.z > 700) {
                    boat.position.z = data.startZ;
                }
                
                // Follow the curved river path
                if (boat.position.z < -300) {
                    // Northern curve - boat moves slightly east
                    boat.position.x = data.x + (boat.position.z + 300) * -0.02;
                } else if (boat.position.z > 300) {
                    // Southern curve - boat moves slightly west  
                    boat.position.x = data.x + (boat.position.z - 300) * -0.02;
                } else {
                    // Main river section
                    boat.position.x = data.x;
                }
                
                // Gentle bobbing motion - raised to float properly on water
                boat.position.y = Math.sin(state.clock.elapsedTime * 0.5 + index) * 0.3 + 0.2;
                
                // Slight rocking motion
                boat.rotation.z = Math.sin(state.clock.elapsedTime * 0.3 + index) * 0.05;
            }
        });
    });
    
    // Simple boat geometry components
    const PapyrusBoat = ({ scale }: { scale: number }) => (
        <group scale={scale}>
            {/* Hull */}
            <mesh position={[0, 0, 0]}>
                <cylinderGeometry args={[0.5, 0.3, 8, 8]} />
                <meshStandardMaterial color="#8B6914" />
            </mesh>
            {/* Curved ends */}
            <mesh position={[0, 0.5, 3.5]} rotation={[Math.PI / 4, 0, 0]}>
                <cylinderGeometry args={[0.2, 0.2, 1, 6]} />
                <meshStandardMaterial color="#8B6914" />
            </mesh>
            <mesh position={[0, 0.5, -3.5]} rotation={[-Math.PI / 4, 0, 0]}>
                <cylinderGeometry args={[0.2, 0.2, 1, 6]} />
                <meshStandardMaterial color="#8B6914" />
            </mesh>
        </group>
    );
    
    const CargoBoat = ({ scale }: { scale: number }) => (
        <group scale={scale}>
            {/* Main hull */}
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[2, 1, 12]} />
                <meshStandardMaterial color="#6B4423" />
            </mesh>
            {/* Cargo area */}
            <mesh position={[0, 0.8, 0]}>
                <boxGeometry args={[1.8, 0.5, 10]} />
                <meshStandardMaterial color="#8B7355" />
            </mesh>
            {/* Mast */}
            <mesh position={[0, 3, 0]}>
                <cylinderGeometry args={[0.1, 0.1, 6]} />
                <meshStandardMaterial color="#4A3728" />
            </mesh>
            {/* Sail */}
            <mesh position={[0, 3, 0]} rotation={[0, 0, 0.1]}>
                <planeGeometry args={[6, 4]} />
                <meshStandardMaterial color="#F5E6D3" side={THREE.DoubleSide} transparent opacity={0.8} />
            </mesh>
        </group>
    );
    
    const ReedBoat = ({ scale }: { scale: number }) => (
        <group scale={scale}>
            {/* Reed bundle hull */}
            <mesh position={[0, 0, 0]}>
                <capsuleGeometry args={[0.4, 6, 4, 8]} />
                <meshStandardMaterial color="#DEB887" />
            </mesh>
            {/* Cross-bundle details */}
            <mesh position={[0, 0.2, 2]}>
                <cylinderGeometry args={[0.1, 0.1, 1]} />
                <meshStandardMaterial color="#CD853F" />
            </mesh>
            <mesh position={[0, 0.2, -2]}>
                <cylinderGeometry args={[0.1, 0.1, 1]} />
                <meshStandardMaterial color="#CD853F" />
            </mesh>
        </group>
    );
    
    const isDaytime = timeOfDay >= 6 && timeOfDay <= 18;
    const boatOpacity = isDaytime ? 1.0 : 0.6; // Boats less visible at night
    
    return (
        <group>
            {boatData.map((data, index) => (
                <group
                    key={data.id}
                    ref={(ref) => ref && (boatsRef.current[index] = ref)}
                    position={[data.x, 0.2, data.startZ]}
                    userData={{ description: data.description }}
                >
                    <group scale={[1, 1, 1]} opacity={boatOpacity}>
                        {data.type === 'papyrus' && <PapyrusBoat scale={data.scale} />}
                        {data.type === 'cargo' && <CargoBoat scale={data.scale} />}
                        {data.type === 'reed' && <ReedBoat scale={data.scale} />}
                    </group>
                </group>
            ))}
        </group>
    );
};

/**
 * Main Enhanced Environment Component
 */
export const EnhancedEnvironment: React.FC<EnhancedEnvironmentProps> = ({ timeOfDay }) => {
    return (
        <>
            <DistantHills timeOfDay={timeOfDay} />
            <DynamicClouds timeOfDay={timeOfDay} />
            <NightSky timeOfDay={timeOfDay} />
            <NileBoats timeOfDay={timeOfDay} />
            
            {/* Enhanced fog for atmospheric depth */}
            <fog 
                attach="fog" 
                args={[
                    timeOfDay < 5 ? '#0a0a1a' :      // Deep night - very dark blue
                    timeOfDay < 6 ? '#1a1a2e' :      // Pre-dawn - dark blue
                    timeOfDay < 7 ? '#ffd4a3' :      // Dawn - warm orange
                    timeOfDay < 8 ? '#ffeb99' :      // Early morning - golden
                    timeOfDay < 17 ? '#87ceeb' :     // Day - sky blue (more vibrant)
                    timeOfDay < 18 ? '#ffaa44' :     // Late afternoon - warm golden
                    timeOfDay < 19 ? '#ff9966' :     // Dusk - vibrant orange
                    timeOfDay < 20 ? '#2c3e50' :     // Twilight - royal blue
                    '#4169e1',                       // Night - very dark blue
                    200, 
                    800
                ]} 
            />
        </>
    );
};