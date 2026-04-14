'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Activity, Map, Navigation, Clock, Thermometer, Eye, Droplets, Brain } from 'lucide-react';
import { reefZones, activeMissions, speciesAlerts, mlPredictions } from '@/data/mockData';
import { ReefZone } from '@/data/mockData';
import AIPredictionEngine from './AIPredictionEngine';

interface MissionControlDashboardProps {
  onDeployDiver: (zone: ReefZone) => void;
}

export default function MissionControlDashboard({ onDeployDiver }: MissionControlDashboardProps) {
  const [selectedZone, setSelectedZone] = useState<ReefZone | null>(null);
  const [showAIPrediction, setShowAIPrediction] = useState(false);

  const getRiskColor = (risk: number) => {
    if (risk >= 70) return 'text-red-400';
    if (risk >= 40) return 'text-yellow-400';
    return 'text-green-400';
  };

  const getRiskBg = (risk: number) => {
    if (risk >= 70) return 'bg-red-900/20 border-red-500/30';
    if (risk >= 40) return 'bg-yellow-900/20 border-yellow-500/30';
    return 'bg-green-900/20 border-green-500/30';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'critical':
        return <AlertTriangle className="w-4 h-4 text-red-400" />;
      case 'warning':
        return <Activity className="w-4 h-4 text-yellow-400" />;
      default:
        return <div className="w-4 h-4 bg-green-400 rounded-full" />;
    }
  };

  const getMLPrediction = (zoneId: string) => {
    return mlPredictions.find(p => p.zoneId === zoneId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white p-6">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Coral Sentinel AR
            </h1>
            <p className="text-cyan-200 mt-2">Predict-to-Verify Coral Bleaching Response System</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm text-cyan-200">Live Monitoring</span>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="flex gap-6 mb-8 border-b border-cyan-800/30">
        <button className="pb-3 px-1 border-b-2 border-cyan-400 text-cyan-400 font-medium">
          Overview
        </button>
        <button className="pb-3 px-1 text-cyan-200 hover:text-cyan-400 transition-colors">
          Missions
        </button>
        <button className="pb-3 px-1 text-cyan-200 hover:text-cyan-400 transition-colors">
          Reef Zones
        </button>
        <button className="pb-3 px-1 text-cyan-200 hover:text-cyan-400 transition-colors">
          Analytics
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Reef Zones Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-cyan-800/30 rounded-xl p-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-cyan-200 text-sm">Active Missions</p>
                  <p className="text-2xl font-bold text-white">{activeMissions.length}</p>
                </div>
                <Navigation className="w-8 h-8 text-cyan-400" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-cyan-800/30 rounded-xl p-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-cyan-200 text-sm">Critical Zones</p>
                  <p className="text-2xl font-bold text-red-400">
                    {reefZones.filter(z => z.status === 'critical').length}
                  </p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-400" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-cyan-800/30 rounded-xl p-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-cyan-200 text-sm">Threatened Species</p>
                  <p className="text-2xl font-bold text-orange-400">
                    {speciesAlerts.filter(s => s.threatLevel === 'critical').length}
                  </p>
                </div>
                <Activity className="w-8 h-8 text-orange-400" />
              </div>
            </motion.div>
          </div>

          {/* Reef Zones Map */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-800/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Map className="w-5 h-5 text-cyan-400" />
                Reef Risk Assessment
              </h2>
              <div className="flex items-center gap-2 text-sm text-cyan-200">
                <Clock className="w-4 h-4" />
                Last updated: {new Date().toLocaleTimeString()}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reefZones.map((zone, index) => (
                <motion.div
                  key={zone.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    ...(zone.bleachingRisk >= 70 && {
                      boxShadow: [
                        '0 0 0 0 rgba(239, 68, 68, 0.4)',
                        '0 0 0 8px rgba(239, 68, 68, 0)',
                      ]
                    })
                  }}
                  transition={{ 
                    delay: index * 0.1,
                    ...(zone.bleachingRisk >= 70 && {
                      boxShadow: {
                        repeat: Infinity,
                        duration: 2
                      }
                    })
                  }}
                  onClick={() => setSelectedZone(zone)}
                  className={`relative p-4 rounded-lg border cursor-pointer transition-all hover:scale-[1.02] ${
                    selectedZone?.id === zone.id
                      ? 'border-cyan-400 bg-cyan-900/20'
                      : getRiskBg(zone.bleachingRisk)
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-white">{zone.name}</h3>
                      <p className="text-xs text-cyan-200">
                        {zone.latitude.toFixed(2)}°N, {zone.longitude.toFixed(2)}°E
                      </p>
                    </div>
                    {getStatusIcon(zone.status)}
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Thermometer className="w-4 h-4 text-orange-400" />
                      <span className="text-cyan-200">SST:</span>
                      <span className="text-white">{zone.sst}°C</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Droplets className="w-4 h-4 text-blue-400" />
                      <span className="text-cyan-200">Salinity:</span>
                      <span className="text-white">{zone.salinity}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4 text-cyan-400" />
                      <span className="text-cyan-200">Visibility:</span>
                      <span className="text-white">{zone.visibility}m</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Activity className="w-4 h-4 text-green-400" />
                      <span className="text-cyan-200">Chl-a:</span>
                      <span className="text-white">{zone.chlorophyll}</span>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-cyan-800/30">
                    <div className="flex items-center justify-between">
                      <span className="text-cyan-200 text-sm">Bleaching Risk</span>
                      <span className={`font-bold text-lg ${getRiskColor(zone.bleachingRisk)}`}>
                        {zone.bleachingRisk}%
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission Panel */}
        <div className="space-y-6">
          {selectedZone && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-cyan-800/30 rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold mb-4 text-cyan-400">Mission Details</h3>
              
              <div className="space-y-3 mb-6">
                <div>
                  <p className="text-cyan-200 text-sm">Selected Zone</p>
                  <p className="text-white font-medium">{selectedZone.name}</p>
                </div>
                <div>
                  <p className="text-cyan-200 text-sm">Recommended Depth</p>
                  <p className="text-white font-medium">{selectedZone.visibility - 3}m</p>
                </div>
                <div>
                  <p className="text-cyan-200 text-sm">Inspection Priority</p>
                  <p className={`font-medium capitalize ${
                    selectedZone.status === 'critical' ? 'text-red-400' :
                    selectedZone.status === 'warning' ? 'text-yellow-400' : 'text-green-400'
                  }`}>
                    {selectedZone.status}
                  </p>
                </div>
                <div>
                  <p className="text-cyan-200 text-sm">Estimated Visibility</p>
                  <p className="text-white font-medium">{selectedZone.visibility}m</p>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => setShowAIPrediction(true)}
                  className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  <Brain className="w-5 h-5" />
                  View AI Prediction
                </button>
                
                <button
                  onClick={() => onDeployDiver(selectedZone)}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  <Navigation className="w-5 h-5" />
                  Deploy Diver
                </button>
              </div>
            </motion.div>
          )}

          {/* Species Alerts */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-800/30 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-4 text-cyan-400">Species Under Threat</h3>
            <div className="space-y-2">
              {speciesAlerts.map((species, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-cyan-800/20 last:border-0">
                  <span className="text-white text-sm">{species.species}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    species.threatLevel === 'critical' ? 'bg-red-900/50 text-red-400' :
                    species.threatLevel === 'high' ? 'bg-orange-900/50 text-orange-400' :
                    species.threatLevel === 'moderate' ? 'bg-yellow-900/50 text-yellow-400' :
                    'bg-green-900/50 text-green-400'
                  }`}>
                    {species.threatLevel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Prediction Engine Modal */}
      {showAIPrediction && selectedZone && (() => {
        const prediction = getMLPrediction(selectedZone.id);
        if (!prediction) return null;
        
        return (
          <AIPredictionEngine
            prediction={prediction}
            onDeployMission={() => {
              setShowAIPrediction(false);
              onDeployDiver(selectedZone);
            }}
            onClose={() => setShowAIPrediction(false)}
          />
        );
      })()}
    </div>
  );
}
