
import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { SunIcon, ThermometerIcon, HumidityIcon } from './Icons';

interface GreetingWidgetProps {
  user: User;
}

const GreetingWidget: React.FC<GreetingWidgetProps> = ({ user }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
      const timer = setInterval(() => setTime(new Date()), 1000);
      return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 12) return "Bom dia";
    if (hour < 18) return "Boa tarde";
    return "Boa noite";
  };

  const formatDate = (date: Date) => {
      return date.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
  };

  return (
    <div className="bg-white/60 dark:bg-[#1E1E1E]/60 backdrop-blur-xl rounded-3xl p-6 md:p-8 flex flex-col justify-between h-full shadow-2xl border border-white/20 relative overflow-hidden group w-full transition-all duration-300 hover:bg-white/70 dark:hover:bg-[#1E1E1E]/70">
      {/* Decorative background blob */}
      <div className="absolute -top-20 -right-20 w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-cyan-400/30 to-blue-500/30 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
      
      <div className="relative z-10">
        <p className="text-cyan-600 dark:text-cyan-400 font-bold tracking-wider uppercase text-xs md:text-sm mb-2">{formatDate(time)}</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white leading-tight tracking-tight">
            {getGreeting()},<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-500">
                {user.nickname}.
            </span>
        </h2>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mt-6 relative z-10 gap-4">
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-yellow-100/50 dark:bg-yellow-500/20 rounded-2xl border border-yellow-500/10">
             <SunIcon className="w-8 h-8 md:w-10 md:h-10 text-yellow-600 dark:text-yellow-400" />
          </div>
          <div>
            <p className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tighter">24°</p>
            <p className="text-gray-600 dark:text-gray-300 font-medium text-sm">Campinas, SP</p>
          </div>
        </div>
        
        <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
            <div className="flex-1 sm:flex-none flex items-center justify-center sm:justify-end text-gray-700 dark:text-gray-300 bg-white/40 dark:bg-black/20 px-3 py-2 rounded-xl text-xs md:text-sm border border-white/10">
                <ThermometerIcon className="w-4 h-4 mr-2 text-cyan-500" />
                <span className="font-semibold whitespace-nowrap">Sensação 25°</span>
            </div>
            <div className="flex-1 sm:flex-none flex items-center justify-center sm:justify-end text-gray-700 dark:text-gray-300 bg-white/40 dark:bg-black/20 px-3 py-2 rounded-xl text-xs md:text-sm border border-white/10">
                <HumidityIcon className="w-4 h-4 mr-2 text-blue-500" />
                <span className="font-semibold whitespace-nowrap">Umidade 65%</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default GreetingWidget;
