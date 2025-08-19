/**
 * Landscape Features for The Diachronic Sandbox
 * Provides environmental elements like palm trees, rocks, vegetation, and natural features
 */

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createBuildingMaterial } from '../lib/materials';

interface PalmTreeProps {
  position: [number, number, number];
  scale?: number;
}

/**
 * Palm Tree component for oasis and river areas
 */
export function PalmTree({ position, scale = 1 }: PalmTreeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const leavesRef = useRef<THREE.Mesh[]>([]);
  
  // Animate palm fronds swaying in the wind
  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.elapsedTime;
      const windStrength = Math.sin(time * 0.5) * 0.1;
      
      // Gentle swaying motion
      groupRef.current.rotation.z = windStrength * 0.3;
      
      // Individual frond movement
      leavesRef.current.forEach((leaf, index) => {
        if (leaf) {
          leaf.rotation.z = windStrength * (0.5 + index * 0.1);
        }
      });
    }
  });
  
  const trunkMaterial = useMemo(() => 
    new THREE.MeshStandardMaterial({
      color: '#8B4513',
      roughness: 0.9,
      metalness: 0.0,
    }), []
  );
  
  const frondMaterial = useMemo(() =>
    new THREE.MeshStandardMaterial({
      color: '#228B22',
      roughness: 0.8,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }), []
  );
  
  console.log(`Rendering palm tree at position: ${position}`);
  
  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Palm trunk */}
      <mesh position={[0, 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.5, 4, 8]} />
        <primitive object={trunkMaterial} />
      </mesh>
      
      {/* Palm fronds */}
      {[...Array(8)].map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const x = Math.cos(angle) * 0.5;
        const z = Math.sin(angle) * 0.5;
        
        return (
          <mesh
            key={i}
            ref={(el) => {
              if (el) leavesRef.current[i] = el;
            }}
            position={[x, 4, z]}
            rotation={[0, angle, Math.PI / 6]}
            castShadow
          >
            <planeGeometry args={[3, 0.8]} />
            <primitive object={frondMaterial} />
          </mesh>
        );
      })}
    </group>
  );
}

interface RockFormationProps {
  position: [number, number, number];
  scale?: number;
  variant?: 'small' | 'medium' | 'large';
}

/**
 * Rock Formation component for desert terrain
 */
export function RockFormation({ position, scale = 1, variant = 'medium' }: RockFormationProps) {
  const rockMaterial = useMemo(() => 
    new THREE.MeshStandardMaterial({
      color: '#A0522D',
      roughness: 0.95,
      metalness: 0.0,
    }), []
  );
  
  const sizes = {
    small: [0.8, 0.5, 0.6],
    medium: [1.5, 1.0, 1.2],
    large: [2.5, 1.8, 2.0],
  };
  
  const [width, height, depth] = sizes[variant];
  
  console.log(`Rendering ${variant} rock formation at position: ${position}`);
  
  return (
    <group position={position} scale={scale}>
      {/* Main rock */}
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <primitive object={rockMaterial} />
      </mesh>
      
      {/* Smaller surrounding rocks */}
      <mesh position={[width * 0.8, height * 0.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[width * 0.6, height * 0.6, depth * 0.7]} />
        <primitive object={rockMaterial} />
      </mesh>
      
      <mesh position={[-width * 0.6, height * 0.2, depth * 0.5]} castShadow receiveShadow>
        <boxGeometry args={[width * 0.4, height * 0.4, depth * 0.5]} />
        <primitive object={rockMaterial} />
      </mesh>
    </group>
  );
}

interface VegetationPatchProps {
  position: [number, number, number];
  density?: number;
  type?: 'grass' | 'reeds' | 'desert_plants';
}

/**
 * Vegetation Patch component for natural areas
 */
export function VegetationPatch({ position, density = 1, type = 'grass' }: VegetationPatchProps) {
  const grassMaterial = useMemo(() => {
    const colors = {
      grass: '#6B8E23',
      reeds: '#8FBC8F',
      desert_plants: '#9ACD32',
    };
    
    return new THREE.MeshStandardMaterial({
      color: colors[type],
      roughness: 0.9,
      metalness: 0.0,
      side: THREE.DoubleSide,
    });
  }, [type]);
  
  const plantCount = Math.floor(density * 20);
  
  console.log(`Rendering ${type} vegetation patch with ${plantCount} plants at position: ${position}`);
  
  return (
    <group position={position}>
      {[...Array(plantCount)].map((_, i) => {
        const x = (Math.random() - 0.5) * 4;
        const z = (Math.random() - 0.5) * 4;
        const height = type === 'reeds' ? 1.5 : 0.5;
        const width = type === 'desert_plants' ? 0.3 : 0.1;
        
        return (
          <mesh
            key={i}
            position={[x, height / 2, z]}
            rotation={[0, Math.random() * Math.PI, 0]}
            castShadow
          >
            <planeGeometry args={[width, height]} />
            <primitive object={grassMaterial} />
          </mesh>
        );
      })}
    </group>
  );
}

interface SacredGroveProps {
  position: [number, number, number];
  treeCount?: number;
}

/**
 * Sacred Grove component for temple complexes
 */
export function SacredGrove({ position, treeCount = 5 }: SacredGroveProps) {
  console.log(`Rendering sacred grove with ${treeCount} trees at position: ${position}`);
  
  return (
    <group position={position}>
      {[...Array(treeCount)].map((_, i) => {
        const angle = (i / treeCount) * Math.PI * 2;
        const radius = 3 + Math.random() * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        
        return (
          <PalmTree
            key={i}
            position={[x, 0, z]}
            scale={0.8 + Math.random() * 0.4}
          />
        );
      })}
      
      {/* Central shrine or altar */}
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1, 1.2, 1, 8]} />
        <meshStandardMaterial color="#D2B48C" />
      </mesh>
    </group>
  );
}

