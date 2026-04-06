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
      className={`border rounded-2xl p-6 relative overflow-hidden group shadow-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}
    >
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-125 transition-transform duration-500">
        <DollarSign className="w-24 h-24 text-brand-primary" />
      </div>
      
      <div className="flex items-center justify-between mb-4">
        <span className={`text-sm font-medium tracking-wide uppercase ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{title}</span>
        <div className={`p-2 rounded-lg ${
          type === 'income' ? 'bg-emerald-500/10 text-emerald-400' : 
          type === 'expense' ? 'bg-rose-500/10 text-rose-400' : 
          'bg-brand-primary/10 text-brand-primary'
        }`}>
          <DollarSign className="w-5 h-5" />
        </div>
      </div>
      
      <div className="flex flex-col gap-1">
        <h3 className={`text-3xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>${amount.toLocaleString()}</h3>
        <div className="flex items-center gap-1.5 mt-2">
          <div className={`flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[11px] font-bold ${
            isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
          }`}>
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {Math.abs(trend)}%
          </div>
          <span className={`text-xs font-medium tracking-wide ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>than last month</span>
        </div>
      </div>
    </motion.div>
  );
};