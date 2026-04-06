import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { motion } from 'framer-motion';
import { useFinance } from '../../context/FinanceContext';
import { Menu, X } from 'lucide-react';

export const Shell = ({ children }) => {
  const { settings } = useFinance();
  const isDark = settings.darkMode;
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={`flex min-h-screen font-inter ${isDark ? 'bg-gray-950' : 'bg-gray-100'}`}>
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className={`flex-1 flex flex-col lg:ml-64 transition-all duration-300 ${isDark ? 'bg-gray-950' : 'bg-gray-100'}`}>
        <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className={`flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto ${isDark ? '' : 'bg-gray-100'}`}>
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-7xl mx-auto space-y-8 lg:space-y-12"
          >
            {children}
          </motion.div>
        </main>
        
        <footer className={`p-4 md:p-8 border-t flex flex-col md:flex-row justify-between items-center gap-2 md:gap-0 text-[10px] uppercase tracking-widest font-bold opacity-40 ${isDark ? 'border-gray-900 text-gray-500' : 'border-gray-300 text-gray-500'}`}>
          <p>© 2026 Finance Dashboard • All Systems Operational</p>
          <div className="flex gap-4 md:gap-6">
            <span className={`hover:text-brand-primary transition-colors cursor-pointer ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>Security</span>
            <span className={`hover:text-brand-primary transition-colors cursor-pointer ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>Terms</span>
            <span className={`hover:text-brand-primary transition-colors cursor-pointer ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>API Docs</span>
          </div>
        </footer>
      </div>
      
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-10 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};
