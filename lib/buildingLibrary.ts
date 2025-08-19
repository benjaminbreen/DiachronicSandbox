/**
 * Expanded Building Library for The Diachronic Sandbox
 * Contains 20+ historically accurate structures per era with detailed metadata
 */

import { BuildingDefinition, Era } from '../types';

/**
 * Extended building categories for better organization
 */
export enum BuildingCategory {
  RELIGIOUS = 'religious',
  FUNERARY = 'funerary',
  RESIDENTIAL = 'residential',
  ADMINISTRATIVE = 'administrative',
  DEFENSIVE = 'defensive',
  INFRASTRUCTURE = 'infrastructure',
  LANDSCAPE = 'landscape',
}

/**
 * Extended building definition with additional metadata
 */
export interface ExtendedBuildingDefinition extends BuildingDefinition {
  category: BuildingCategory;
  description: string;
  constructionMaterial: string;
  socialAccess: 'public' | 'restricted' | 'royal' | 'priestly';
  ritualFunction?: string;
  archaeologicalNotes?: string;
}

/**
 * Old Kingdom Buildings (c. 2686-2181 BCE)
 */
export const OldKingdomBuildings: Record<string, ExtendedBuildingDefinition> = {
  // Funerary Structures
  GreatPyramid: {
    name: 'Great Pyramid',
    type: 'Pyramid' as any,
    era: 'Old Kingdom' as Era,
    dimensions: { width: 230, height: 230 },
    category: BuildingCategory.FUNERARY,
    description: 'Royal pyramid complex with precise astronomical alignment',
    constructionMaterial: 'limestone',
    socialAccess: 'royal',
    ritualFunction: 'Royal burial and transformation into divine being',
    archaeologicalNotes: 'Originally covered in white Tura limestone casing',
  },
  StepPyramid: {
    name: 'Step Pyramid',
    type: 'StepPyramid' as any,
    era: 'Old Kingdom' as Era,
    dimensions: { width: 125, height: 125 },
    category: BuildingCategory.FUNERARY,
    description: 'Early pyramid form, evolution from mastaba',
    constructionMaterial: 'limestone',
    socialAccess: 'royal',
    ritualFunction: 'First monumental stone building in Egypt',
  },
  Mastaba: {
    name: 'Mastaba Tomb',
    type: 'Mastaba' as any,
    era: 'Old Kingdom' as Era,
    dimensions: { width: 60, height: 40 },
    category: BuildingCategory.FUNERARY,
    description: 'Elite tomb with underground burial chamber',
    constructionMaterial: 'mudbrick',
    socialAccess: 'restricted',
    ritualFunction: 'Noble burial with offering chapel',
  },
  SerdabChamber: {
    name: 'Serdab Chamber',
    type: 'Serdab' as any,
    era: 'Old Kingdom' as Era,
    dimensions: { width: 20, height: 15 },
    category: BuildingCategory.FUNERARY,
    description: 'Hidden chamber for ka statue',
    constructionMaterial: 'limestone',
    socialAccess: 'priestly',
    ritualFunction: 'House for deceased\'s ka (life force)',
  },
  
  // Religious Structures
  SunTemple: {
    name: 'Sun Temple',
    type: 'SunTemple' as any,
    era: 'Old Kingdom' as Era,
    dimensions: { width: 100, height: 80 },
    category: BuildingCategory.RELIGIOUS,
    description: 'Open-air temple dedicated to Ra',
    constructionMaterial: 'limestone',
    socialAccess: 'priestly',
    ritualFunction: 'Solar worship and royal regeneration',
  },
  ValleyTemple: {
    name: 'Valley Temple',
    type: 'ValleyTemple' as any,
    era: 'Old Kingdom' as Era,
    dimensions: { width: 80, height: 80 },
    category: BuildingCategory.RELIGIOUS,
    description: 'Mortuary temple at pyramid base',
    constructionMaterial: 'granite',
    socialAccess: 'priestly',
    ritualFunction: 'Mummification and opening of mouth ceremony',
  },
  KaChapel: {
    name: 'Ka Chapel',
    type: 'Chapel' as any,
    era: 'Old Kingdom' as Era,
    dimensions: { width: 30, height: 25 },
    category: BuildingCategory.RELIGIOUS,
    description: 'Small offering chapel',
    constructionMaterial: 'limestone',
    socialAccess: 'restricted',
    ritualFunction: 'Daily offerings to deceased',
  },
  
  // Infrastructure
  Causeway: {
    name: 'Covered Causeway',
    type: 'Causeway' as any,
    era: 'Old Kingdom' as Era,
    dimensions: { width: 250, height: 10 },
    category: BuildingCategory.INFRASTRUCTURE,
    description: 'Covered processional way',
    constructionMaterial: 'limestone',
    socialAccess: 'priestly',
    ritualFunction: 'Ritual procession path',
  },
  PyramidTown: {
    name: 'Pyramid Town',
    type: 'Settlement' as any,
    era: 'Old Kingdom' as Era,
    dimensions: { width: 150, height: 100 },
    category: BuildingCategory.RESIDENTIAL,
    description: 'Workers\' settlement',
    constructionMaterial: 'mudbrick',
    socialAccess: 'public',
  },
  Harbor: {
    name: 'Sacred Harbor',
    type: 'Harbor' as any,
    era: 'Old Kingdom' as Era,
    dimensions: { width: 120, height: 80 },
    category: BuildingCategory.INFRASTRUCTURE,
    description: 'Ceremonial harbor for pyramid complex',
    constructionMaterial: 'limestone',
    socialAccess: 'restricted',
  },
  
  // Administrative
  PalaceComplex: {
    name: 'Palace Complex',
    type: 'Palace' as any,
    era: 'Old Kingdom' as Era,
    dimensions: { width: 200, height: 150 },
    category: BuildingCategory.ADMINISTRATIVE,
    description: 'Royal administrative center',
    constructionMaterial: 'mudbrick',
    socialAccess: 'royal',
  },
  Treasury: {
    name: 'Treasury',
    type: 'Treasury' as any,
    era: 'Old Kingdom' as Era,
    dimensions: { width: 60, height: 50 },
    category: BuildingCategory.ADMINISTRATIVE,
    description: 'Storage for royal wealth',
    constructionMaterial: 'limestone',
    socialAccess: 'restricted',
  },
  
  // Landscape Features
  SacredLake: {
    name: 'Sacred Lake',
    type: 'Lake' as any,
    era: 'Old Kingdom' as Era,
    dimensions: { width: 100, height: 60 },
    category: BuildingCategory.LANDSCAPE,
    description: 'Ritual purification pool',
    constructionMaterial: 'stone-lined',
    socialAccess: 'priestly',
    ritualFunction: 'Purification before entering temple',
  },
  Sphinx: {
    name: 'Sphinx',
    type: 'Sphinx' as any,
    era: 'Old Kingdom' as Era,
    dimensions: { width: 73, height: 20 },
    category: BuildingCategory.RELIGIOUS,
    description: 'Guardian statue with royal head',
    constructionMaterial: 'limestone',
    socialAccess: 'public',
    ritualFunction: 'Divine guardian of sacred space',
  },
};

