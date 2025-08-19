/**
 * Enhanced Constants for The Diachronic Sandbox
 * Extends the base constants with additional buildings and features
 */

import { Era, BuildingDefinition } from './types';

// Import base constants
export { ERAS, ERA_COLORS_3D } from './constants';

// Enhanced eras with sub-periods for timeline
export const ENHANCED_ERAS = [
  {
    name: "Old Kingdom" as Era,
    period: "c. 2686-2181 BCE",
    subPeriods: ["Early Dynastic", "3rd Dynasty", "4th Dynasty", "5th Dynasty", "6th Dynasty"],
    description: "Age of pyramid building and divine kingship",
    keyFeatures: ["Pyramid complexes", "Mastaba fields", "Solar temples"],
  },
  {
    name: "New Kingdom" as Era,
    period: "c. 1550-1077 BCE", 
    subPeriods: ["18th Dynasty", "19th Dynasty", "20th Dynasty"],
    description: "Imperial period with monumental temples",
    keyFeatures: ["Pylon temples", "Rock-cut tombs", "Mortuary complexes"],
  },
  {
    name: "Ptolemaic Period" as Era,
    period: "305-30 BCE",
    subPeriods: ["Early Ptolemaic", "Middle Ptolemaic", "Late Ptolemaic"],
    description: "Greco-Roman influence with hybrid architecture",
    keyFeatures: ["Hellenistic temples", "Libraries", "Urban planning"],
  }
];

// Additional building definitions to expand the palette
export const ADDITIONAL_BUILDINGS: Record<string, BuildingDefinition> = {
  // Old Kingdom additions
  StepPyramid: {
    name: "Step Pyramid",
    type: "Pyramid" as any, // We'll use Pyramid type for now
    era: "Old Kingdom",
    dimensions: { width: 100, height: 100 },
  },
  SunTemple: {
    name: "Sun Temple",
    type: "ValleyTemple" as any, // Similar to temple
    era: "Old Kingdom",
    dimensions: { width: 90, height: 70 },
  },
  
  // New Kingdom additions
  MortuaryTemple: {
    name: "Mortuary Temple",
    type: "PylonTemple" as any,
    era: "New Kingdom",
    dimensions: { width: 180, height: 120 },
  },
  Obelisk: {
    name: "Obelisk",
    type: "Chapel" as any, // Small monument
    era: "New Kingdom",
    dimensions: { width: 10, height: 10 },
  },
  
  // Ptolemaic Period additions
  Library: {
    name: "Library",
    type: "PylonTemple" as any,
    era: "Ptolemaic Period",
    dimensions: { width: 100, height: 80 },
  },
  Lighthouse: {
    name: "Pharos Lighthouse",
    type: "Chapel" as any,
    era: "Ptolemaic Period",
    dimensions: { width: 30, height: 30 },
  },
};

// Period-accurate color palettes for enhanced visuals
export const PERIOD_COLOR_PALETTES = {
  'Old Kingdom': {
    primary: '#d4a574',    // Sandstone
    secondary: '#f4e4bc',  // Limestone
    accent: '#8b6f47',     // Mud brick
    sacred: '#ffd700',     // Gold
    ground: '#e8d4a2',     // Desert sand
    water: '#4a90a4',      // Nile blue
  },
  'New Kingdom': {
    primary: '#c8837b',    // Red granite
    secondary: '#d4a574',  // Sandstone
    accent: '#2e5266',     // Lapis lazuli
    sacred: '#ffd700',     // Gold
    ground: '#d4b896',     // Desert sand
    water: '#5aa3b0',      // Nile blue-green
  },
  'Ptolemaic Period': {
    primary: '#faf0e6',    // Alabaster
    secondary: '#c8837b',  // Granite
    accent: '#4a4a4a',     // Basalt
    sacred: '#c0c0c0',     // Silver
    ground: '#c8b88b',     // Cultivated earth
    water: '#6bb6c3',      // Mediterranean blue
  },
};

// Material presets for different building types
export const MATERIAL_PRESETS = {
  limestone: {
    color: '#f4e4bc',
    roughness: 0.8,
    metalness: 0.0,
  },
  sandstone: {
    color: '#d4a574',
    roughness: 0.85,
    metalness: 0.0,
  },
  mudBrick: {
    color: '#8b6f47',
    roughness: 0.95,
    metalness: 0.0,
  },
  granite: {
    color: '#c8837b',
    roughness: 0.3,
    metalness: 0.1,
  },
  alabaster: {
    color: '#faf0e6',
    roughness: 0.2,
    metalness: 0.0,
  },
};

// Lighting presets for different times of day
export const LIGHTING_PRESETS = {
  dawn: {
    sunPosition: [100, 30, 50],
    sunIntensity: 0.8,
    sunColor: '#ff9966',
    ambientIntensity: 0.3,
    ambientColor: '#8899cc',
  },
  noon: {
    sunPosition: [0, 100, 10],
    sunIntensity: 1.5,
    sunColor: '#ffffff',
    ambientIntensity: 0.6,
    ambientColor: '#d0d8e8',
  },
  sunset: {
    sunPosition: [-100, 30, 50],
    sunIntensity: 1.0,
    sunColor: '#ff6633',
    ambientIntensity: 0.4,
    ambientColor: '#cc8866',
  },
};