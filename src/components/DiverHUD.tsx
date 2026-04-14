'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Navigation, 
  Compass, 
  ArrowDown, 
  Thermometer, 
  Eye, 
  Clock, 
  AlertTriangle,
  Camera,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { coralHotspots } from '@/data/mockData';
import { ReefZone, CoralHotspot } from '@/data/mockData';

interface DiverHUDProps {
  zone: ReefZone;
  onReturnToSurface: (inspectionData: any) => void;
}

export default function DiverHUD({ zone, onReturnToSurface }: DiverHUDProps) {
  const [selectedHotspot, setSelectedHotspot] = useState<CoralHotspot | null>(null);
  const [missionTimer, setMissionTimer] = useState(0);
  const [heading, setHeading] = useState(45);
  const [depth, setDepth] = useState(12);
  const [targetDistance, setTargetDistance] = useState(85);
  const [inspections, setInspections] = useState<Record<string, string>>({});

  const zoneHotspots = coralHotspots.filter(h => h.zoneId === zone.id);

  useEffect(() => {
    const timer = setInterval(() => {
      setMissionTimer(prev => prev + 1);
      setHeading(prev => (prev + Math.random() * 2 - 1) % 360);
      setDepth(prev => prev + (Math.random() * 0.4 - 0.2));
      setTargetDistance(prev => Math.max(0, prev - Math.random() * 2));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleInspection = (hotspotId: string, condition: string) => {
    setInspections(prev => ({ ...prev, [hotspotId]: condition }));
    setSelectedHotspot(null);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'text-red-400';
      case 'moderate': return 'text-yellow-400';
      default: return 'text-green-400';
    }
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'bleached': return 'text-red-400';
      case 'stressed': return 'text-yellow-400';
      default: return 'text-green-400';
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-blue-900/20 via-blue-800/40 to-blue-950/80 overflow-hidden">
      {/* Underwater Environment Effects */}
      <div className="absolute inset-0">
        {/* Caustic light effect */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cyan-400/20 via-transparent to-blue-600/20 animate-pulse"></div>
        </div>
        
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-300/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, Math.random() * 10 - 5, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* Reef silhouettes */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
      </div>

      {/* HUD Overlay */}
      <div className="relative z-10 p-6">
        {/* Top HUD Bar */}
        <div className="flex justify-between items-start mb-8">
          {/* Left Side - Mission Info */}
          <div className="space-y-4">
            <div className="bg-slate-900/60 backdrop-blur-sm border border-cyan-500/30 rounded-lg px-4 py-2">
              <p className="text-cyan-300 text-xs">Mission Zone</p>
              <p className="text-white font-semibold">{zone.name}</p>
            </div>
            
            <div className="bg-slate-900/60 backdrop-blur-sm border border-cyan-500/30 rounded-lg px-4 py-2">
              <p className="text-cyan-300 text-xs">Bleaching Risk</p>
              <p className="text-xl font-bold text-orange-400">{zone.bleachingRisk}%</p>
            </div>
          </div>

          {/* Center - Compass */}
          <div className="flex flex-col items-center">
            <div className="relative w-32 h-32 bg-slate-900/60 backdrop-blur-sm border-2 border-cyan-500/30 rounded-full flex items-center justify-center">
              <Compass className="w-16 h-16 text-cyan-400" />
              <motion.div
                className="absolute text-white font-bold text-sm"
                style={{ transform: `rotate(${heading}deg)` }}
              >
                N
              </motion.div>
            </div>
            <p className="text-cyan-300 text-sm mt-2">Heading: {Math.round(heading)}°</p>
          </div>

          {/* Right Side - Vitals */}
          <div className="space-y-4 text-right">
            <div className="bg-slate-900/60 backdrop-blur-sm border border-cyan-500/30 rounded-lg px-4 py-2">
              <div className="flex items-center gap-2 justify-end">
                <ArrowDown className="w-4 h-4 text-blue-400" />
                <span className="text-cyan-300 text-xs">Depth</span>
              </div>
              <p className="text-white font-semibold">{depth.toFixed(1)}m</p>
            </div>
            
            <div className="bg-slate-900/60 backdrop-blur-sm border border-cyan-500/30 rounded-lg px-4 py-2">
              <div className="flex items-center gap-2 justify-end">
                <Thermometer className="w-4 h-4 text-orange-400" />
                <span className="text-cyan-300 text-xs">Water Temp</span>
              </div>
              <p className="text-white font-semibold">{zone.sst}°C</p>
            </div>
            
            <div className="bg-slate-900/60 backdrop-blur-sm border border-cyan-500/30 rounded-lg px-4 py-2">
              <div className="flex items-center gap-2 justify-end">
                <Eye className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-300 text-xs">Visibility</span>
              </div>
              <p className="text-white font-semibold">{zone.visibility}m</p>
            </div>
          </div>
        </div>

        {/* Main View Area */}
        <div className="relative h-96 bg-slate-900/20 backdrop-blur-sm border border-cyan-500/20 rounded-2xl overflow-hidden">
          {/* Waypoint Arrow */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center"
            >
              <Navigation className="w-12 h-12 text-cyan-400" />
              <span className="text-cyan-300 text-sm mt-2">{targetDistance.toFixed(0)}m to target</span>
            </motion.div>
          </div>

          {/* Coral Hotspots */}
          {zoneHotspots.map((hotspot, index) => (
            <motion.div
              key={hotspot.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2 }}
              className="absolute cursor-pointer"
              style={{
                left: `${(hotspot.x / 600) * 100}%`,
                top: `${(hotspot.y / 400) * 100}%`,
              }}
              onClick={() => setSelectedHotspot(hotspot)}
            >
              <div className="relative">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className={`w-4 h-4 rounded-full ${
                    hotspot.predictedRisk === 'high' ? 'bg-red-400' :
                    hotspot.predictedRisk === 'moderate' ? 'bg-yellow-400' : 'bg-green-400'
                  }`}
                />
                {inspections[hotspot.id] && (
                  <div className="absolute -top-1 -right-1">
                    {inspections[hotspot.id] === 'healthy' && <CheckCircle className="w-3 h-3 text-green-400" />}
                    {inspections[hotspot.id] === 'stressed' && <AlertTriangle className="w-3 h-3 text-yellow-400" />}
                    {inspections[hotspot.id] === 'bleached' && <XCircle className="w-3 h-3 text-red-400" />}
                  </div>
                )}
                <div className="absolute top-5 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                  <p className="text-xs text-white bg-slate-900/80 px-2 py-1 rounded">
                    {hotspot.species}
                  </p>
                  <p className={`text-xs text-center ${getRiskColor(hotspot.predictedRisk)}`}>
                    {hotspot.predictedRisk} risk
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom HUD Bar */}
        <div className="flex justify-between items-center mt-8">
          <div className="bg-slate-900/60 backdrop-blur-sm border border-cyan-500/30 rounded-lg px-4 py-2">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-300 text-xs">Mission Time</span>
              <span className="text-white font-semibold">{formatTime(missionTimer)}</span>
            </div>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-sm border border-cyan-500/30 rounded-lg px-4 py-2">
            <p className="text-cyan-300 text-xs">Hotspots Inspected</p>
            <p className="text-white font-semibold">{Object.keys(inspections).length}/{zoneHotspots.length}</p>
          </div>

          <button
            onClick={() => onReturnToSurface(inspections)}
            className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-semibold py-2 px-6 rounded-lg transition-all flex items-center gap-2"
          >
            <Navigation className="w-4 h-4" />
            Return to Surface
          </button>
        </div>
      </div>

      {/* Inspection Modal */}
      {selectedHotspot && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setSelectedHotspot(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-800 border border-cyan-500/30 rounded-xl p-6 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-semibold text-cyan-400 mb-4">Coral Inspection</h3>
            
            <div className="space-y-4">
              <div>
                <p className="text-cyan-200 text-sm">Species</p>
                <p className="text-white font-medium">{selectedHotspot.species}</p>
              </div>
              
              <div>
                <p className="text-cyan-200 text-sm">Predicted Risk</p>
                <p className={`font-medium capitalize ${getRiskColor(selectedHotspot.predictedRisk)}`}>
                  {selectedHotspot.predictedRisk}
                </p>
              </div>
              
              <div>
                <p className="text-cyan-200 text-sm mb-2">Observed Condition</p>
                <div className="grid grid-cols-3 gap-2">
                  {['healthy', 'stressed', 'bleached'].map((condition) => (
                    <button
                      key={condition}
                      onClick={() => handleInspection(selectedHotspot.id, condition)}
                      className={`py-2 px-3 rounded-lg border transition-all capitalize ${
                        inspections[selectedHotspot.id] === condition
                          ? 'border-cyan-400 bg-cyan-900/30 text-cyan-400'
                          : 'border-cyan-800/30 text-cyan-200 hover:border-cyan-600'
                      }`}
                    >
                      {condition}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <p className="text-cyan-200 text-sm mb-2">Notes</p>
                <textarea
                  className="w-full bg-slate-900/50 border border-cyan-800/30 rounded-lg px-3 py-2 text-white placeholder-cyan-600"
                  rows={3}
                  placeholder="Additional observations..."
                />
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedHotspot(null)}
                  className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 px-4 rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  Cancel
                </button>
                <button className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white py-2 px-4 rounded-lg transition-all flex items-center justify-center gap-2">
                  <Camera className="w-4 h-4" />
                  Capture Evidence
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