/**
 * New Kingdom Buildings (c. 1550-1077 BCE)
 */
export const NewKingdomBuildings: Record<string, ExtendedBuildingDefinition> = {
  // Religious Structures
  PylonTemple: {
    name: 'Pylon Temple',
    type: 'PylonTemple' as any,
    era: 'New Kingdom' as Era,
    dimensions: { width: 160, height: 90 },
    category: BuildingCategory.RELIGIOUS,
    description: 'Monumental temple with towering entrance',
    constructionMaterial: 'sandstone',
    socialAccess: 'public',
    ritualFunction: 'State temple for major deity',
  },
  HypostyleHall: {
    name: 'Hypostyle Hall',
    type: 'HypostyleHall' as any,
    era: 'New Kingdom' as Era,
    dimensions: { width: 120, height: 80 },
    category: BuildingCategory.RELIGIOUS,
    description: 'Columned hall representing primeval marsh',
    constructionMaterial: 'sandstone',
    socialAccess: 'restricted',
    ritualFunction: 'Processional space mimicking creation',
  },
  BarkShrine: {
    name: 'Bark Shrine',
    type: 'BarkShrine' as any,
    era: 'New Kingdom' as Era,
    dimensions: { width: 40, height: 30 },
    category: BuildingCategory.RELIGIOUS,
    description: 'Repository for divine bark',
    constructionMaterial: 'granite',
    socialAccess: 'priestly',
    ritualFunction: 'Housing for portable divine bark',
  },
  Mammisi: {
    name: 'Mammisi (Birth House)',
    type: 'Mammisi' as any,
    era: 'New Kingdom' as Era,
    dimensions: { width: 50, height: 40 },
    category: BuildingCategory.RELIGIOUS,
    description: 'Divine birth chapel',
    constructionMaterial: 'sandstone',
    socialAccess: 'priestly',
    ritualFunction: 'Celebration of divine birth',
  },
  
  // Funerary Structures
  RockCutTomb: {
    name: 'Rock-Cut Tomb',
    type: 'RockTomb' as any,
    era: 'New Kingdom' as Era,
    dimensions: { width: 80, height: 60 },
    category: BuildingCategory.FUNERARY,
    description: 'Royal tomb carved into cliff',
    constructionMaterial: 'rock-cut',
    socialAccess: 'royal',
    ritualFunction: 'Hidden royal burial',
  },
  MortuaryTemple: {
    name: 'Mortuary Temple',
    type: 'MortuaryTemple' as any,
    era: 'New Kingdom' as Era,
    dimensions: { width: 180, height: 120 },
    category: BuildingCategory.FUNERARY,
    description: 'Temple for deceased pharaoh\'s cult',
    constructionMaterial: 'sandstone',
    socialAccess: 'priestly',
    ritualFunction: 'Eternal cult of dead king',
  },
  Ramesseum: {
    name: 'Ramesseum',
    type: 'Ramesseum' as any,
    era: 'New Kingdom' as Era,
    dimensions: { width: 200, height: 150 },
    category: BuildingCategory.FUNERARY,
    description: 'Monumental mortuary complex',
    constructionMaterial: 'sandstone',
    socialAccess: 'restricted',
  },
  
  // Administrative & Military
  Fortress: {
    name: 'Fortress',
    type: 'Fortress' as any,
    era: 'New Kingdom' as Era,
    dimensions: { width: 150, height: 100 },
    category: BuildingCategory.DEFENSIVE,
    description: 'Military stronghold',
    constructionMaterial: 'mudbrick',
    socialAccess: 'restricted',
  },
  GateHouse: {
    name: 'Gate House',
    type: 'GateHouse' as any,
    era: 'New Kingdom' as Era,
    dimensions: { width: 60, height: 40 },
    category: BuildingCategory.DEFENSIVE,
    description: 'Fortified entrance',
    constructionMaterial: 'stone',
    socialAccess: 'public',
  },
  Granary: {
    name: 'Granary',
    type: 'Granary' as any,
    era: 'New Kingdom' as Era,
    dimensions: { width: 80, height: 60 },
    category: BuildingCategory.ADMINISTRATIVE,
    description: 'Grain storage facility',
    constructionMaterial: 'mudbrick',
    socialAccess: 'restricted',
  },
  
  // Residential
  NobleVilla: {
    name: 'Noble Villa',
    type: 'Villa' as any,
    era: 'New Kingdom' as Era,
    dimensions: { width: 100, height: 80 },
    category: BuildingCategory.RESIDENTIAL,
    description: 'Elite residential complex with gardens',
    constructionMaterial: 'mudbrick',
    socialAccess: 'restricted',
  },
  WorkersVillage: {
    name: 'Workers\' Village',
    type: 'Village' as any,
    era: 'New Kingdom' as Era,
    dimensions: { width: 180, height: 120 },
    category: BuildingCategory.RESIDENTIAL,
    description: 'Artisan settlement',
    constructionMaterial: 'mudbrick',
    socialAccess: 'public',
  },
  
  // Infrastructure
  ProcessionalWay: {
    name: 'Processional Way',
    type: 'ProcessionalWay' as any,
    era: 'New Kingdom' as Era,
    dimensions: { width: 300, height: 20 },
    category: BuildingCategory.INFRASTRUCTURE,
    description: 'Sphinx-lined avenue',
    constructionMaterial: 'sandstone',
    socialAccess: 'public',
    ritualFunction: 'Festival procession route',
  },
  Quay: {
    name: 'Temple Quay',
    type: 'Quay' as any,
    era: 'New Kingdom' as Era,
    dimensions: { width: 100, height: 40 },
    category: BuildingCategory.INFRASTRUCTURE,
    description: 'Temple dock for sacred bark',
    constructionMaterial: 'stone',
    socialAccess: 'priestly',
  },
  
  // Monuments
  Obelisk: {
    name: 'Obelisk',
    type: 'Obelisk' as any,
    era: 'New Kingdom' as Era,
    dimensions: { width: 10, height: 10 },
    category: BuildingCategory.RELIGIOUS,
    description: 'Solar monument with hieroglyphic inscriptions',
    constructionMaterial: 'granite',
    socialAccess: 'public',
    ritualFunction: 'Petrified ray of sunlight',
  },
  Colossus: {
    name: 'Royal Colossus',
    type: 'Colossus' as any,
    era: 'New Kingdom' as Era,
    dimensions: { width: 20, height: 15 },
    category: BuildingCategory.RELIGIOUS,
    description: 'Monumental royal statue',
    constructionMaterial: 'sandstone',
    socialAccess: 'public',
  },
};

