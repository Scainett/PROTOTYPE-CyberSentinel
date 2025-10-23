import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Calendar, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import ComplianceCard from '@/components/audit/ComplianceCard';
import AuditLogTable from '@/components/audit/AuditLogTable';

const AuditReporting = () => {
  const reports = [
    {
      title: 'Reporte Diario de Incidentes',
      description: 'Resumen de todos los incidentes detectados en las últimas 24 horas',
      date: '15 Enero 2024',
      format: 'PDF',
      status: 'available'
    },
    {
      title: 'Análisis Semanal de Vulnerabilidades',
      description: 'Evaluación completa de vulnerabilidades y parches aplicados',
      date: '14 Enero 2024',
      format: 'PDF/CSV',
      status: 'available'
    },
    {
      title: 'Reporte Mensual de Cumplimiento',
      description: 'Estado de cumplimiento con normativas ISO 27001 y OWASP ASVS',
      date: '1 Enero 2024',
      format: 'PDF',
      status: 'available'
    },
    {
      title: 'Auditoría de Accesos',
      description: 'Registro detallado de todos los accesos al sistema',
      date: 'En progreso',
      format: 'CSV',
      status: 'generating'
    },
  ];

  const complianceStandards = [
    {
      name: 'ISO/IEC 27001',
      status: 'compliant',
      score: 94,
      lastAudit: '10 Enero 2024',
      nextAudit: '10 Abril 2024'
    },
    {
      name: 'OWASP ASVS',
      status: 'compliant',
      score: 88,
      lastAudit: '5 Enero 2024',
      nextAudit: '5 Abril 2024'
    },
    {
      name: 'GDPR',
      status: 'warning',
      score: 76,
      lastAudit: '15 Diciembre 2023',
      nextAudit: '15 Marzo 2024'
    },
    {
      name: 'PCI DSS',
      status: 'compliant',
      score: 91,
      lastAudit: '20 Diciembre 2023',
      nextAudit: '20 Marzo 2024'
    },
  ];

  const handleDownload = (reportTitle) => {
    toast({
      title: "Descargando reporte",
      description: `${reportTitle} se está descargando...`,
    });
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">Auditoría y Reportes</h1>
          <p className="text-gray-400 mt-1">Reportes automáticos y cumplimiento normativo</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6"
      >
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-[#007BFF]" />
          Estado de Cumplimiento
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {complianceStandards.map((standard, index) => (
            <ComplianceCard key={index} standard={standard} index={index} />
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6"
      >
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#007BFF]" />
          Reportes Disponibles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reports.map((report, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="bg-[#1E1E1E] border border-[#007BFF]/30 rounded-lg p-4 hover:border-[#007BFF] transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-white font-semibold mb-1">{report.title}</h3>
                  <p className="text-gray-400 text-sm mb-2">{report.description}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {report.date}
                    </span>
                    <span>{report.format}</span>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-xs ${
                  report.status === 'available' 
                    ? 'bg-green-500/20 text-green-500' 
                    : 'bg-yellow-500/20 text-yellow-500'
                }`}>
                  {report.status === 'available' ? 'Disponible' : 'Generando'}
                </span>
              </div>
              <Button
                onClick={() => handleDownload(report.title)}
                disabled={report.status !== 'available'}
                className="w-full bg-[#007BFF] hover:bg-[#0056b3] disabled:opacity-50"
              >
                <Download className="w-4 h-4 mr-2" />
                Descargar
              </Button>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <AuditLogTable />
      </motion.div>
    </div>
  );
};

export default AuditReporting;