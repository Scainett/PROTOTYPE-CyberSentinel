import React from 'react';
import { motion } from 'framer-motion';
import { Brain, TrendingUp, AlertTriangle, Zap, Target } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import PredictionCard from '@/components/IA/PredictionCard';
import PatternCard from '@/components/IA/PatternCard';

const AIIntegration = () => {
  const predictionData = [
    { time: '00:00', actual: 45, predicted: 42, confidence: 85 },
    { time: '04:00', actual: 32, predicted: 35, confidence: 88 },
    { time: '08:00', actual: 78, predicted: 75, confidence: 92 },
    { time: '12:00', actual: 95, predicted: 98, confidence: 89 },
    { time: '16:00', actual: 88, predicted: 85, confidence: 91 },
    { time: '20:00', actual: 67, predicted: 70, confidence: 87 },
  ];

  const predictions = [
    {
      title: 'Incremento de ataques DDoS',
      probability: 87,
      timeframe: 'Próximas 24 horas',
      severity: 'high',
      recommendation: 'Aumentar capacidad de mitigación DDoS y alertar al equipo SOC'
    },
    {
      title: 'Posible brecha de datos',
      probability: 72,
      timeframe: 'Próximas 48 horas',
      severity: 'critical',
      recommendation: 'Revisar logs de acceso y reforzar autenticación multifactor'
    },
    {
      title: 'Campaña de phishing dirigida',
      probability: 65,
      timeframe: 'Próxima semana',
      severity: 'medium',
      recommendation: 'Capacitar usuarios y actualizar filtros de correo'
    },
  ];

  const patterns = [
    {
      title: 'Patrón de acceso anómalo',
      description: 'Usuario admin accediendo desde múltiples ubicaciones geográficas',
      confidence: 94,
      occurrences: 15,
      lastSeen: '14:23:45'
    },
    {
      title: 'Tráfico de red inusual',
      description: 'Incremento del 300% en peticiones DNS desde subnet específica',
      confidence: 88,
      occurrences: 247,
      lastSeen: '13:45:12'
    },
    {
      title: 'Comportamiento de malware',
      description: 'Proceso sospechoso intentando modificar archivos del sistema',
      confidence: 96,
      occurrences: 8,
      lastSeen: '12:15:33'
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">Integración de IA</h1>
          <p className="text-gray-400 mt-1">Predicción de amenazas y detección avanzada de patrones</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-[#007BFF]/20 border border-purple-500/30 rounded-lg">
          <Brain className="w-5 h-5 text-purple-400 animate-pulse" />
          <span className="text-sm text-gray-300">IA Activa</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-purple-500/10 to-[#121212] border border-purple-500/30 rounded-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Precisión del Modelo</h3>
            <Target className="w-6 h-6 text-purple-400" />
          </div>
          <p className="text-3xl font-bold text-white">94.2%</p>
          <p className="text-sm text-purple-400 mt-2">↑ 2.3% vs mes anterior</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#007BFF]/10 to-[#121212] border border-[#007BFF]/30 rounded-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Amenazas Predichas</h3>
            <TrendingUp className="w-6 h-6 text-[#007BFF]" />
          </div>
          <p className="text-3xl font-bold text-white">127</p>
          <p className="text-sm text-[#007BFF] mt-2">Última semana</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-green-500/10 to-[#121212] border border-green-500/30 rounded-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Patrones Detectados</h3>
            <Zap className="w-6 h-6 text-green-400" />
          </div>
          <p className="text-3xl font-bold text-white">342</p>
          <p className="text-sm text-green-400 mt-2">Tiempo real</p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6"
      >
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-[#007BFF]" />
          Predicción vs Realidad - Amenazas Detectadas
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={predictionData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E1E1E" />
            <XAxis dataKey="time" stroke="#666" />
            <YAxis stroke="#666" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1E1E1E', border: '1px solid #007BFF' }}
              labelStyle={{ color: '#fff' }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="actual" 
              stroke="#007BFF" 
              strokeWidth={2}
              name="Real"
              dot={{ fill: '#007BFF', r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="predicted" 
              stroke="#a855f7" 
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Predicción IA"
              dot={{ fill: '#a855f7', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6"
        >
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-[#007BFF]" />
            Predicciones de Amenazas
          </h2>
          <div className="space-y-4">
            {predictions.map((prediction, index) => (
              <PredictionCard key={index} prediction={prediction} index={index} />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6"
        >
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Brain className="w-5 h-5 text-[#007BFF]" />
            Patrones Avanzados Detectados
          </h2>
          <div className="space-y-4">
            {patterns.map((pattern, index) => (
              <PatternCard key={index} pattern={pattern} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AIIntegration;