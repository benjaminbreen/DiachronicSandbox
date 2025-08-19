import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Instance, Instances } from '@react-three/drei';
import { useAppState } from '../hooks/useAppState';
import { EXPANDED_BUILDING_DEFINITIONS } from '../constantsExpanded';

// Palm Tree Component
const PalmTree: React.FC<{ position: [number, number, number]; scale?: number }> = ({ position, scale = 1 }) => {
  const trunkColor = '#8B4513';
  const leafColor = '#228B22';
  
  return (
    <group position={position} scale={scale}>
      {/* Trunk */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.2, 3, 8]} />
        <meshStandardMaterial color={trunkColor} roughness={0.8} />
      </mesh>
      
      {/* Palm fronds */}
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <mesh
          key={i}
          position={[
            Math.cos((angle * Math.PI) / 180) * 1.5,
            3,
            Math.sin((angle * Math.PI) / 180) * 1.5
          ]}
          rotation={[0, (angle * Math.PI) / 180, Math.PI / 6]}
          castShadow
        >
          <coneGeometry args={[0.8, 2, 4]} />
          <meshStandardMaterial color={leafColor} roughness={0.6} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
};

// Walking Person Component (smaller relative to buildings)
const WalkingPerson: React.FC<{ 
  path: [number, number, number][];
  speed?: number;
  color?: string;
  startOffset?: number;
}> = ({ path, speed = 0.3, color = '#8B7355', startOffset = 0 }) => {
  const meshRef = useRef<THREE.Group>(null!);
  const progressRef = useRef(startOffset);
  
  useFrame((state, delta) => {
    if (!meshRef.current || path.length < 2) return;
    
    progressRef.current += delta * speed;
    if (progressRef.current >= path.length - 1) {
      progressRef.current = 0;
    }
    
    const currentIndex = Math.floor(progressRef.current);
    const nextIndex = Math.min(currentIndex + 1, path.length - 1);
    const t = progressRef.current - currentIndex;
    
    const current = path[currentIndex];
    const next = path[nextIndex];
    
    // Interpolate position
    meshRef.current.position.x = current[0] + (next[0] - current[0]) * t;
    meshRef.current.position.y = current[1] + (next[1] - current[1]) * t + Math.sin(state.clock.elapsedTime * 10) * 0.02;
    meshRef.current.position.z = current[2] + (next[2] - current[2]) * t;
    
    // Face direction of movement
    if (next[0] !== current[0] || next[2] !== current[2]) {
      const direction = Math.atan2(next[2] - current[2], next[0] - current[0]);
      meshRef.current.rotation.y = -direction + Math.PI / 2;
    }
  });
  
  // Much smaller people relative to buildings
  const personScale = 0.3;
  
  return (
    <group ref={meshRef} scale={personScale}>
      {/* Body */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <capsuleGeometry args={[0.15, 0.5, 4, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.1, 0]} castShadow>
        <sphereGeometry args={[0.2, 8, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
};

// Main Sacred Paths Component
export const ProceduralSacredPaths: React.FC = () => {
  const { state } = useAppState();
  const { buildings } = state;
  
  // Identify sacred buildings (pyramids, temples)
  const sacredBuildings = useMemo(() => {
    return buildings.map(b => {
      const def = EXPANDED_BUILDING_DEFINITIONS[b.type] || 
                  EXPANDED_BUILDING_DEFINITIONS[b.type.split('-')[0]];
      if (!def) return null;
      
      const scale = 0.1;
      const isSacred = b.type === 'Pyramid' || 
                       b.type.includes('Temple') || 
                       b.type.includes('Sphinx') ||
                       def.name.toLowerCase().includes('pyramid') ||
                       def.name.toLowerCase().includes('temple');
      
      return {
        x: (b.position.x - 600) * scale + (def.dimensions.width * scale / 2),
        z: (b.position.y - 400) * scale + (def.dimensions.height * scale / 2),
        width: def.dimensions.width * scale * 3, // Larger exclusion zone
        height: def.dimensions.height * scale * 3,
        isSacred
      };
    }).filter(Boolean) as { x: number; z: number; width: number; height: number; isSacred: boolean }[];
  }, [buildings]);
  
  // Generate processional paths around sacred precincts
  const walkingPaths = useMemo(() => {
    const paths: [number, number, number][][] = [];
    
    // Main processional way along the Nile (west bank) - updated river position
    const nilePath: [number, number, number][] = [];
    for (let i = -40; i <= 40; i += 2) {
      nilePath.push([-110, 0.2, i]); // Moved east of new river location at x=-120
    }
    paths.push(nilePath);
    
    // Eastern processional route (for commoners)
    const easternPath: [number, number, number][] = [];
    for (let i = -35; i <= 35; i += 2) {
      easternPath.push([35, 0.2, i]);
    }
    paths.push(easternPath);
    
    // Sacred boundaries around pyramid complexes
    sacredBuildings.filter(b => b.isSacred).forEach(sacred => {
      const boundary: [number, number, number][] = [];
      const radius = Math.max(sacred.width, sacred.height) + 8; // Stay well outside
      
      // Create rectangular boundary path
      const corners = [
        [sacred.x - radius, sacred.z - radius],
        [sacred.x + radius, sacred.z - radius],
        [sacred.x + radius, sacred.z + radius],
        [sacred.x - radius, sacred.z + radius],
        [sacred.x - radius, sacred.z - radius], // Complete the loop
      ];
      
      corners.forEach(([x, z], i) => {
        if (i < corners.length - 1) {
          const next = corners[i + 1];
          const steps = 10;
          for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            boundary.push([
              x + (next[0] - x) * t,
              0.2,
              z + (next[1] - z) * t
            ]);
          }
        }
      });
      
      if (boundary.length > 10) {
        paths.push(boundary);
      }
    });
    
    // Worker's path (northern route, avoiding sacred areas)
    const workersPath: [number, number, number][] = [];
    const waypoints = [
      [-30, -35],
      [-20, -30],
      [-10, -30],
      [0, -35],
      [10, -35],
      [20, -30],
      [30, -30]
    ];
    
    waypoints.forEach(([x, z], i) => {
      if (i < waypoints.length - 1) {
        const next = waypoints[i + 1];
        for (let s = 0; s <= 5; s++) {
          const t = s / 5;
          workersPath.push([
            x + (next[0] - x) * t,
            0.2,
            z + (next[1] - z) * t
          ]);
        }
      }
    });
    paths.push(workersPath);
    
    // Southern administrative route
    const southPath: [number, number, number][] = [];
    for (let i = -25; i <= 25; i += 2) {
      southPath.push([i, 0.2, 35]);
    }
    paths.push(southPath);
    
    return paths;
  }, [sacredBuildings]);
  
  // Generate palm trees along processional ways
  const palmTrees = useMemo(() => {
    const trees: [number, number, number][] = [];
    
    // Line the Nile with palms (positioned east of the river)
    for (let i = -40; i <= 40; i += 8) {
      trees.push([-105, 0, i]); // East side of river
      trees.push([-100, 0, i + 4]); // Further east, staggered
    }
    
    // Place palms along processional routes
    walkingPaths.forEach(path => {
      for (let i = 0; i < path.length; i += 15) {
        const point = path[i];
        if (point) {
          // Offset from path
          const offset = 4;
          trees.push([
            point[0] + offset * (Math.random() - 0.5),
            0,
            point[2] + offset * (Math.random() - 0.5)
          ]);
        }
      }
    });
    
    // Avoid sacred areas
    return trees.filter(([x, _, z]) => {
      return !sacredBuildings.some(sacred => {
        if (!sacred.isSacred) return false;
        const margin = 5;
        return x >= sacred.x - sacred.width/2 - margin &&
               x <= sacred.x + sacred.width/2 + margin &&
               z >= sacred.z - sacred.height/2 - margin &&
               z <= sacred.z + sacred.height/2 + margin;
      });
    });
  }, [walkingPaths, sacredBuildings]);
  
  // Generate people with appropriate roles
  const people = useMemo(() => {
    const peopleData: { path: [number, number, number][]; speed: number; color: string; startOffset: number }[] = [];
    
    walkingPaths.forEach((path, pathIndex) => {
      // Different types of people for different paths
      let numPeople = 0;
      let colors: string[] = [];
      
      if (pathIndex === 0) {
        // Nile path - priests and officials
        numPeople = 3;
        colors = ['#FFFFFF', '#E6D4A3']; // White robes, linen
      } else if (pathIndex === 1) {
        // Eastern path - commoners
        numPeople = 5;
        colors = ['#8B7355', '#A0826D', '#7A6A50'];
      } else if (pathIndex >= 2 && pathIndex < 2 + sacredBuildings.filter(b => b.isSacred).length) {
        // Sacred boundary patrols - guards
        numPeople = 2;
        colors = ['#4A4A4A', '#5A5A5A']; // Guards in darker colors
      } else {
        // Workers and traders
        numPeople = 4;
        colors = ['#8B7355', '#A0826D', '#7A6A50', '#6B5637'];
      }
      
      for (let i = 0; i < numPeople; i++) {
        peopleData.push({
          path,
          speed: 0.2 + Math.random() * 0.3,
          color: colors[Math.floor(Math.random() * colors.length)],
          startOffset: Math.random() * path.length
        });
      }
    });
    
    return peopleData;
  }, [walkingPaths, sacredBuildings]);
  
  // Path mesh for visualization
  const PathMesh: React.FC<{ points: [number, number, number][] }> = ({ points }) => {
    const curve = useMemo(() => {
      if (points.length < 2) return null;
      return new THREE.CatmullRomCurve3(
        points.map(p => new THREE.Vector3(...p))
      );
    }, [points]);
    
    if (!curve) return null;
    
    const geometry = useMemo(() => {
      return new THREE.TubeGeometry(curve, 50, 0.2, 4, false);
    }, [curve]);
    
    return (
      <mesh geometry={geometry} receiveShadow>
        <meshStandardMaterial color="#C4A57B" roughness={0.95} />
      </mesh>
    );
  };
  
  return (
    <>
      {/* Palm Trees */}
      {palmTrees.map((position, index) => (
        <PalmTree 
          key={`palm-${index}`} 
          position={position} 
          scale={0.8 + Math.random() * 0.4}
        />
      ))}
      
      {/* Processional Paths */}
      {walkingPaths.map((points, index) => (
        <PathMesh key={`path-${index}`} points={points} />
      ))}
      
      {/* Walking People */}
      {people.map((person, index) => (
        <WalkingPerson
          key={`person-${index}`}
          path={person.path}
          speed={person.speed}
          color={person.color}
          startOffset={person.startOffset}
        />
      ))}
      
      {/* Path markers (small stones) */}
      <Instances limit={50} position={[0, 0, 0]}>
        <sphereGeometry args={[0.15, 4, 4]} />
        <meshStandardMaterial color="#8B7D6B" roughness={1} />
        {walkingPaths.map((path, pathIdx) => 
          path.filter((_, i) => i % 10 === 0).map((point, i) => (
            <Instance
              key={`marker-${pathIdx}-${i}`}
              position={[point[0] + 1, 0.05, point[2]]}
              scale={0.5 + Math.random() * 0.3}
            />
          ))
        ).flat()}
      </Instances>
    </>
  );
};