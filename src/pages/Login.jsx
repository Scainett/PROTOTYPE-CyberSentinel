import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, User, Key } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/use-toast';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [mfaToken, setMfaToken] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (username && password) {
      toast({
        title: "¡Acceso concedido!",
        description: "Bienvenido a Cybersentinel",
      });
      setTimeout(() => onLogin(), 1000);
    } else {
      toast({
        title: "Error de autenticación",
        description: "Por favor completa todos los campos",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#0a0a0a]">
      <div className="absolute inset-0 cyber-grid opacity-20"></div>
      
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#007BFF] rounded-full"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              opacity: 0 
            }}
            animate={{ 
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0]
            }}
            transition={{ 
              duration: 3 + Math.random() * 2, 
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md p-8"
      >
        <div className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-8 glow-effect">
          <div className="flex flex-col items-center mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="mb-4"
            >
              <Shield className="w-16 h-16 text-[#007BFF]" />
            </motion.div>
            <h1 className="text-3xl font-bold text-white mb-2">Cybersentinel</h1>
            <p className="text-gray-400 text-sm">Sistema de Ciberdefensa Avanzado</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-gray-300 flex items-center gap-2">
                <User className="w-4 h-4" />
                Usuario
              </Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-[#1E1E1E] border-[#007BFF]/30 text-white focus:border-[#007BFF]"
                placeholder="Ingresa tu usuario"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-300 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Contraseña
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-[#1E1E1E] border-[#007BFF]/30 text-white focus:border-[#007BFF]"
                placeholder="Ingresa tu contraseña"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="mfa" className="text-gray-300 flex items-center gap-2">
                <Key className="w-4 h-4" />
                Token MFA
              </Label>
              <Input
                id="mfa"
                type="text"
                value={mfaToken}
                onChange={(e) => setMfaToken(e.target.value)}
                className="bg-[#1E1E1E] border-[#007BFF]/30 text-white focus:border-[#007BFF]"
                placeholder="000000"
                maxLength={6}
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-[#007BFF] hover:bg-[#0056b3] text-white font-semibold py-3"
            >
              Iniciar Sesión
            </Button>

            <div className="flex justify-between text-sm">
              <button 
                type="button"
                onClick={() => toast({ description: "Esta función no está implementada aún¡" })}
                className="text-[#007BFF] hover:underline"
              >
                ¿Olvidaste tu contraseña?
              </button>
              <button 
                type="button"
                onClick={() => toast({ description: "Esta función no está implementada aún! 🚀" })}
                className="text-[#007BFF] hover:underline"
              >
                Acceso Admin
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;