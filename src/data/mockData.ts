export interface ReefZone {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  bleachingRisk: number;
  sst: number;
  salinity: number;
  chlorophyll: number;
  visibility: number;
  status: 'normal' | 'warning' | 'critical';
  lastUpdated: string;
}

export interface CoralHotspot {
  id: string;
  zoneId: string;
  species: string;
  predictedRisk: 'low' | 'moderate' | 'high';
  observedCondition?: 'healthy' | 'stressed' | 'bleached';
  x: number;
  y: number;
  z: number;
  notes?: string;
}

export interface Mission {
  id: string;
  zoneId: string;
  status: 'pending' | 'active' | 'completed';
  diverName: string;
  startTime: string;
  endTime?: string;
  depth: number;
  priority: 'low' | 'medium' | 'high';
  visibility: number;
  waypoints: number;
  hotspotsInspected: number;
}

export interface VerificationLog {
  id: string;
  missionId: string;
  zoneId: string;
  predictedRisk: number;
  observedRisk: number;
  confidence: number;
  validation: 'confirmed' | 'partial' | 'mismatch';
  timestamp: string;
  recommendations: string[];
}

export const reefZones: ReefZone[] = [
  {
    id: 'zone-1',
    name: 'Gulf of Mannar Sector A',
    latitude: 9.23,
    longitude: 79.12,
    bleachingRisk: 87,
    sst: 30.2,
    salinity: 34.5,
    chlorophyll: 0.8,
    visibility: 12,
    status: 'critical',
    lastUpdated: '2025-04-13T14:30:00Z'
  },
  {
    id: 'zone-2',
    name: 'Reef Patch 7',
    latitude: 9.18,
    longitude: 79.08,
    bleachingRisk: 45,
    sst: 29.1,
    salinity: 35.1,
    chlorophyll: 0.6,
    visibility: 18,
    status: 'warning',
    lastUpdated: '2025-04-13T14:25:00Z'
  },
  {
    id: 'zone-3',
    name: 'Shallow Ridge East',
    latitude: 9.25,
    longitude: 79.15,
    bleachingRisk: 23,
    sst: 28.4,
    salinity: 34.8,
    chlorophyll: 0.4,
    visibility: 25,
    status: 'normal',
    lastUpdated: '2025-04-13T14:20:00Z'
  },
  {
    id: 'zone-4',
    name: 'Coral Gardens North',
    latitude: 9.30,
    longitude: 79.20,
    bleachingRisk: 72,
    sst: 29.8,
    salinity: 34.2,
    chlorophyll: 0.9,
    visibility: 10,
    status: 'critical',
    lastUpdated: '2025-04-13T14:35:00Z'
  },
  {
    id: 'zone-5',
    name: 'Deep Channel West',
    latitude: 9.15,
    longitude: 79.05,
    bleachingRisk: 34,
    sst: 28.7,
    salinity: 35.3,
    chlorophyll: 0.5,
    visibility: 20,
    status: 'normal',
    lastUpdated: '2025-04-13T14:15:00Z'
  },
  {
    id: 'zone-6',
    name: 'Barrier Reef South',
    latitude: 9.10,
    longitude: 79.00,
    bleachingRisk: 91,
    sst: 30.5,
    salinity: 34.0,
    chlorophyll: 1.1,
    visibility: 8,
    status: 'critical',
    lastUpdated: '2025-04-13T14:40:00Z'
  }
];

export const coralHotspots: CoralHotspot[] = [
  {
    id: 'hotspot-1',
    zoneId: 'zone-1',
    species: 'Acropora',
    predictedRisk: 'high',
    x: 150,
    y: 200,
    z: -8
  },
  {
    id: 'hotspot-2',
    zoneId: 'zone-1',
    species: 'Porites',
    predictedRisk: 'moderate',
    x: 300,
    y: 150,
    z: -6
  },
  {
    id: 'hotspot-3',
    zoneId: 'zone-1',
    species: 'Montipora',
    predictedRisk: 'high',
    x: 450,
    y: 300,
    z: -10
  },
  {
    id: 'hotspot-4',
    zoneId: 'zone-4',
    species: 'Pocillopora',
    predictedRisk: 'high',
    x: 200,
    y: 250,
    z: -7
  },
  {
    id: 'hotspot-5',
    zoneId: 'zone-4',
    species: 'Fungia',
    predictedRisk: 'moderate',
    x: 350,
    y: 180,
    z: -5
  }
];

