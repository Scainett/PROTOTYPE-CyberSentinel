import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  AlertCircle, 
  Brain, 
  Activity, 
  Settings, 
  FileText, 
  Sparkles,
  Menu,
  X,
  Shield,
  LogOut
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const Layout = ({ children }) => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/incidents', icon: AlertCircle, label: 'Incidentes' },
    { path: '/threat-intelligence', icon: Brain, label: 'Threat Intelligence' },
    { path: '/network', icon: Activity, label: 'Red' },
    { path: '/configuration', icon: Settings, label: 'Configuración' },
    { path: '/audit', icon: FileText, label: 'Auditoría' },
    { path: '/ai', icon: Sparkles, label: 'IA' },
  ];

  const handleLogout = () => {
    toast({
      description: "🚧 Esta función no está implementada aún! 🚀"
    });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none"></div>
      
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed lg:sticky top-0 left-0 h-screen w-64 bg-[#121212] border-r border-[#007BFF]/30 z-50 flex flex-col"
          >
            <div className="p-6 border-b border-[#007BFF]/30">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Shield className="w-8 h-8 text-[#007BFF]" />
                </motion.div>
                <div>
                  <h1 className="text-xl font-bold text-white">Cybersentinel</h1>
                  <p className="text-xs text-gray-400">v2.0.1</p>
                </div>
              </div>
            </div>

            <nav className="flex-1 p-4 overflow-y-auto scrollbar-thin">
              <div className="space-y-2">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  
                  return (
                    <Link key={item.path} to={item.path}>
                      <motion.div
                        whileHover={{ x: 4 }}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                          isActive 
                            ? 'bg-[#007BFF] text-white' 
                            : 'text-gray-400 hover:bg-[#1E1E1E] hover:text-white'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{item.label}</span>
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </nav>

            <div className="p-4 border-t border-[#007BFF]/30">
              <div className="bg-[#1E1E1E] rounded-lg p-4 mb-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#007BFF] to-purple-500 flex items-center justify-center text-white font-bold">
                    A
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Admin User</p>
                    <p className="text-gray-400 text-xs">Administrador</p>
                  </div>
                </div>
              </div>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="w-full border-[#007BFF]/30 text-gray-300 hover:bg-[#007BFF]/20"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Cerrar Sesión
              </Button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col min-h-screen">
        <header className="sticky top-0 z-40 bg-[#121212]/95 backdrop-blur-sm border-b border-[#007BFF]/30">
          <div className="flex items-center justify-between px-6 py-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="text-gray-400 hover:text-white"
            >
              {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-[#1E1E1E] border border-[#007BFF]/30 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-300">Sistema Operativo</span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 relative z-10">
          {children}
        </main>

        <footer className="bg-[#121212] border-t border-[#007BFF]/30 py-4 px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Cybersentinel. Sistema de Ciberdefensa Avanzado.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span>Última actualización: 15 Enero 2024</span>
              <span className="hidden md:inline">|</span>
              <span className="hidden md:inline">Versión 2.0.1</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Layout;