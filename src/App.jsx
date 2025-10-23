import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Login from '@/pages/Login';
import Dashboard from '@/pages/Dashboard';
import IncidentManagement from '@/pages/IncidentManagement';
import ThreatIntelligence from '@/pages/ThreatIntelligence';
import NetworkMonitoring from '@/pages/NetworkMonitoring';
import Configuration from '@/pages/Configuration';
import AuditReporting from '@/pages/AuditReporting';
import AIIntegration from '@/pages/AIIntegration';
import Layout from '@/components/Layout';
import { Toaster } from '@/components/ui/toaster';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <>
      <Helmet>
        <title>Cybersentinel - Plataforma de Ciberdefensa</title>
        <meta name="description" content="Sistema centralizado de ciberdefensa para monitoreo, gestión y respuesta ante incidentes de ciberseguridad en tiempo real" />
      </Helmet>
      <Router>
        <Routes>
          <Route 
            path="/login" 
            element={
              isAuthenticated ? 
                <Navigate to="/dashboard" replace /> : 
                <Login onLogin={() => setIsAuthenticated(true)} />
            } 
          />
          <Route
            path="/*"
            element={
              isAuthenticated ? (
                <Layout>
                  <Routes>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/incidents" element={<IncidentManagement />} />
                    <Route path="/threat-intelligence" element={<ThreatIntelligence />} />
                    <Route path="/network" element={<NetworkMonitoring />} />
                    <Route path="/configuration" element={<Configuration />} />
                    <Route path="/audit" element={<AuditReporting />} />
                    <Route path="/ai" element={<AIIntegration />} />
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                  </Routes>
                </Layout>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        </Routes>
      </Router>
      <Toaster />
    </>
  );
}

export default App;