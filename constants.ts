import { Era, BuildingDefinition } from './types';

export const ERAS: Era[] = ["Old Kingdom", "New Kingdom", "Ptolemaic Period"];

export const BUILDING_DEFINITIONS: Record<string, BuildingDefinition> = {
  Pyramid: {
    name: "Pyramid",
    type: "Pyramid",
    era: "Old Kingdom",
    dimensions: { width: 120, height: 120 },
  },
  Mastaba: {
    name: "Mastaba Field",
    type: "Mastaba",
    era: "Old Kingdom",
    dimensions: { width: 150, height: 60 },
  },
  ValleyTemple: {
    name: "Valley Temple",
    type: "ValleyTemple",
    era: "Old Kingdom",
    dimensions: { width: 80, height: 80 },
  },
  Causeway: {
    name: "Causeway",
    type: "Causeway",
    era: "Old Kingdom",
    dimensions: { width: 200, height: 20 },
  },
  PylonTemple: {
    name: "Pylon Temple",
    type: "PylonTemple",
    era: "New Kingdom",
    dimensions: { width: 160, height: 90 },
  },
  Chapel: {
    name: "Votive Chapel",
    type: "Chapel",
    era: "Ptolemaic Period",
    dimensions: { width: 50, height: 50 },
  },
};

export const ALL_BUILDINGS: BuildingDefinition[] = Object.values(BUILDING_DEFINITIONS);

export const ERA_COLORS_3D = {
    "Old Kingdom": "#B45309",
    "New Kingdom": "#9A3412",
    "Ptolemaic Period": "#7F1D1D",
}