interface DesertDunesProps {
  position: [number, number, number];
  count?: number;
}

/**
 * Desert Dunes component for landscape depth
 */
export function DesertDunes({ position, count = 3 }: DesertDunesProps) {
  const duneMaterial = useMemo(() => 
    new THREE.MeshStandardMaterial({
      color: '#F4A460',
      roughness: 0.95,
      metalness: 0.0,
    }), []
  );
  
  console.log(`Rendering ${count} desert dunes at position: ${position}`);
  
  return (
    <group position={position}>
      {[...Array(count)].map((_, i) => {
        const x = (i - count / 2) * 15;
        const z = Math.sin(i) * 5;
        const scale = 0.5 + Math.random() * 0.5;
        
        return (
          <mesh
            key={i}
            position={[x, 1, z]}
            rotation={[0, Math.random() * Math.PI, 0]}
            scale={[scale * 3, scale, scale * 2]}
            receiveShadow
          >
            <sphereGeometry args={[5, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <primitive object={duneMaterial} />
          </mesh>
        );
      })}
    </group>
  );
}

/**
 * Landscape Features Manager
 * Provides a convenient way to add multiple landscape features
 */
export interface LandscapeConfig {
  palmTrees?: Array<{ position: [number, number, number]; scale?: number }>;
  rockFormations?: Array<{ position: [number, number, number]; variant?: 'small' | 'medium' | 'large' }>;
  vegetation?: Array<{ position: [number, number, number]; type?: 'grass' | 'reeds' | 'desert_plants' }>;
  sacredGroves?: Array<{ position: [number, number, number]; treeCount?: number }>;
  desertDunes?: Array<{ position: [number, number, number]; count?: number }>;
}

export function LandscapeManager({ config }: { config: LandscapeConfig }) {
  console.log('Rendering landscape features:', config);
  
  return (
    <group>
      {/* Palm Trees */}
      {config.palmTrees?.map((tree, i) => (
        <PalmTree key={`tree-${i}`} {...tree} />
      ))}
      
      {/* Rock Formations */}
      {config.rockFormations?.map((rock, i) => (
        <RockFormation key={`rock-${i}`} {...rock} />
      ))}
      
      {/* Vegetation */}
      {config.vegetation?.map((veg, i) => (
        <VegetationPatch key={`veg-${i}`} {...veg} />
      ))}
      
      {/* Sacred Groves */}
      {config.sacredGroves?.map((grove, i) => (
        <SacredGrove key={`grove-${i}`} {...grove} />
      ))}
      
      {/* Desert Dunes */}
      {config.desertDunes?.map((dunes, i) => (
        <DesertDunes key={`dunes-${i}`} {...dunes} />
      ))}
    </group>
  );
}