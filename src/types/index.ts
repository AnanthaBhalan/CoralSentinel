export type ViewMode = 'dashboard' | 'diver-hud' | 'verification';

export interface AppState {
  currentView: ViewMode;
  selectedZone: string | null;
  activeMission: any;
  inspectionData: any;
}

export interface DiverHUDState {
  heading: number;
  depth: number;
  waterTemp: number;
  visibility: number;
  targetDistance: number;
  missionTimer: number;
  selectedHotspot: string | null;
}