export const activeMissions: Mission[] = [
  {
    id: 'mission-1',
    zoneId: 'zone-2',
    status: 'active',
    diverName: 'Dr. Sarah Chen',
    startTime: '2025-04-13T10:00:00Z',
    depth: 15,
    priority: 'medium',
    visibility: 18,
    waypoints: 4,
    hotspotsInspected: 2
  }
];

export const verificationLogs: VerificationLog[] = [
  {
    id: 'verify-1',
    missionId: 'mission-1',
    zoneId: 'zone-2',
    predictedRisk: 45,
    observedRisk: 52,
    confidence: 78,
    validation: 'partial',
    timestamp: '2025-04-13T11:30:00Z',
    recommendations: ['Increase monitoring frequency', 'Check for localized pollution sources']
  }
];

export const speciesAlerts = [
  { species: 'Acropora', threatLevel: 'critical', population: 'declining' },
  { species: 'Porites', threatLevel: 'moderate', population: 'stable' },
  { species: 'Montipora', threatLevel: 'high', population: 'declining' },
  { species: 'Pocillopora', threatLevel: 'moderate', population: 'stable' },
  { species: 'Fungia', threatLevel: 'low', population: 'stable' }
];

export interface MLPrediction {
  zoneId: string;
  zoneName: string;
  bleachingRisk: number;
  forecastHorizonDays: number;
  confidenceScore: number;
  status: 'low' | 'moderate' | 'high' | 'critical';
  inputSignals: {
    sst: { value: number; trend: 'up' | 'down' | 'stable'; status: 'normal' | 'elevated' | 'critical' };
    dhw: { value: number; trend: 'up' | 'down' | 'stable'; status: 'normal' | 'elevated' | 'critical' };
    salinity: { value: number; trend: 'up' | 'down' | 'stable'; status: 'normal' | 'elevated' | 'critical' };
    chlorophyll: { value: number; trend: 'up' | 'down' | 'stable'; status: 'normal' | 'elevated' | 'critical' };
    currentStress: { value: number; trend: 'up' | 'down' | 'stable'; status: 'normal' | 'elevated' | 'critical' };
    visibility: { value: number; trend: 'up' | 'down' | 'stable'; status: 'normal' | 'elevated' | 'critical' };
  };
  featureImportance: Array<{
    name: string;
    contribution: number;
  }>;
  forecastSeries: Array<{
    date: string;
    historicalStress?: number;
    predictedRisk?: number;
    lowerBound?: number;
    upperBound?: number;
  }>;
  recommendation: string;
  dataCompleteness: number;
  signalAgreement: number;
  anomalyLevel: number;
}

