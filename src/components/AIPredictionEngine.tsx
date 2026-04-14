'use client';

import { motion } from 'framer-motion';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  Area,
  AreaChart,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  AlertTriangle, 
  CheckCircle, 
  Info,
  Brain,
  Activity,
  Target,
  Navigation,
  XCircle
} from 'lucide-react';
import { MLPrediction } from '@/data/mockData';

interface AIPredictionEngineProps {
  prediction: MLPrediction;
  onDeployMission: () => void;
  onClose: () => void;
}

export default function AIPredictionEngine({ prediction, onDeployMission, onClose }: AIPredictionEngineProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'text-red-400';
      case 'high': return 'text-orange-400';
      case 'moderate': return 'text-yellow-400';
      default: return 'text-green-400';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-red-900/20 border-red-500/30';
      case 'high': return 'bg-orange-900/20 border-orange-500/30';
      case 'moderate': return 'bg-yellow-900/20 border-yellow-500/30';
      default: return 'bg-green-900/20 border-green-500/30';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-red-400" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-green-400" />;
      default: return <Minus className="w-4 h-4 text-cyan-400" />;
    }
  };

  const getSignalStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'text-red-400';
      case 'elevated': return 'text-yellow-400';
      default: return 'text-green-400';
    }
  };

  const getConfidenceLevel = (score: number) => {
    if (score >= 0.8) return { level: 'High Confidence', color: 'text-green-400' };
    if (score >= 0.6) return { level: 'Medium Confidence', color: 'text-yellow-400' };
    return { level: 'Low Confidence', color: 'text-red-400' };
  };

  const confidence = getConfidenceLevel(prediction.confidenceScore);

  // Prepare forecast data for the chart
  const forecastData = prediction.forecastSeries.map(point => ({
    date: new Date(point.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    historical: point.historicalStress,
    predicted: point.predictedRisk,
    lowerBound: point.lowerBound,
    upperBound: point.upperBound,
    isPredicted: !!point.predictedRisk
  }));

  // Feature importance colors
  const featureColors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-slate-900/90 backdrop-blur-sm z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-slate-800 border border-cyan-500/30 rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-cyan-800/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Brain className="w-8 h-8 text-cyan-400" />
              <div>
                <h2 className="text-2xl font-bold text-white">AI Prediction Engine</h2>
                <p className="text-cyan-200">Bleaching Forecast Model</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-cyan-400 hover:text-white transition-colors"
            >
              <XCircle className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Model Summary Card */}
          <div className={`bg-slate-900/50 backdrop-blur-sm border rounded-xl p-6 ${getStatusBg(prediction.status)}`}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">30-Day Bleaching Forecast</h3>
                <p className="text-cyan-200">{prediction.zoneName}</p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold text-white mb-1">{prediction.bleachingRisk}%</div>
                <div className={`text-sm font-medium capitalize ${getStatusColor(prediction.status)}`}>
                  {prediction.status} Risk
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-cyan-200">
              <Activity className="w-4 h-4" />
              <span>Next {prediction.forecastHorizonDays} days</span>
              <span className="mx-2">·</span>
              <span>Generated from multivariate ocean stress analysis</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Input Signals Card */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-800/30 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-4 flex items-center gap-2">
                <Target className="w-5 h-5" />
                Input Environmental Variables
              </h3>
              <div className="space-y-3">
                {Object.entries(prediction.inputSignals).map(([key, signal]) => (
                  <div key={key} className="flex items-center justify-between p-3 bg-slate-900/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      {getTrendIcon(signal.trend)}
                      <div>
                        <p className="text-white font-medium capitalize">
                          {key === 'sst' ? 'Sea Surface Temp' :
                           key === 'dhw' ? 'Degree Heating Weeks' :
                           key === 'chlorophyll' ? 'Chlorophyll-a' :
                           key === 'currentStress' ? 'Ocean Current Stress' :
                           key === 'visibility' ? 'Visibility' :
                           key}
                        </p>
                        <p className="text-cyan-200 text-sm">
                          {key === 'sst' || key === 'dhw' ? `${signal.value}°C` :
                           key === 'salinity' ? signal.value :
                           key === 'chlorophyll' ? `${signal.value} mg/m³` :
                           key === 'currentStress' ? `${signal.value} index` :
                           `${signal.value}m`}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs font-medium ${getSignalStatusColor(signal.status)}`}>
                        {signal.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Confidence Card */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-800/30 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Model Confidence
              </h3>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">{prediction.confidenceScore}</div>
                  <div className={`text-sm font-medium ${confidence.color}`}>
                    {confidence.level}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-cyan-200">Data Completeness</span>
                    <span className="text-white font-medium">{prediction.dataCompleteness}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-cyan-400 h-2 rounded-full"
                      style={{ width: `${prediction.dataCompleteness}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-cyan-200">Signal Agreement</span>
                    <span className="text-white font-medium">{prediction.signalAgreement}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-cyan-400 h-2 rounded-full"
                      style={{ width: `${prediction.signalAgreement}%` }}
                    />
                  </div>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-cyan-200">Anomaly Level</span>
                  <span className="text-white font-medium">{(prediction.anomalyLevel * 100).toFixed(0)}%</span>
                </div>

                <p className="text-xs text-cyan-200 mt-3">
                  Confidence is based on signal consistency, historical pattern similarity, and current data completeness.
                </p>
              </div>
            </div>
          </div>

          {/* Forecast Visualization */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-800/30 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4">30-Day Bleaching Risk Forecast</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis 
                  dataKey="date" 
                  stroke="#94a3b8"
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                />
                <YAxis 
                  stroke="#94a3b8"
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  domain={[0, 100]}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: '1px solid #334155',
                    borderRadius: '8px'
                  }}
                  labelStyle={{ color: '#94a3b8' }}
                />
                <Legend />
                
                {/* Confidence band */}
                <Area
                  type="monotone"
                  dataKey="upperBound"
                  stackId="1"
                  stroke="none"
                  fill="#3b82f6"
                  fillOpacity={0.1}
                />
                <Area
                  type="monotone"
                  dataKey="lowerBound"
                  stackId="2"
                  stroke="none"
                  fill="#3b82f6"
                  fillOpacity={0.1}
                />
                
                {/* Historical line */}
                <Line
                  type="monotone"
                  dataKey="historical"
                  stroke="#22c55e"
                  strokeWidth={2}
                  dot={false}
                  name="Historical Stress"
                />
                
                {/* Predicted line */}
                <Line
                  type="monotone"
                  dataKey="predicted"
                  stroke="#ef4444"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  name="Predicted Risk"
                />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-6 mt-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-green-400"></div>
                <span className="text-cyan-200">Historical</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-red-400 border-dashed"></div>
                <span className="text-cyan-200">Predicted</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-400 opacity-20 rounded"></div>
                <span className="text-cyan-200">Confidence Band</span>
              </div>
            </div>
          </div>

          {/* Feature Contribution */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-800/30 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4">Main Contributing Factors</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={prediction.featureImportance} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis 
                  type="number" 
                  stroke="#94a3b8"
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  domain={[0, 40]}
                />
                <YAxis 
                  type="category" 
                  dataKey="name" 
                  stroke="#94a3b8"
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  width={120}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: '1px solid #334155',
                    borderRadius: '8px'
                  }}
                  formatter={(value: any) => [`${value}%`, 'Contribution']}
                />
                <Bar dataKey="contribution" radius={[0, 4, 4, 0]}>
                  {prediction.featureImportance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={featureColors[index % featureColors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <p className="text-xs text-cyan-200 mt-3 text-center">
              Why this zone is {prediction.status} risk
            </p>
          </div>

          {/* Recommendation Card */}
          <div className={`bg-slate-800/50 backdrop-blur-sm border rounded-xl p-6 ${getStatusBg(prediction.status)}`}>
            <h3 className="text-lg font-semibold text-cyan-400 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Recommended Action
            </h3>
            <p className="text-white mb-4">{prediction.recommendation}</p>
            <button
              onClick={onDeployMission}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2"
            >
              <Navigation className="w-5 h-5" />
              Deploy Verification Mission
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