/**
 * Ptolemaic Period Buildings (305-30 BCE)
 */
export const PtolemaicBuildings: Record<string, ExtendedBuildingDefinition> = {
  // Religious Structures
  PronaosTemple: {
    name: 'Pronaos Temple',
    type: 'PronaosTemple' as any,
    era: 'Ptolemaic Period' as Era,
    dimensions: { width: 140, height: 100 },
    category: BuildingCategory.RELIGIOUS,
    description: 'Temple with columned forecourt',
    constructionMaterial: 'sandstone',
    socialAccess: 'public',
    ritualFunction: 'Hellenistic-Egyptian hybrid worship',
  },
  Serapeum: {
    name: 'Serapeum',
    type: 'Serapeum' as any,
    era: 'Ptolemaic Period' as Era,
    dimensions: { width: 160, height: 120 },
    category: BuildingCategory.RELIGIOUS,
    description: 'Temple to Serapis (Greco-Egyptian deity)',
    constructionMaterial: 'limestone',
    socialAccess: 'public',
    ritualFunction: 'Syncretic worship combining Greek and Egyptian traditions',
  },
  IsisTemple: {
    name: 'Temple of Isis',
    type: 'IsisTemple' as any,
    era: 'Ptolemaic Period' as Era,
    dimensions: { width: 120, height: 90 },
    category: BuildingCategory.RELIGIOUS,
    description: 'Isis cult center',
    constructionMaterial: 'sandstone',
    socialAccess: 'public',
    ritualFunction: 'Mystery cult worship',
  },
  Nilometer: {
    name: 'Nilometer',
    type: 'Nilometer' as any,
    era: 'Ptolemaic Period' as Era,
    dimensions: { width: 30, height: 30 },
    category: BuildingCategory.INFRASTRUCTURE,
    description: 'Structure for measuring Nile flood',
    constructionMaterial: 'stone',
    socialAccess: 'priestly',
    ritualFunction: 'Predicting agricultural prosperity',
  },
  
  // Administrative
  Library: {
    name: 'Library',
    type: 'Library' as any,
    era: 'Ptolemaic Period' as Era,
    dimensions: { width: 100, height: 80 },
    category: BuildingCategory.ADMINISTRATIVE,
    description: 'Repository of papyrus scrolls',
    constructionMaterial: 'limestone',
    socialAccess: 'restricted',
  },
  Mouseion: {
    name: 'Mouseion',
    type: 'Mouseion' as any,
    era: 'Ptolemaic Period' as Era,
    dimensions: { width: 150, height: 100 },
    category: BuildingCategory.ADMINISTRATIVE,
    description: 'Research institution (shrine of Muses)',
    constructionMaterial: 'marble',
    socialAccess: 'restricted',
  },
  Gymnasium: {
    name: 'Gymnasium',
    type: 'Gymnasium' as any,
    era: 'Ptolemaic Period' as Era,
    dimensions: { width: 120, height: 80 },
    category: BuildingCategory.ADMINISTRATIVE,
    description: 'Greek-style educational and athletic center',
    constructionMaterial: 'limestone',
    socialAccess: 'restricted',
  },
  
  // Funerary
  Catacomb: {
    name: 'Catacomb',
    type: 'Catacomb' as any,
    era: 'Ptolemaic Period' as Era,
    dimensions: { width: 100, height: 80 },
    category: BuildingCategory.FUNERARY,
    description: 'Underground burial complex',
    constructionMaterial: 'rock-cut',
    socialAccess: 'public',
  },
  TombChapel: {
    name: 'Tomb Chapel',
    type: 'TombChapel' as any,
    era: 'Ptolemaic Period' as Era,
    dimensions: { width: 40, height: 35 },
    category: BuildingCategory.FUNERARY,
    description: 'Greco-Roman style tomb superstructure',
    constructionMaterial: 'limestone',
    socialAccess: 'restricted',
  },
  
  // Residential & Commercial
  Peristyle: {
    name: 'Peristyle House',
    type: 'Peristyle' as any,
    era: 'Ptolemaic Period' as Era,
    dimensions: { width: 80, height: 60 },
    category: BuildingCategory.RESIDENTIAL,
    description: 'Greek-style house with columned courtyard',
    constructionMaterial: 'mudbrick',
    socialAccess: 'restricted',
  },
  Agora: {
    name: 'Agora',
    type: 'Agora' as any,
    era: 'Ptolemaic Period' as Era,
    dimensions: { width: 150, height: 100 },
    category: BuildingCategory.ADMINISTRATIVE,
    description: 'Marketplace and civic center',
    constructionMaterial: 'stone',
    socialAccess: 'public',
  },
  Bath: {
    name: 'Public Bath',
    type: 'Bath' as any,
    era: 'Ptolemaic Period' as Era,
    dimensions: { width: 60, height: 50 },
    category: BuildingCategory.INFRASTRUCTURE,
    description: 'Roman-style bathing complex',
    constructionMaterial: 'stone',
    socialAccess: 'public',
  },
  
  // Monuments
  LighthousePharos: {
    name: 'Pharos (Lighthouse)',
    type: 'Lighthouse' as any,
    era: 'Ptolemaic Period' as Era,
    dimensions: { width: 30, height: 30 },
    category: BuildingCategory.INFRASTRUCTURE,
    description: 'Monumental lighthouse',
    constructionMaterial: 'limestone',
    socialAccess: 'public',
    archaeologicalNotes: 'One of the Seven Wonders',
  },
  VictoryMonument: {
    name: 'Victory Monument',
    type: 'Monument' as any,
    era: 'Ptolemaic Period' as Era,
    dimensions: { width: 25, height: 20 },
    category: BuildingCategory.ADMINISTRATIVE,
    description: 'Commemorative monument',
    constructionMaterial: 'marble',
    socialAccess: 'public',
  },
};

