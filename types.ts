export interface Point {
  x: number;
  y: number;
}

export type Era = "Old Kingdom" | "New Kingdom" | "Ptolemaic Period";

export type BuildingType = 'Mastaba' | 'Pyramid' | 'ValleyTemple' | 'Causeway' | 'PylonTemple' | 'Chapel';

export type Tool = 'build' | 'view';

export type ViewMode = '2d' | '3d';

export interface BuildingDefinition {
  name: string;
  type: BuildingType;
  era: Era;
  dimensions: { width: number; height: number };
}

export interface BuildingInstance {
  id: string;
  type: BuildingType;
  position: { x: number; y: number };
  rotation: number; // Added for rotation feature
}

export interface Viewer {
  position: { x: number; y: number };
  targetId: string | null;
}

export interface LineOfSightResult {
  isObstructed: boolean;
  obstructingBuildingId: string | null;
}

export interface AppState {
  currentEra: Era;
  buildings: BuildingInstance[];
  viewer: Viewer | null;
  activeTool: Tool;
  selectedBuildingId: string | null;
  lineOfSight: LineOfSightResult | null;
  draggingBuildingId: string | null;
  rotatingBuildingId: string | null;
  viewMode: ViewMode;
  // State for Gemini Modal
  isGeminiModalOpen: boolean;
  geminiIsLoading: boolean;
  geminiResponse: string | null;
  geminiQueryBuildingId: string | null;
}