import React from 'react';
import { Home, PieChart, CreditCard, LayoutDashboard, Settings, LogOut, ChevronRight, X } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const SidebarItem = ({ icon: Icon, label, active, onClick, isDark }) => (
  <button 
    onClick={onClick}
    className={twMerge(
      "flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-all duration-200 group relative",
      active 
        ? "bg-brand-primary text-white shadow-lg shadow-indigo-500/20" 
        : isDark 
          ? "text-gray-400 hover:bg-gray-800/50 hover:text-white"
          : "text-gray-600 hover:bg-gray-200 hover:text-gray-900"
    )}
  >
    <Icon className="w-5 h-5 flex-shrink-0" />
    <span className="font-medium">{label}</span>
    {active && (
      <span className="absolute right-2 top-1/2 -translate-y-1/2">
        <ChevronRight className="w-4 h-4 opacity-70" />
      </span>
    )}
  </button>
);

export const Sidebar = ({ isOpen, setIsOpen }) => {
  const { role, activeSection, setActiveSection, settings } = useFinance();
  const isDark = settings.darkMode;

  const menuItems = [
    { id: 'Dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'Transactions', icon: CreditCard, label: 'Transactions' },
    { id: 'Insights', icon: PieChart, label: 'Insights' },
    { id: 'Profile', icon: Home, label: 'Profile' },
    { id: 'Settings', icon: Settings, label: 'Settings' },
  ];

  const handleItemClick = (id) => {
    setActiveSection(id);
    setIsOpen(false);
  };

  return (
    <>
      <div className={twMerge(
        "fixed top-0 left-0 h-screen w-64 border-r flex flex-col p-6 z-30 transition-transform duration-300 lg:translate-x-0",
        isDark ? 'bg-bg-sidebar border-gray-800' : 'bg-white border-gray-200',
        isOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <div className="flex items-center justify-between mb-10 px-2">
          <div className="flex items-center gap-3 transition-transform hover:scale-105 cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-tr from-brand-primary to-purple-500 rounded-xl flex items-center justify-center shadow-lg transform rotate-6">
              <CreditCard className="text-white w-6 h-6" />
            </div>
            <span className={`text-lg md:text-xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>Finance<span className="text-brand-primary text-xs uppercase tracking-widest ml-1 opacity-80 hidden sm:inline">PRO</span></span>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-800"
          >
            <X className={isDark ? 'text-gray-400' : 'text-gray-600'} />
          </button>
        </div>

        <div className="space-y-4 flex-1">
          <p className={`text-[10px] font-bold uppercase tracking-widest px-4 mb-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Main Menu</p>
          {menuItems.slice(0, 3).map(item => (
            <SidebarItem 
              key={item.id}
              icon={item.icon}
              label={item.label}
              active={activeSection === item.id}
              onClick={() => handleItemClick(item.id)}
              isDark={isDark}
            />
          ))}
          
          <p className={`text-[10px] font-bold uppercase tracking-widest px-4 mb-2 mt-8 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Main Menu</p>
          {menuItems.slice(3).map(item => (
            <SidebarItem 
              key={item.id}
              icon={item.icon}
              label={item.label}
              active={activeSection === item.id}
              onClick={() => handleItemClick(item.id)}
              isDark={isDark}
            />
          ))}
        </div>

        <div className={`mt-auto pt-6 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
          <div className={`p-4 rounded-xl mb-6 relative overflow-hidden group ${isDark ? 'bg-gray-900/50' : 'bg-gray-100'}`}>
            <div className={`absolute inset-0 group-hover:bg-brand-primary/10 transition-colors ${isDark ? 'bg-brand-primary/5' : 'bg-brand-primary/5'}`} />
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Current Role</p>
            <div className="flex items-center justify-between mt-1">
              <span className={clsx(
                "text-sm font-bold",
                role === 'Admin' ? "text-emerald-400" : "text-amber-400"
              )}>{role}</span>
              <div className={clsx(
                "w-2 h-2 rounded-full animate-pulse",
                role === 'Admin' ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" : "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]"
              )} />
            </div>
          </div>
          <SidebarItem icon={LogOut} label="Log out" onClick={() => window.location.reload()} isDark={isDark} />
        </div>
      </div>
    </>
  );
};
