import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Users, Shield, Bell, Lock } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import UserManagement from '@/components/config/UserManagement';
import PolicySettings from '@/components/config/PolicySettings';
import NotificationSettings from '@/components/config/NotificationSettings';

const Configuration = () => {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">Configuración</h1>
          <p className="text-gray-400 mt-1">Gestión de usuarios, políticas y configuraciones del sistema</p>
        </div>
      </motion.div>

      <Tabs defaultValue="users" className="w-full">
        <TabsList className="bg-[#121212] border border-[#007BFF]/30">
          <TabsTrigger value="users" className="data-[state=active]:bg-[#007BFF]">
            <Users className="w-4 h-4 mr-2" />
            Usuarios y Roles
          </TabsTrigger>
          <TabsTrigger value="policies" className="data-[state=active]:bg-[#007BFF]">
            <Shield className="w-4 h-4 mr-2" />
            Políticas de Seguridad
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-[#007BFF]">
            <Bell className="w-4 h-4 mr-2" />
            Notificaciones
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="mt-6">
          <UserManagement />
        </TabsContent>

        <TabsContent value="policies" className="mt-6">
          <PolicySettings />
        </TabsContent>

        <TabsContent value="notifications" className="mt-6">
          <NotificationSettings />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Configuration;