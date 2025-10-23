import React from 'react';
import { motion } from 'framer-motion';
import { Globe, MapPin } from 'lucide-react';

const ThreatMap = () => {
  const threats = [
    { country: 'China', attacks: 45, lat: 35, lng: 105 },
    { country: 'Rusia', attacks: 32, lat: 60, lng: 100 },
    { country: 'Estados Unidos', attacks: 28, lat: 38, lng: -97 },
    { country: 'Brasil', attacks: 15, lat: -10, lng: -55 },
    { country: 'Alemania', attacks: 12, lat: 51, lng: 10 },
  ];

  return (
    <div className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6">
      <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
        <Globe className="w-5 h-5 text-[#007BFF]" />
        Mapa de Amenazas Global
      </h2>
      <div className="relative h-96 bg-[#1E1E1E] rounded-lg overflow-hidden">
        <img alt="World map showing cybersecurity threat locations" src="https://images.unsplash.com/photo-1585858229735-cd08d8cb510d" />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-6">
            {threats.map((threat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2 }}
                className="bg-[#121212]/90 backdrop-blur-sm border border-[#007BFF]/30 rounded-lg p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-red-500" />
                  <span className="text-white font-semibold text-sm">{threat.country}</span>
                </div>
                <p className="text-2xl font-bold text-[#007BFF]">{threat.attacks}</p>
                <p className="text-xs text-gray-400">ataques detectados</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThreatMap;