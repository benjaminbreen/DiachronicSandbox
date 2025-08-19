/**
 * Expanded Constants with All Buildings
 * This file contains all building definitions to show in the palette
 */

import { Era, BuildingDefinition } from './types';

// Re-export base constants
export { ERAS, ERA_COLORS_3D } from './constants';

export const EXPANDED_BUILDING_DEFINITIONS: Record<string, BuildingDefinition> = {
  // ===== OLD KINGDOM BUILDINGS =====
  Pyramid: {
    name: "Great Pyramid",
    type: "Pyramid",
    era: "Old Kingdom",
    dimensions: { width: 120, height: 120 },
  },
  StepPyramid: {
    name: "Step Pyramid", 
    type: "StepPyramid",
    era: "Old Kingdom",
    dimensions: { width: 100, height: 100 },
  },
  SmallPyramid: {
    name: "Small Pyramid",
    type: "SmallPyramid", 
    era: "Old Kingdom",
    dimensions: { width: 60, height: 60 },
  },
  Mastaba: {
    name: "Mastaba Tomb",
    type: "Mastaba",
    era: "Old Kingdom",
    dimensions: { width: 60, height: 40 },
  },
  MastabaField: {
    name: "Mastaba Field",
    type: "Mastaba",
    era: "Old Kingdom",
    dimensions: { width: 150, height: 60 },
  },
  EliteMastaba: {
    name: "Elite Mastaba",
    type: "Mastaba",
    era: "Old Kingdom",
    dimensions: { width: 80, height: 50 },
  },
  ValleyTemple: {
    name: "Valley Temple",
    type: "ValleyTemple",
    era: "Old Kingdom",
    dimensions: { width: 80, height: 80 },
  },
  SunTemple: {
    name: "Sun Temple",
    type: "ValleyTemple",
    era: "Old Kingdom",
    dimensions: { width: 90, height: 70 },
  },
  MortuaryChapel: {
    name: "Mortuary Chapel",
    type: "Chapel",
    era: "Old Kingdom",
    dimensions: { width: 40, height: 35 },
  },
  Causeway: {
    name: "Causeway",
    type: "Causeway",
    era: "Old Kingdom",
    dimensions: { width: 200, height: 20 },
  },
  ShortCauseway: {
    name: "Short Causeway",
    type: "Causeway",
    era: "Old Kingdom",
    dimensions: { width: 100, height: 20 },
  },
  PyramidTown: {
    name: "Pyramid Town",
    type: "Mastaba",
    era: "Old Kingdom",
    dimensions: { width: 150, height: 100 },
  },
  WorkersVillage: {
    name: "Workers' Village",
    type: "Mastaba",
    era: "Old Kingdom",
    dimensions: { width: 120, height: 80 },
  },
  SacredLake: {
    name: "Sacred Lake",
    type: "Chapel",
    era: "Old Kingdom",
    dimensions: { width: 100, height: 60 },
  },
  StorageComplex: {
    name: "Storage Complex",
    type: "Mastaba",
    era: "Old Kingdom",
    dimensions: { width: 70, height: 50 },
  },
  
  // ===== NEW KINGDOM BUILDINGS =====
  PylonTemple: {
    name: "Pylon Temple",
    type: "PylonTemple",
    era: "New Kingdom",
    dimensions: { width: 160, height: 90 },
  },
  SmallPylonTemple: {
    name: "Small Pylon Temple",
    type: "PylonTemple",
    era: "New Kingdom",
    dimensions: { width: 100, height: 60 },
  },
  HypostyleHall: {
    name: "Hypostyle Hall",
    type: "PylonTemple",
    era: "New Kingdom",
    dimensions: { width: 120, height: 80 },
  },
  MortuaryTemple: {
    name: "Mortuary Temple",
    type: "PylonTemple",
    era: "New Kingdom",
    dimensions: { width: 180, height: 120 },
  },
  RamessidTemple: {
    name: "Ramessid Temple",
    type: "PylonTemple",
    era: "New Kingdom",
    dimensions: { width: 200, height: 140 },
  },
  RockTomb: {
    name: "Rock-Cut Tomb",
    type: "Mastaba",
    era: "New Kingdom",
    dimensions: { width: 80, height: 60 },
  },
  NoblesTomb: {
    name: "Nobles' Tomb",
    type: "Mastaba",
    era: "New Kingdom",
    dimensions: { width: 60, height: 45 },
  },
  Fortress: {
    name: "Fortress",
    type: "PylonTemple",
    era: "New Kingdom",
    dimensions: { width: 150, height: 100 },
  },
  GateHouse: {
    name: "Gate House",
    type: "ValleyTemple",
    era: "New Kingdom",
    dimensions: { width: 60, height: 40 },
  },
  Obelisk: {
    name: "Obelisk",
    type: "Chapel",
    era: "New Kingdom",
    dimensions: { width: 10, height: 10 },
  },
  TwinObelisks: {
    name: "Twin Obelisks",
    type: "Chapel",
    era: "New Kingdom",
    dimensions: { width: 25, height: 10 },
  },
  Colossus: {
    name: "Royal Colossus",
    type: "Chapel",
    era: "New Kingdom",
    dimensions: { width: 20, height: 15 },
  },
  ProcessionalWay: {
    name: "Processional Way",
    type: "Causeway",
    era: "New Kingdom",
    dimensions: { width: 300, height: 20 },
  },
  SphinxAvenue: {
    name: "Sphinx Avenue",
    type: "Causeway",
    era: "New Kingdom",
    dimensions: { width: 250, height: 30 },
  },
  NobleVilla: {
    name: "Noble Villa",
    type: "ValleyTemple",
    era: "New Kingdom",
    dimensions: { width: 100, height: 80 },
  },
  Granary: {
    name: "Granary",
    type: "Mastaba",
    era: "New Kingdom",
    dimensions: { width: 80, height: 60 },
  },
  
  // ===== PTOLEMAIC PERIOD BUILDINGS =====
  Chapel: {
    name: "Votive Chapel",
    type: "Chapel",
    era: "Ptolemaic Period",
    dimensions: { width: 50, height: 50 },
  },
  SmallChapel: {
    name: "Small Chapel",
    type: "Chapel",
    era: "Ptolemaic Period",
    dimensions: { width: 30, height: 30 },
  },
  Library: {
    name: "Library",
    type: "PylonTemple",
    era: "Ptolemaic Period",
    dimensions: { width: 100, height: 80 },
  },
  GreatLibrary: {
    name: "Great Library",
    type: "PylonTemple",
    era: "Ptolemaic Period",
    dimensions: { width: 150, height: 100 },
  },
  Lighthouse: {
    name: "Pharos Lighthouse",
    type: "Chapel",
    era: "Ptolemaic Period",
    dimensions: { width: 30, height: 30 },
  },
  Serapeum: {
    name: "Serapeum",
    type: "PylonTemple",
    era: "Ptolemaic Period",
    dimensions: { width: 160, height: 120 },
  },
  IsisTemple: {
    name: "Temple of Isis",
    type: "PylonTemple",
    era: "Ptolemaic Period",
    dimensions: { width: 120, height: 90 },
  },
  Gymnasium: {
    name: "Gymnasium",
    type: "ValleyTemple",
    era: "Ptolemaic Period",
    dimensions: { width: 120, height: 80 },
  },
  Agora: {
    name: "Agora",
    type: "Mastaba",
    era: "Ptolemaic Period",
    dimensions: { width: 150, height: 100 },
  },
  Market: {
    name: "Market Square",
    type: "Mastaba",
    era: "Ptolemaic Period",
    dimensions: { width: 100, height: 70 },
  },
  Bath: {
    name: "Public Bath",
    type: "ValleyTemple",
    era: "Ptolemaic Period",
    dimensions: { width: 60, height: 50 },
  },
  Theater: {
    name: "Theater",
    type: "PylonTemple",
    era: "Ptolemaic Period",
    dimensions: { width: 80, height: 60 },
  },
  Mouseion: {
    name: "Mouseion",
    type: "PylonTemple",
    era: "Ptolemaic Period",
    dimensions: { width: 150, height: 100 },
  },
  Nilometer: {
    name: "Nilometer",
    type: "Chapel",
    era: "Ptolemaic Period",
    dimensions: { width: 30, height: 30 },
  },
  Catacomb: {
    name: "Catacomb",
    type: "Mastaba",
    era: "Ptolemaic Period",
    dimensions: { width: 100, height: 80 },
  },
  Peristyle: {
    name: "Peristyle House",
    type: "ValleyTemple",
    era: "Ptolemaic Period",
    dimensions: { width: 80, height: 60 },
  },
};

export const ALL_EXPANDED_BUILDINGS: BuildingDefinition[] = Object.values(EXPANDED_BUILDING_DEFINITIONS);