'use client';

import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, XCircle, Download, RefreshCw, TrendingUp, Activity } from 'lucide-react';
import { ReefZone } from '@/data/mockData';

interface VerificationPanelProps {
  zone: ReefZone;
  inspectionData: Record<string, string>;
  onSyncComplete: () => void;
  onNewMission: () => void;
}

export default function VerificationPanel({ zone, inspectionData, onSyncComplete, onNewMission }: VerificationPanelProps) {
  const inspectedCount = Object.keys(inspectionData).length;
  const healthyCount = Object.values(inspectionData).filter(v => v === 'healthy').length;
  const stressedCount = Object.values(inspectionData).filter(v => v === 'stressed').length;
  const bleachedCount = Object.values(inspectionData).filter(v => v === 'bleached').length;
  
  // Calculate observed risk based on inspections
  const observedRisk = inspectedCount > 0 
    ? Math.round((bleachedCount * 100 + stressedCount * 50) / inspectedCount)
    : 0;
  
  const riskDifference = Math.abs(zone.bleachingRisk - observedRisk);
  const validation = riskDifference <= 15 ? 'confirmed' : riskDifference <= 30 ? 'partial' : 'mismatch';
  const confidence = Math.max(20, 100 - riskDifference);

  const getValidationIcon = () => {
    switch (validation) {
      case 'confirmed':
        return <CheckCircle className="w-6 h-6 text-green-400" />;
      case 'partial':
        return <AlertTriangle className="w-6 h-6 text-yellow-400" />;
      default:
        return <XCircle className="w-6 h-6 text-red-400" />;
    }
  };

  const getValidationColor = () => {
    switch (validation) {
      case 'confirmed':
        return 'text-green-400';
      case 'partial':
        return 'text-yellow-400';
      default:
        return 'text-red-400';
    }
  };

  const getRecommendations = () => {
    if (validation === 'confirmed') {
      return [
        'Continue standard monitoring protocol',
        'Update prediction model with confirmed data',
        'Maintain current alert level'
      ];
    } else if (validation === 'partial') {
      return [
        'Increase monitoring frequency',
        'Investigate localized environmental factors',
        'Consider additional sensor deployment'
      ];
    } else {
      return [
        'Immediate reassessment of prediction model',
        'Deploy additional monitoring equipment',
        'Review environmental data sources'
      ];
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
            Mission Verification Report
          </h1>
          <p className="text-cyan-200">Field validation of coral bleaching predictions</p>
        </header>

        {/* Mission Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-slate-800/50 backdrop-blur-sm border border-cyan-800/30 rounded-xl p-6"
          >
            <h2 className="text-xl font-semibold text-cyan-400 mb-4">Mission Details</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-cyan-200">Mission ID</span>
                <span className="text-white font-medium">MSN-{Date.now().toString().slice(-6)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cyan-200">Zone</span>
                <span className="text-white font-medium">{zone.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cyan-200">Inspection Date</span>
                <span className="text-white font-medium">{new Date().toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cyan-200">Coral Points Checked</span>
                <span className="text-white font-medium">{inspectedCount}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-slate-800/50 backdrop-blur-sm border border-cyan-800/30 rounded-xl p-6"
          >
            <h2 className="text-xl font-semibold text-cyan-400 mb-4">Validation Status</h2>
            <div className="flex items-center justify-center mb-4">
              {getValidationIcon()}
            </div>
            <div className="text-center mb-4">
              <p className={`text-2xl font-bold capitalize ${getValidationColor()}`}>
                {validation}
              </p>
              <p className="text-cyan-200 text-sm mt-1">AI Prediction Validation</p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-cyan-200">Confidence</span>
                <span className="text-white font-medium">{confidence}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all ${
                    validation === 'confirmed' ? 'bg-green-400' :
                    validation === 'partial' ? 'bg-yellow-400' : 'bg-red-400'
                  }`}
                  style={{ width: `${confidence}%` }}
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Risk Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-800/50 backdrop-blur-sm border border-cyan-800/30 rounded-xl p-6 mb-8"
        >
          <h2 className="text-xl font-semibold text-cyan-400 mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Predicted vs Observed Analysis
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-cyan-200 text-sm mb-2">Predicted Risk</p>
              <p className="text-3xl font-bold text-orange-400">{zone.bleachingRisk}%</p>
            </div>
            <div className="text-center">
              <p className="text-cyan-200 text-sm mb-2">Observed Risk</p>
              <p className="text-3xl font-bold text-cyan-400">{observedRisk}%</p>
            </div>
            <div className="text-center">
              <p className="text-cyan-200 text-sm mb-2">Variance</p>
              <p className={`text-3xl font-bold ${getValidationColor()}`}>
                {riskDifference > 0 ? '+' : ''}{riskDifference - zone.bleachingRisk}%
              </p>
            </div>
          </div>

          {/* Coral Condition Breakdown */}
          <div className="mt-6 pt-6 border-t border-cyan-800/30">
            <h3 className="text-lg font-medium text-cyan-300 mb-4">Coral Condition Breakdown</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-green-400">{healthyCount}</p>
                <p className="text-green-200 text-sm">Healthy</p>
              </div>
              <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-yellow-400">{stressedCount}</p>
                <p className="text-yellow-200 text-sm">Stressed</p>
              </div>
              <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-red-400">{bleachedCount}</p>
                <p className="text-red-200 text-sm">Bleached</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-slate-800/50 backdrop-blur-sm border border-cyan-800/30 rounded-xl p-6 mb-8"
        >
          <h2 className="text-xl font-semibold text-cyan-400 mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Recommendations
          </h2>
          <ul className="space-y-2">
            {getRecommendations().map((rec, index) => (
              <li key={index} className="flex items-start gap-2">
                <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-cyan-100">{rec}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex gap-4"
        >
          <button
            onClick={onSyncComplete}
            className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-5 h-5" />
            Sync to Coral Sentinel
          </button>
          
          <button className="bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2">
            <Download className="w-5 h-5" />
            Export Report
          </button>
          
          <button
            onClick={onNewMission}
            className="bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 px-6 rounded-lg transition-all"
          >
            New Mission
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
