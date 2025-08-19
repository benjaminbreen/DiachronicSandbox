import React, { createContext, useContext, useReducer, Dispatch, PropsWithChildren } from 'react';
import { AppState, Era, BuildingInstance, Tool, Point, BuildingType, ViewMode } from '../types';

type Action =
  | { type: 'SET_ERA'; payload: Era }
  | { type: 'SET_ACTIVE_TOOL'; payload: Tool }
  | { type: 'ADD_BUILDING'; payload: { type: BuildingType; position: Point } }
  | { type: 'MOVE_BUILDING'; payload: { id: string; position: Point } }
  | { type: 'DELETE_BUILDING'; payload: string }
  | { type: 'SELECT_BUILDING'; payload: string | null }
  | { type: 'SET_VIEWER'; payload: { position: Point; targetId: string | null } }
  | { type: 'CLEAR_VIEWER' }
  | { type: 'SET_LINE_OF_SIGHT'; payload: { isObstructed: boolean; obstructingBuildingId: string | null } }
  | { type: 'SET_DRAGGING_ID'; payload: string | null }
  | { type: 'SET_ROTATING_ID'; payload: string | null }
  | { type: 'ROTATE_BUILDING'; payload: { id: string; rotation: number } }
  | { type: 'SET_VIEW_MODE'; payload: ViewMode }
  | { type: 'OPEN_GEMINI_MODAL'; payload: string }
  | { type: 'CLOSE_GEMINI_MODAL' }
  | { type: 'SET_GEMINI_LOADING'; payload: boolean }
  | { type: 'SET_GEMINI_RESPONSE'; payload: string | null };

const initialState: AppState = {
  currentEra: 'Old Kingdom',
  buildings: [],
  viewer: null,
  activeTool: 'build',
  selectedBuildingId: null,
  lineOfSight: null,
  draggingBuildingId: null,
  rotatingBuildingId: null,
  viewMode: '2d',
  isGeminiModalOpen: false,
  geminiIsLoading: false,
  geminiResponse: null,
  geminiQueryBuildingId: null,
};

function appStateReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_ERA':
      return { ...state, currentEra: action.payload, viewer: null, lineOfSight: null, selectedBuildingId: null };
    case 'SET_ACTIVE_TOOL':
      return { ...state, activeTool: action.payload, selectedBuildingId: null, viewer: null, lineOfSight: null };
    case 'ADD_BUILDING':
      const newBuilding: BuildingInstance = {
        id: crypto.randomUUID(),
        type: action.payload.type,
        position: action.payload.position,
        rotation: 0,
      };
      return { ...state, buildings: [...state.buildings, newBuilding] };
    case 'MOVE_BUILDING':
      return {
        ...state,
        buildings: state.buildings.map((b) =>
          b.id === action.payload.id ? { ...b, position: action.payload.position } : b
        ),
      };
    case 'ROTATE_BUILDING':
        return {
            ...state,
            buildings: state.buildings.map((b) =>
              b.id === action.payload.id ? { ...b, rotation: action.payload.rotation } : b
            ),
        };
    case 'DELETE_BUILDING':
      return {
        ...state,
        buildings: state.buildings.filter((b) => b.id !== action.payload),
        selectedBuildingId: state.selectedBuildingId === action.payload ? null : state.selectedBuildingId,
      };
    case 'SELECT_BUILDING':
        const newSelectedId = state.selectedBuildingId === action.payload ? null : action.payload;
        return { ...state, selectedBuildingId: newSelectedId };
    case 'SET_VIEWER':
      if (!state.viewer) {
        return { ...state, viewer: { position: action.payload.position, targetId: null } };
      }
      return { ...state, viewer: { ...state.viewer, targetId: action.payload.targetId } };
    case 'CLEAR_VIEWER':
      return { ...state, viewer: null, lineOfSight: null };
    case 'SET_LINE_OF_SIGHT':
      return { ...state, lineOfSight: action.payload };
    case 'SET_DRAGGING_ID':
        return { ...state, draggingBuildingId: action.payload };
    case 'SET_ROTATING_ID':
        return { ...state, rotatingBuildingId: action.payload };
    case 'SET_VIEW_MODE':
        return { ...state, viewMode: action.payload, selectedBuildingId: null, viewer: null, lineOfSight: null };
    case 'OPEN_GEMINI_MODAL':
        return { ...state, isGeminiModalOpen: true, geminiQueryBuildingId: action.payload, geminiResponse: null };
    case 'CLOSE_GEMINI_MODAL':
        return { ...state, isGeminiModalOpen: false, geminiQueryBuildingId: null, geminiIsLoading: false, geminiResponse: null };
    case 'SET_GEMINI_LOADING':
        return { ...state, geminiIsLoading: action.payload };
    case 'SET_GEMINI_RESPONSE':
        return { ...state, geminiResponse: action.payload, geminiIsLoading: false };
    default:
      return state;
  }
}

const AppStateContext = createContext<{ state: AppState; dispatch: Dispatch<Action> } | undefined>(undefined);

export function AppStateProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(appStateReducer, initialState);

  return (
    <AppStateContext.Provider value={{ state, dispatch }}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within a AppStateProvider');
  }
  return context;
}