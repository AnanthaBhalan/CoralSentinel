'use client';

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import MissionControlDashboard from '@/components/MissionControlDashboard';
import DiverHUD from '@/components/DiverHUD';
import VerificationPanel from '@/components/VerificationPanel';
import { ReefZone } from '@/data/mockData';

type ViewMode = 'dashboard' | 'diver-hud' | 'verification';

export default function Home() {
  const [currentView, setCurrentView] = useState<ViewMode>('dashboard');
  const [selectedZone, setSelectedZone] = useState<ReefZone | null>(null);
  const [inspectionData, setInspectionData] = useState<Record<string, string>>({});

  const handleDeployDiver = (zone: ReefZone) => {
    setSelectedZone(zone);
    setCurrentView('diver-hud');
  };

  const handleReturnToSurface = (data: Record<string, string>) => {
    setInspectionData(data);
    setCurrentView('verification');
  };

  const handleSyncComplete = () => {
    // Reset to dashboard with updated data
    setCurrentView('dashboard');
    setSelectedZone(null);
    setInspectionData({});
  };

  const handleNewMission = () => {
    setCurrentView('dashboard');
    setSelectedZone(null);
    setInspectionData({});
  };

  return (
    <AnimatePresence mode="wait">
      {currentView === 'dashboard' && (
        <MissionControlDashboard
          key="dashboard"
          onDeployDiver={handleDeployDiver}
        />
      )}
      
      {currentView === 'diver-hud' && selectedZone && (
        <DiverHUD
          key="diver-hud"
          zone={selectedZone}
          onReturnToSurface={handleReturnToSurface}
        />
      )}
      
      {currentView === 'verification' && selectedZone && (
        <VerificationPanel
          key="verification"
          zone={selectedZone}
          inspectionData={inspectionData}
          onSyncComplete={handleSyncComplete}
          onNewMission={handleNewMission}
        />
      )}
    </AnimatePresence>
  );
}
