import { Era, BuildingDefinition } from './types';

// Extended timeline type definition
export type ExtendedEra = "Old Kingdom" | "New Kingdom" | "Ptolemaic Period" | "Roman Period" | "Islamic Period" | "Ottoman Period" | "Modern Period";

// Extended eras array with all periods from Old Kingdom to 20th century
export const EXTENDED_ERAS: ExtendedEra[] = [
  "Old Kingdom", 
  "New Kingdom", 
  "Ptolemaic Period",
  "Roman Period",
  "Islamic Period", 
  "Ottoman Period", 
  "Modern Period"
];

// Import base building definitions
import { BUILDING_DEFINITIONS, ERA_COLORS_3D } from './constants';

// Extended era colors for all periods
export const EXTENDED_ERA_COLORS_3D = {
  ...ERA_COLORS_3D,
  "Roman Period": "#4F3A3C",      // Dark brownish-red for Roman brick/concrete
  "Islamic Period": "#2C5530",     // Deep green for Islamic architecture
  "Ottoman Period": "#1A2F4A",     // Navy blue for Ottoman period
  "Modern Period": "#444444",      // Dark gray for modern concrete/steel
};

// Era date ranges for historical accuracy
export const ERA_DATE_RANGES = {
  "Old Kingdom": "c. 2686-2181 BCE",
  "New Kingdom": "c. 1550-1077 BCE", 
  "Ptolemaic Period": "305-30 BCE",
  "Roman Period": "30 BCE - 641 CE",
  "Islamic Period": "641-1517 CE",
  "Ottoman Period": "1517-1805 CE", 
  "Modern Period": "1805-Present"
};

// Export building definitions (no new buildings, just existing ones)
export { BUILDING_DEFINITIONS, ALL_BUILDINGS } from './constants';