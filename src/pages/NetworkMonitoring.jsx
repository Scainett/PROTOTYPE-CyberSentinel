import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Wifi, AlertTriangle, Shield, Globe } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import NetworkFlowCard from '@/components/network/NetworkFlowCard';
import VulnerabilityAlert from '@/components/network/VulnerabilityAlert';

const NetworkMonitoring = () => {
  const trafficData = [
    { time: '00:00', inbound: 45, outbound: 32, threats: 2 },
    { time: '04:00', inbound: 32, outbound: 28, threats: 1 },
    { time: '08:00', inbound: 78, outbound: 65, threats: 5 },
    { time: '12:00', inbound: 95, outbound: 88, threats: 8 },
    { time: '16:00', inbound: 88, outbound: 72, threats: 6 },
    { time: '20:00', inbound: 67, outbound: 54, threats: 3 },
  ];

  const activeConnections = [
    { source: '192.168.1.100', destination: '8.8.8.8', protocol: 'DNS', status: 'normal', bandwidth: '2.3 MB/s' },
    { source: '192.168.1.105', destination: '172.217.14.206', protocol: 'HTTPS', status: 'normal', bandwidth: '5.7 MB/s' },
    { source: '192.168.1.45', destination: '45.67.89.123', protocol: 'SSH', status: 'suspicious', bandwidth: '0.8 MB/s' },
    { source: '10.0.0.127', destination: '203.45.67.89', protocol: 'HTTPS', status: 'suspicious', bandwidth: '15.2 MB/s' },
    { source: '192.168.1.200', destination: '1.1.1.1', protocol: 'DNS', status: 'normal', bandwidth: '1.1 MB/s' },
  ];

  const vulnerabilities = [
    {
      type: 'Nmap Scan',
      source: '203.45.67.89',
      target: 'SRV-WEB-01',
      severity: 'medium',
      timestamp: '14:23:45',
      details: 'Escaneo de puertos 22, 80, 443, 3389'
    },
    {
      type: 'SQL Injection',
      source: '45.67.89.123',
      target: 'DB-PROD-01',
      severity: 'critical',
      timestamp: '13:45:12',
      details: 'Intento de inyección SQL en formulario de login'
    },
    {
      type: 'XSS Attempt',
      source: '192.168.1.45',
      target: 'APP-WEB-02',
      severity: 'high',
      timestamp: '12:15:33',
      details: 'Script malicioso detectado en parámetro de URL'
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
          <h1 className="text-3xl font-bold text-white">Monitoreo de Red</h1>
          <p className="text-gray-400 mt-1">Visualización en tiempo real del tráfico y amenazas</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-[#1E1E1E] border border-green-500/30 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-300">Red Activa</span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Tráfico Total</h3>
            <Activity className="w-6 h-6 text-[#007BFF]" />
          </div>
          <p className="text-3xl font-bold text-white">247.5 GB</p>
          <p className="text-sm text-green-500 mt-2">↑ 12% vs ayer</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-[#121212] border border-yellow-500/30 rounded-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Conexiones Activas</h3>
            <Wifi className="w-6 h-6 text-yellow-500" />
          </div>
          <p className="text-3xl font-bold text-white">1,247</p>
          <p className="text-sm text-yellow-500 mt-2">3 sospechosas</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-[#121212] border border-red-500/30 rounded-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Amenazas Bloqueadas</h3>
            <Shield className="w-6 h-6 text-red-500" />
          </div>
          <p className="text-3xl font-bold text-white">47</p>
          <p className="text-sm text-red-500 mt-2">Última hora</p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6"
      >
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-[#007BFF]" />
          Tráfico de Red en Tiempo Real
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={trafficData}>
            <defs>
              <linearGradient id="colorInbound" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#007BFF" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#007BFF" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorOutbound" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E1E1E" />
            <XAxis dataKey="time" stroke="#666" />
            <YAxis stroke="#666" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1E1E1E', border: '1px solid #007BFF' }}
              labelStyle={{ color: '#fff' }}
            />
            <Area type="monotone" dataKey="inbound" stroke="#007BFF" fillOpacity={1} fill="url(#colorInbound)" name="Entrante (MB/s)" />
            <Area type="monotone" dataKey="outbound" stroke="#22c55e" fillOpacity={1} fill="url(#colorOutbound)" name="Saliente (MB/s)" />
          </AreaChart>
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
            <Globe className="w-5 h-5 text-[#007BFF]" />
            Conexiones Activas
          </h2>
          <div className="space-y-3 max-h-96 overflow-y-auto scrollbar-thin">
            {activeConnections.map((conn, index) => (
              <NetworkFlowCard key={index} connection={conn} index={index} />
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
            <AlertTriangle className="w-5 h-5 text-[#007BFF]" />
            Detección de Vulnerabilidades
          </h2>
          <div className="space-y-3 max-h-96 overflow-y-auto scrollbar-thin">
            {vulnerabilities.map((vuln, index) => (
              <VulnerabilityAlert key={index} vulnerability={vuln} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NetworkMonitoring;