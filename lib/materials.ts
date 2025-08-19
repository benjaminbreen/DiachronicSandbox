/**
 * Materials Library for The Diachronic Sandbox
 * Provides physically-based rendering (PBR) materials for Egyptian architectural elements
 * with period-accurate textures and weathering effects
 */

import * as THREE from 'three';

/**
 * Material presets for different construction materials used in ancient Egypt
 */
export const MaterialPresets = {
  /**
   * Limestone - Primary material for pyramids and temples
   */
  limestone: {
    color: '#f4e4bc',
    roughness: 0.8,
    metalness: 0.0,
    normalScale: 0.5,
    aoIntensity: 1.0,
  },
  
  /**
   * Sandstone - Common for New Kingdom temples
   */
  sandstone: {
    color: '#d4a574',
    roughness: 0.85,
    metalness: 0.0,
    normalScale: 0.6,
    aoIntensity: 1.2,
  },
  
  /**
   * Mud brick - Used for mastabas and domestic architecture
   */
  mudBrick: {
    color: '#8b6f47',
    roughness: 0.95,
    metalness: 0.0,
    normalScale: 0.8,
    aoIntensity: 1.5,
  },
  
  /**
   * Granite - Used for special elements like sarcophagi
   */
  granite: {
    color: '#c8837b',
    roughness: 0.3,
    metalness: 0.1,
    normalScale: 0.3,
    aoIntensity: 0.8,
  },
  
  /**
   * Alabaster - Used for decorative elements
   */
  alabaster: {
    color: '#faf0e6',
    roughness: 0.2,
    metalness: 0.0,
    normalScale: 0.2,
    aoIntensity: 0.5,
    transparent: true,
    opacity: 0.95,
  },
  
  /**
   * Gold leaf - For divine/royal elements
   */
  goldLeaf: {
    color: '#ffd700',
    roughness: 0.1,
    metalness: 1.0,
    normalScale: 0.1,
    aoIntensity: 0.3,
  },
};

/**
 * Era-specific weathering effects
 */
export const WeatheringEffects = {
  'Old Kingdom': {
    weatheringIntensity: 0.9, // Most weathered
    cracksScale: 2.0,
    erosionAmount: 0.8,
  },
  'New Kingdom': {
    weatheringIntensity: 0.6,
    cracksScale: 1.5,
    erosionAmount: 0.5,
  },
  'Ptolemaic Period': {
    weatheringIntensity: 0.3, // Least weathered
    cracksScale: 1.0,
    erosionAmount: 0.2,
  },
};

/**
 * Creates a PBR material with appropriate settings for a building type
 */
export function createBuildingMaterial(
  buildingType: string,
  era: string,
  isSelected: boolean = false
): THREE.MeshStandardMaterial {
  console.log(`Creating material for ${buildingType} from ${era}, selected: ${isSelected}`);
  
  // Select base material based on building type
  let baseMaterial = MaterialPresets.limestone;
  
  switch (buildingType) {
    case 'Pyramid':
      baseMaterial = MaterialPresets.limestone;
      break;
    case 'Mastaba':
      baseMaterial = MaterialPresets.mudBrick;
      break;
    case 'ValleyTemple':
    case 'PylonTemple':
      baseMaterial = MaterialPresets.sandstone;
      break;
    case 'Chapel':
      baseMaterial = MaterialPresets.alabaster;
      break;
    case 'Causeway':
      baseMaterial = MaterialPresets.limestone;
      break;
    default:
      baseMaterial = MaterialPresets.sandstone;
  }
  
  // Apply weathering based on era
  const weathering = WeatheringEffects[era as keyof typeof WeatheringEffects] || WeatheringEffects['Old Kingdom'];
  
  // Create the material
  const material = new THREE.MeshStandardMaterial({
    color: baseMaterial.color,
    roughness: Math.min(1.0, baseMaterial.roughness + (weathering.weatheringIntensity * 0.1)),
    metalness: baseMaterial.metalness,
    transparent: baseMaterial.transparent || false,
    opacity: baseMaterial.opacity || 1.0,
  });
  
  // Add selection highlight
  if (isSelected) {
    material.emissive = new THREE.Color('#00ffff');
    material.emissiveIntensity = 0.3;
  }
  
  console.log(`Material created with properties:`, {
    color: material.color.getHexString(),
    roughness: material.roughness,
    metalness: material.metalness,
    emissive: material.emissive?.getHexString(),
  });
  
  return material;
}