export const mlPredictions: MLPrediction[] = [
  {
    zoneId: 'zone-1',
    zoneName: 'Gulf of Mannar Sector A',
    bleachingRisk: 87,
    forecastHorizonDays: 30,
    confidenceScore: 0.81,
    status: 'critical',
    inputSignals: {
      sst: { value: 30.2, trend: 'up', status: 'critical' },
      dhw: { value: 8.4, trend: 'up', status: 'critical' },
      salinity: { value: 34.5, trend: 'down', status: 'elevated' },
      chlorophyll: { value: 0.8, trend: 'up', status: 'elevated' },
      currentStress: { value: 0.7, trend: 'up', status: 'elevated' },
      visibility: { value: 12, trend: 'down', status: 'critical' }
    },
    featureImportance: [
      { name: 'SST anomaly', contribution: 34 },
      { name: 'Degree Heating Weeks', contribution: 27 },
      { name: 'Chlorophyll spike', contribution: 14 },
      { name: 'Salinity stress', contribution: 11 },
      { name: 'Current instability', contribution: 8 },
      { name: 'Other factors', contribution: 6 }
    ],
    forecastSeries: [
      { date: '2025-03-14', historicalStress: 45 },
      { date: '2025-03-19', historicalStress: 52 },
      { date: '2025-03-24', historicalStress: 58 },
      { date: '2025-03-29', historicalStress: 65 },
      { date: '2025-04-03', historicalStress: 72 },
      { date: '2025-04-08', historicalStress: 78 },
      { date: '2025-04-13', historicalStress: 82 },
      { date: '2025-04-18', predictedRisk: 85, lowerBound: 78, upperBound: 92 },
      { date: '2025-04-23', predictedRisk: 87, lowerBound: 79, upperBound: 95 },
      { date: '2025-04-28', predictedRisk: 89, lowerBound: 80, upperBound: 98 },
      { date: '2025-05-03', predictedRisk: 91, lowerBound: 82, upperBound: 100 },
      { date: '2025-05-08', predictedRisk: 93, lowerBound: 84, upperBound: 100 },
      { date: '2025-05-13', predictedRisk: 94, lowerBound: 85, upperBound: 100 }
    ],
    recommendation: 'Inspect within 48 hours. Prioritize shallow Acropora clusters. Expect low underwater visibility. Prepare for targeted reef verification mission.',
    dataCompleteness: 94,
    signalAgreement: 87,
    anomalyLevel: 0.23
  },
  {
    zoneId: 'zone-2',
    zoneName: 'Reef Patch 7',
    bleachingRisk: 45,
    forecastHorizonDays: 30,
    confidenceScore: 0.72,
    status: 'moderate',
    inputSignals: {
      sst: { value: 29.1, trend: 'stable', status: 'elevated' },
      dhw: { value: 4.2, trend: 'stable', status: 'elevated' },
      salinity: { value: 35.1, trend: 'stable', status: 'normal' },
      chlorophyll: { value: 0.6, trend: 'down', status: 'normal' },
      currentStress: { value: 0.3, trend: 'stable', status: 'normal' },
      visibility: { value: 18, trend: 'stable', status: 'normal' }
    },
    featureImportance: [
      { name: 'SST anomaly', contribution: 28 },
      { name: 'Degree Heating Weeks', contribution: 22 },
      { name: 'Chlorophyll levels', contribution: 18 },
      { name: 'Current patterns', contribution: 15 },
      { name: 'Salinity variation', contribution: 10 },
      { name: 'Other factors', contribution: 7 }
    ],
    forecastSeries: [
      { date: '2025-03-14', historicalStress: 35 },
      { date: '2025-03-19', historicalStress: 37 },
      { date: '2025-03-24', historicalStress: 39 },
      { date: '2025-03-29', historicalStress: 41 },
      { date: '2025-04-03', historicalStress: 42 },
      { date: '2025-04-08', historicalStress: 43 },
      { date: '2025-04-13', historicalStress: 44 },
      { date: '2025-04-18', predictedRisk: 46, lowerBound: 40, upperBound: 52 },
      { date: '2025-04-23', predictedRisk: 47, lowerBound: 41, upperBound: 53 },
      { date: '2025-04-28', predictedRisk: 48, lowerBound: 42, upperBound: 54 },
      { date: '2025-05-03', predictedRisk: 49, lowerBound: 43, upperBound: 55 },
      { date: '2025-05-08', predictedRisk: 50, lowerBound: 44, upperBound: 56 },
      { date: '2025-05-13', predictedRisk: 51, lowerBound: 45, upperBound: 57 }
    ],
    recommendation: 'Schedule inspection within 7 days. Monitor temperature trends. Standard verification protocol recommended.',
    dataCompleteness: 88,
    signalAgreement: 72,
    anomalyLevel: 0.15
  },
  {
    zoneId: 'zone-3',
    zoneName: 'Shallow Ridge East',
    bleachingRisk: 23,
    forecastHorizonDays: 30,
    confidenceScore: 0.89,
    status: 'low',
    inputSignals: {
      sst: { value: 28.4, trend: 'down', status: 'normal' },
      dhw: { value: 2.1, trend: 'down', status: 'normal' },
      salinity: { value: 34.8, trend: 'stable', status: 'normal' },
      chlorophyll: { value: 0.4, trend: 'stable', status: 'normal' },
      currentStress: { value: 0.2, trend: 'down', status: 'normal' },
      visibility: { value: 25, trend: 'up', status: 'normal' }
    },
    featureImportance: [
      { name: 'SST anomaly', contribution: 20 },
      { name: 'Degree Heating Weeks', contribution: 18 },
      { name: 'Current patterns', contribution: 22 },
      { name: 'Salinity variation', contribution: 15 },
      { name: 'Chlorophyll levels', contribution: 17 },
      { name: 'Other factors', contribution: 8 }
    ],
    forecastSeries: [
      { date: '2025-03-14', historicalStress: 25 },
      { date: '2025-03-19', historicalStress: 24 },
      { date: '2025-03-24', historicalStress: 24 },
      { date: '2025-03-29', historicalStress: 23 },
      { date: '2025-04-03', historicalStress: 23 },
      { date: '2025-04-08', historicalStress: 23 },
      { date: '2025-04-13', historicalStress: 23 },
      { date: '2025-04-18', predictedRisk: 22, lowerBound: 18, upperBound: 26 },
      { date: '2025-04-23', predictedRisk: 22, lowerBound: 17, upperBound: 27 },
      { date: '2025-04-28', predictedRisk: 21, lowerBound: 16, upperBound: 26 },
      { date: '2025-05-03', predictedRisk: 21, lowerBound: 15, upperBound: 27 },
      { date: '2025-05-08', predictedRisk: 20, lowerBound: 14, upperBound: 26 },
      { date: '2025-05-13', predictedRisk: 20, lowerBound: 13, upperBound: 27 }
    ],
    recommendation: 'Continue routine monitoring. No immediate action required. Maintain standard observation schedule.',
    dataCompleteness: 96,
    signalAgreement: 91,
    anomalyLevel: 0.08
  },
  {
    zoneId: 'zone-4',
    zoneName: 'Coral Gardens North',
    bleachingRisk: 72,
    forecastHorizonDays: 30,
    confidenceScore: 0.76,
    status: 'high',
    inputSignals: {
      sst: { value: 29.8, trend: 'up', status: 'critical' },
      dhw: { value: 6.8, trend: 'up', status: 'elevated' },
      salinity: { value: 34.2, trend: 'down', status: 'elevated' },
      chlorophyll: { value: 0.9, trend: 'up', status: 'critical' },
      currentStress: { value: 0.6, trend: 'up', status: 'elevated' },
      visibility: { value: 10, trend: 'down', status: 'critical' }
    },
    featureImportance: [
      { name: 'SST anomaly', contribution: 31 },
      { name: 'Degree Heating Weeks', contribution: 25 },
      { name: 'Chlorophyll spike', contribution: 16 },
      { name: 'Visibility reduction', contribution: 12 },
      { name: 'Current instability', contribution: 9 },
      { name: 'Other factors', contribution: 7 }
    ],
    forecastSeries: [
      { date: '2025-03-14', historicalStress: 55 },
      { date: '2025-03-19', historicalStress: 58 },
      { date: '2025-03-24', historicalStress: 62 },
      { date: '2025-03-29', historicalStress: 65 },
      { date: '2025-04-03', historicalStress: 68 },
      { date: '2025-04-08', historicalStress: 70 },
      { date: '2025-04-13', historicalStress: 71 },
      { date: '2025-04-18', predictedRisk: 73, lowerBound: 66, upperBound: 80 },
      { date: '2025-04-23', predictedRisk: 75, lowerBound: 67, upperBound: 83 },
      { date: '2025-04-28', predictedRisk: 77, lowerBound: 68, upperBound: 86 },
      { date: '2025-05-03', predictedRisk: 79, lowerBound: 69, upperBound: 89 },
      { date: '2025-05-08', predictedRisk: 81, lowerBound: 70, upperBound: 92 },
      { date: '2025-05-13', predictedRisk: 83, lowerBound: 71, upperBound: 95 }
    ],
    recommendation: 'Inspect within 72 hours. Focus on deeper reef sections. Prepare for reduced visibility conditions. Priority monitoring recommended.',
    dataCompleteness: 91,
    signalAgreement: 78,
    anomalyLevel: 0.19
  },
  {
    zoneId: 'zone-5',
    zoneName: 'Deep Channel West',
    bleachingRisk: 34,
    forecastHorizonDays: 30,
    confidenceScore: 0.84,
    status: 'low',
    inputSignals: {
      sst: { value: 28.7, trend: 'stable', status: 'normal' },
      dhw: { value: 3.2, trend: 'stable', status: 'normal' },
      salinity: { value: 35.3, trend: 'up', status: 'normal' },
      chlorophyll: { value: 0.5, trend: 'stable', status: 'normal' },
      currentStress: { value: 0.4, trend: 'down', status: 'normal' },
      visibility: { value: 20, trend: 'up', status: 'normal' }
    },
    featureImportance: [
      { name: 'SST anomaly', contribution: 22 },
      { name: 'Degree Heating Weeks', contribution: 20 },
      { name: 'Current patterns', contribution: 19 },
      { name: 'Salinity variation', contribution: 16 },
      { name: 'Chlorophyll levels', contribution: 15 },
      { name: 'Other factors', contribution: 8 }
    ],
    forecastSeries: [
      { date: '2025-03-14', historicalStress: 32 },
      { date: '2025-03-19', historicalStress: 33 },
      { date: '2025-03-24', historicalStress: 33 },
      { date: '2025-03-29', historicalStress: 34 },
      { date: '2025-04-03', historicalStress: 34 },
      { date: '2025-04-08', historicalStress: 34 },
      { date: '2025-04-13', historicalStress: 34 },
      { date: '2025-04-18', predictedRisk: 35, lowerBound: 30, upperBound: 40 },
      { date: '2025-04-23', predictedRisk: 35, lowerBound: 29, upperBound: 41 },
      { date: '2025-04-28', predictedRisk: 36, lowerBound: 29, upperBound: 43 },
      { date: '2025-05-03', predictedRisk: 36, lowerBound: 28, upperBound: 44 },
      { date: '2025-05-08', predictedRisk: 37, lowerBound: 27, upperBound: 47 },
      { date: '2025-05-13', predictedRisk: 37, lowerBound: 26, upperBound: 48 }
    ],
    recommendation: 'Maintain standard monitoring protocol. No immediate threats detected. Continue bi-weekly observations.',
    dataCompleteness: 93,
    signalAgreement: 85,
    anomalyLevel: 0.11
  },
  {
    zoneId: 'zone-6',
    zoneName: 'Barrier Reef South',
    bleachingRisk: 91,
    forecastHorizonDays: 30,
    confidenceScore: 0.87,
    status: 'critical',
    inputSignals: {
      sst: { value: 30.5, trend: 'up', status: 'critical' },
      dhw: { value: 9.2, trend: 'up', status: 'critical' },
      salinity: { value: 34.0, trend: 'down', status: 'critical' },
      chlorophyll: { value: 1.1, trend: 'up', status: 'critical' },
      currentStress: { value: 0.8, trend: 'up', status: 'critical' },
      visibility: { value: 8, trend: 'down', status: 'critical' }
    },
    featureImportance: [
      { name: 'SST anomaly', contribution: 36 },
      { name: 'Degree Heating Weeks', contribution: 28 },
      { name: 'Chlorophyll spike', contribution: 13 },
      { name: 'Salinity stress', contribution: 10 },
      { name: 'Current instability', contribution: 8 },
      { name: 'Other factors', contribution: 5 }
    ],
    forecastSeries: [
      { date: '2025-03-14', historicalStress: 78 },
      { date: '2025-03-19', historicalStress: 81 },
      { date: '2025-03-24', historicalStress: 84 },
      { date: '2025-03-29', historicalStress: 86 },
      { date: '2025-04-03', historicalStress: 88 },
      { date: '2025-04-08', historicalStress: 89 },
      { date: '2025-04-13', historicalStress: 90 },
      { date: '2025-04-18', predictedRisk: 92, lowerBound: 86, upperBound: 98 },
      { date: '2025-04-23', predictedRisk: 94, lowerBound: 87, upperBound: 100 },
      { date: '2025-04-28', predictedRisk: 96, lowerBound: 88, upperBound: 100 },
      { date: '2025-05-03', predictedRisk: 98, lowerBound: 89, upperBound: 100 },
      { date: '2025-05-08', predictedRisk: 99, lowerBound: 90, upperBound: 100 },
      { date: '2025-05-13', predictedRisk: 100, lowerBound: 91, upperBound: 100 }
    ],
    recommendation: 'Immediate inspection required. Critical bleaching event imminent. Deploy emergency response team. Expect severe bleaching conditions.',
    dataCompleteness: 97,
    signalAgreement: 92,
    anomalyLevel: 0.31
  }
];