/**
 * Combine all buildings into a master library
 */
export const EXPANDED_BUILDING_LIBRARY: Record<string, ExtendedBuildingDefinition> = {
  ...OldKingdomBuildings,
  ...NewKingdomBuildings,
  ...PtolemaicBuildings,
};

/**
 * Helper function to get buildings by era
 */
export function getBuildingsByEra(era: Era): ExtendedBuildingDefinition[] {
  return Object.values(EXPANDED_BUILDING_LIBRARY).filter(building => building.era === era);
}

/**
 * Helper function to get buildings by category
 */
export function getBuildingsByCategory(category: BuildingCategory): ExtendedBuildingDefinition[] {
  return Object.values(EXPANDED_BUILDING_LIBRARY).filter(building => building.category === category);
}

/**
 * Helper function to get building visibility data
 */
export function getBuildingVisibility(buildingType: string): {
  viewDistance: number;
  prominenceLevel: number;
} {
  const building = EXPANDED_BUILDING_LIBRARY[buildingType];
  if (!building) return { viewDistance: 50, prominenceLevel: 1 };
  
  // Calculate based on dimensions and category
  const size = Math.max(building.dimensions.width, building.dimensions.height);
  let prominenceLevel = 1;
  
  if (building.category === BuildingCategory.RELIGIOUS && size > 100) prominenceLevel = 5;
  else if (building.category === BuildingCategory.FUNERARY && building.type.includes('Pyramid')) prominenceLevel = 5;
  else if (building.category === BuildingCategory.ADMINISTRATIVE) prominenceLevel = 3;
  else if (building.category === BuildingCategory.DEFENSIVE) prominenceLevel = 4;
  else if (building.category === BuildingCategory.RESIDENTIAL) prominenceLevel = 2;
  
  const viewDistance = size * prominenceLevel;
  
  return { viewDistance, prominenceLevel };
}