/**
 * Creates a ground material with realistic desert sand appearance
 */
export function createGroundMaterial(): THREE.MeshStandardMaterial {
  console.log('Creating ground material with desert sand appearance');
  
  return new THREE.MeshStandardMaterial({
    color: '#e8d4a2',
    roughness: 0.9,
    metalness: 0.0,
  });
}

/**
 * Creates water material for the Nile
 */
export function createWaterMaterial(): THREE.MeshStandardMaterial {
  console.log('Creating water material for the Nile');
  
  return new THREE.MeshStandardMaterial({
    color: '#4a90a4',
    roughness: 0.1,
    metalness: 0.3,
    transparent: true,
    opacity: 0.8,
  });
}

/**
 * Period-accurate color palettes based on archaeological evidence
 */
export const PeriodColorPalettes = {
  'Old Kingdom': {
    primary: '#d4a574',    // Sandstone
    secondary: '#f4e4bc',  // Limestone
    accent: '#8b6f47',     // Mud brick
    sacred: '#ffd700',     // Gold
    vegetation: '#7a8450', // Palm fronds
    water: '#4a90a4',      // Nile blue
  },
  'New Kingdom': {
    primary: '#c8837b',    // Red granite
    secondary: '#d4a574',  // Sandstone
    accent: '#2e5266',     // Lapis lazuli
    sacred: '#ffd700',     // Gold
    vegetation: '#8b9467', // Papyrus green
    water: '#5aa3b0',      // Nile blue-green
  },
  'Ptolemaic Period': {
    primary: '#faf0e6',    // Alabaster
    secondary: '#c8837b',  // Granite
    accent: '#4a4a4a',     // Basalt
    sacred: '#c0c0c0',     // Silver
    vegetation: '#9aae7f', // Cultivated green
    water: '#6bb6c3',      // Mediterranean blue
  },
};

/**
 * Helper function to interpolate colors for smooth transitions
 */
export function interpolateColor(
  color1: string,
  color2: string,
  factor: number
): string {
  const c1 = new THREE.Color(color1);
  const c2 = new THREE.Color(color2);
  const result = new THREE.Color();
  result.lerpColors(c1, c2, factor);
  return `#${result.getHexString()}`;
}

/**
 * Generate procedural texture for stone surfaces
 */
export function generateStoneTexture(
  width: number = 512,
  height: number = 512,
  stoneType: 'limestone' | 'sandstone' | 'granite' = 'limestone'
): THREE.CanvasTexture {
  console.log(`Generating ${stoneType} texture at ${width}x${height}`);
  
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  
  // Base color based on stone type
  const baseColors = {
    limestone: ['#f4e4bc', '#e8d4a2', '#d4c5a0'],
    sandstone: ['#d4a574', '#c8986a', '#bc8c60'],
    granite: ['#c8837b', '#b87771', '#a86b67'],
  };
  
  const colors = baseColors[stoneType];
  
  // Fill with base color
  ctx.fillStyle = colors[0];
  ctx.fillRect(0, 0, width, height);
  
  // Add random variations for natural stone appearance
  for (let i = 0; i < 1000; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const size = Math.random() * 3 + 1;
    const colorIndex = Math.floor(Math.random() * colors.length);
    
    ctx.fillStyle = colors[colorIndex];
    ctx.globalAlpha = Math.random() * 0.3 + 0.1;
    ctx.fillRect(x, y, size, size);
  }
  
  // Add weathering lines
  ctx.globalAlpha = 0.1;
  ctx.strokeStyle = '#8b7355';
  ctx.lineWidth = 0.5;
  for (let i = 0; i < 20; i++) {
    ctx.beginPath();
    ctx.moveTo(Math.random() * width, Math.random() * height);
    ctx.lineTo(Math.random() * width, Math.random() * height);
    ctx.stroke();
  }
  
  return new THREE.CanvasTexture(canvas);
}