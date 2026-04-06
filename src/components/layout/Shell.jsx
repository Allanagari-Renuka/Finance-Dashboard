import React from 'react';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { motion } from 'framer-motion';
import { useFinance } from '../../context/FinanceContext';

export const Shell = ({ children }) => {
  const { settings } = useFinance();
  const isDark = settings.darkMode;

  return (
    <div className={`flex min-h-screen font-inter ${isDark ? 'bg-gray-950' : 'bg-gray-100'}`}>
      <Sidebar />
      <div className={`flex-1 flex flex-col ml-64 ${isDark ? 'bg-gray-950' : 'bg-gray-100'}`}>
        <Navbar />
        <main className={`flex-1 p-8 overflow-y-auto ${isDark ? '' : 'bg-gray-100'}`}>
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-7xl mx-auto space-y-12"
          >
            {children}
          </motion.div>
        </main>
        
        <footer className={`p-8 border-t flex justify-between items-center text-[10px] uppercase tracking-widest font-bold opacity-40 ${isDark ? 'border-gray-900 text-gray-500' : 'border-gray-300 text-gray-500'}`}>
          <p>© 2026 Finance Dashboard Finance • All Systems Operational</p>
          <div className="flex gap-6">
            <span className={`hover:text-brand-primary transition-colors cursor-pointer ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>Security</span>
            <span className={`hover:text-brand-primary transition-colors cursor-pointer ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>Terms</span>
            <span className={`hover:text-brand-primary transition-colors cursor-pointer ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>API Docs</span>
          </div>
        </footer>
      </div>
    </div>
  );
};
