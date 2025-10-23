import React from 'react';
import { motion } from 'framer-motion';
import { Activity, AlertTriangle, Shield, TrendingUp, Cpu, HardDrive, Zap, Globe } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import StatCard from '@/components/dashboard/StatCard';
import AlertsTable from '@/components/dashboard/AlertsTable';
import ThreatMap from '@/components/dashboard/ThreatMap';

const Dashboard = () => {
  const networkData = [
    { time: '00:00', traffic: 45, threats: 2 },
    { time: '04:00', traffic: 32, threats: 1 },
    { time: '08:00', traffic: 78, threats: 5 },
    { time: '12:00', traffic: 95, threats: 8 },
    { time: '16:00', traffic: 88, threats: 6 },
    { time: '20:00', traffic: 67, threats: 3 },
  ];

  const vulnerabilityData = [
    { name: 'Críticas', value: 12, color: '#ef4444' },
    { name: 'Altas', value: 28, color: '#f97316' },
    { name: 'Medias', value: 45, color: '#eab308' },
    { name: 'Bajas', value: 67, color: '#22c55e' },
  ];

  const systemMetrics = [
    { name: 'CPU', value: 68 },
    { name: 'RAM', value: 72 },
    { name: 'Disco', value: 45 },
    { name: 'Red', value: 82 },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">Centro de Control</h1>
          <p className="text-gray-400 mt-1">Monitoreo en tiempo real del sistema</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-[#1E1E1E] border border-[#007BFF]/30 rounded-lg">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-300">Sistema Operativo</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Amenazas Detectadas"
          value="247"
          change="+12%"
          icon={AlertTriangle}
          color="red"
        />
        <StatCard
          title="Eventos Procesados"
          value="15.8K"
          change="+8%"
          icon={Activity}
          color="blue"
        />
        <StatCard
          title="Vulnerabilidades"
          value="152"
          change="-5%"
          icon={Shield}
          color="yellow"
        />
        <StatCard
          title="Disponibilidad"
          value="99.9%"
          change="+0.1%"
          icon={TrendingUp}
          color="green"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6"
        >
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#007BFF]" />
            Tráfico de Red y Amenazas
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={networkData}>
              <defs>
                <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#007BFF" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#007BFF" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E1E1E" />
              <XAxis dataKey="time" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1E1E1E', border: '1px solid #007BFF' }}
                labelStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="traffic" stroke="#007BFF" fillOpacity={1} fill="url(#colorTraffic)" />
              <Area type="monotone" dataKey="threats" stroke="#ef4444" fillOpacity={1} fill="url(#colorThreats)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6"
        >
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#007BFF]" />
            Distribución de Vulnerabilidades
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={vulnerabilityData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {vulnerabilityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1E1E1E', border: '1px solid #007BFF' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <AlertsTable />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6"
        >
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#007BFF]" />
            Métricas del Sistema
          </h2>
          <div className="space-y-4">
            {systemMetrics.map((metric, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300 text-sm">{metric.name}</span>
                  <span className="text-[#007BFF] font-semibold">{metric.value}%</span>
                </div>
                <div className="w-full bg-[#1E1E1E] rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${metric.value}%` }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    className="bg-gradient-to-r from-[#007BFF] to-[#0056b3] h-2 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-[#1E1E1E]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300 text-sm flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-500" />
                Eventos/seg
              </span>
              <span className="text-white font-semibold">1,247</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300 text-sm flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-green-500" />
                Servicios Activos
              </span>
              <span className="text-white font-semibold">24/24</span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <ThreatMap />
      </motion.div>
    </div>
  );
};

export default Dashboard;