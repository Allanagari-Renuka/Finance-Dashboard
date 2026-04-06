import React from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';
import { useFinance } from '../../context/FinanceContext';

export const SummaryCard = ({ title, amount, trend, type }) => {
  const { settings } = useFinance();
  const isDark = settings.darkMode;
  const isPositive = trend > 0;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className={`border rounded-xl md:rounded-2xl p-4 md:p-6 relative overflow-hidden group shadow-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}
    >
      <div className="absolute top-0 right-0 p-3 md:p-4 opacity-5 group-hover:scale-125 transition-transform duration-500">
        <DollarSign className="w-16 md:w-24 h-16 md:h-24 text-brand-primary" />
      </div>
      
      <div className="flex items-center justify-between mb-3 md:mb-4">
        <span className={`text-xs md:text-sm font-medium tracking-wide uppercase ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{title}</span>
        <div className={`p-1.5 md:p-2 rounded-lg ${
          type === 'income' ? 'bg-emerald-500/10 text-emerald-400' : 
          type === 'expense' ? 'bg-rose-500/10 text-rose-400' : 
          'bg-brand-primary/10 text-brand-primary'
        }`}>
          <DollarSign className="w-4 md:w-5 h-4 md:h-5" />
        </div>
      </div>
      
      <div className="flex flex-col gap-1">
        <h3 className={`text-2xl md:text-3xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>${amount.toLocaleString()}</h3>
        <div className="flex items-center gap-1.5 mt-1 md:mt-2">
          <div className={`flex items-center gap-0.5 px-1.5 md:px-2 py-0.5 rounded-full text-[10px] md:text-[11px] font-bold ${
            isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
          }`}>
            {isPositive ? <TrendingUp className="w-2.5 md:w-3 h-2.5 md:h-3" /> : <TrendingDown className="w-2.5 md:w-3 h-2.5 md:h-3" />}
            {Math.abs(trend)}%
          </div>
          <span className={`text-[10px] md:text-xs font-medium tracking-wide ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>than last month</span>
        </div>
      </div>
    </motion.div>
  );
};