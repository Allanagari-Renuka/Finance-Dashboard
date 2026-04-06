import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, User, Shield, ShieldCheck, LogOut, Settings, ChevronDown, X, Menu } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = ({ onMenuClick }) => {
  const { 
    role, setRole, searchTerm, setSearchTerm, 
    isLoggedIn, user, logout, setActiveSection,
    notifications, markNotificationRead, markAllNotificationsRead,
    settings
  } = useFinance();
  const isDark = settings.darkMode;
  
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const notificationRef = useRef(null);
  const profileRef = useRef(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleProfileClick = () => {
    setActiveSection('Profile');
    setShowProfileMenu(false);
  };

  const handleSettingsClick = () => {
    setActiveSection('Settings');
    setShowProfileMenu(false);
  };

  const handleLogout = () => {
    logout();
    setShowProfileMenu(false);
  };

  return (
    <nav className={`h-14 md:h-16 border-b flex items-center justify-between px-3 md:px-6 lg:px-8 sticky top-0 z-30 ${isDark ? 'border-gray-800 bg-bg-sidebar/50' : 'border-gray-300 bg-white/80'} backdrop-blur-md`}>
      <div className="flex items-center gap-2 md:gap-4 flex-1 max-w-xl">
        <button 
          onClick={onMenuClick}
          className={`lg:hidden p-2 rounded-lg transition-all ${isDark ? 'text-gray-400 hover:text-white hover:bg-gray-800' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'}`}
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="relative w-full group hidden sm:block">
          <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 group-focus-within:text-brand-primary transition-colors ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
          <input 
            type="text" 
            placeholder="Search..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full border rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all duration-300 ${isDark ? 'bg-gray-900 border-gray-800 text-white' : 'bg-gray-100 border-gray-300 text-gray-900'}`}
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className={`absolute right-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-6">
        <div className={`flex items-center gap-1 md:gap-2 p-1 rounded-full border transition-colors cursor-pointer pr-2 md:pr-4 shadow-sm ${isDark ? 'bg-gray-900 border-gray-800 hover:border-gray-700' : 'bg-gray-200 border-gray-300 hover:border-gray-400'}`}>
          <button 
            onClick={() => setRole('Viewer')}
            className={`flex items-center gap-1 md:gap-2 px-2 md:px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${role === 'Viewer' ? 'bg-amber-100 text-amber-700 shadow-sm shadow-amber-500/20' : isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Viewer</span>
          </button>
          <button 
            onClick={() => setRole('Admin')}
            className={`flex items-center gap-1 md:gap-2 px-2 md:px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${role === 'Admin' ? 'bg-emerald-100 text-emerald-700 shadow-sm shadow-emerald-500/20' : isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Admin</span>
          </button>
        </div>

        <div className="relative" ref={notificationRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className={`relative p-2 rounded-full transition-all duration-300 ${isDark ? 'text-gray-400 hover:text-white hover:bg-gray-800' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'}`}
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className={`absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 border-2 rounded-full ${isDark ? 'border-gray-900' : 'border-white'}`} />
            )}
          </button>
          
          <AnimatePresence>
            {showNotifications && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className={`absolute right-0 top-full mt-2 w-80 border rounded-xl shadow-2xl overflow-hidden z-50 ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}
              >
                <div className={`p-4 border-b flex items-center justify-between ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                  <h3 className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Notifications</h3>
                  {unreadCount > 0 && (
                    <button 
                      onClick={markAllNotificationsRead}
                      className="text-xs text-brand-primary hover:underline"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.length > 0 ? notifications.map(n => (
                    <div 
                      key={n.id}
                      onClick={() => markNotificationRead(n.id)}
                      className={`p-4 border-b cursor-pointer transition-colors ${isDark ? 'border-gray-800/50 hover:bg-gray-800/50' : 'border-gray-200 hover:bg-gray-100'} ${!n.read ? (isDark ? 'bg-gray-800/30' : 'bg-gray-50') : ''}`}
                    >
                      <div className="flex items-start gap-3">
                        {!n.read && <div className="w-2 h-2 bg-brand-primary rounded-full mt-2 flex-shrink-0" />}
                        <div className="flex-1">
                          <p className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{n.title}</p>
                          <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{n.message}</p>
                          <p className={`text-[10px] mt-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{n.date}</p>
                        </div>
                      </div>
                    </div>
                  )) : (
                    <div className="p-8 text-center text-gray-500">
                      <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">No notifications</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative" ref={profileRef}>
          {isLoggedIn ? (
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className={`flex items-center gap-3 pl-4 border-l hover:bg-gray-800/50 py-1 pr-2 rounded-lg transition-all ${isDark ? 'border-gray-800' : 'border-gray-300'}`}
            >
              <div className="text-right">
                <p className={`text-xs font-bold tracking-wide ${isDark ? 'text-white' : 'text-gray-900'}`}>{user?.name || 'User'}</p>
                <p className={`text-[10px] font-medium ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>Wealth Prime</p>
              </div>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-primary to-indigo-400 flex items-center justify-center p-0.5 shadow-lg">
                <div className={`w-full h-full rounded-[10px] flex items-center justify-center overflow-hidden ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
                  {user?.avatar ? (
                    <img src={user.avatar} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <User className="text-brand-primary w-5 h-5" />
                  )}
                </div>
              </div>
              <ChevronDown className={`w-4 h-4 transition-transform ${showProfileMenu ? 'rotate-180' : ''} ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
            </button>
          ) : (
            <button 
              onClick={() => setActiveSection('Login')}
              className="flex items-center gap-2 px-4 py-2 bg-brand-primary hover:bg-brand-primary/90 text-white text-sm font-bold rounded-lg transition-all"
            >
              <User className="w-4 h-4" />
              Login
            </button>
          )}

          <AnimatePresence>
            {showProfileMenu && isLoggedIn && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className={`absolute right-0 top-full mt-2 w-48 border rounded-xl shadow-2xl overflow-hidden z-50 ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}
              >
                <button 
                  onClick={handleProfileClick}
                  className={`w-full flex items-center gap-3 p-3 hover:bg-gray-800 hover:text-white transition-colors ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
                >
                  <User className="w-4 h-4" />
                  <span className="text-sm font-medium">Profile</span>
                </button>
                <button 
                  onClick={handleSettingsClick}
                  className={`w-full flex items-center gap-3 p-3 hover:bg-gray-800 hover:text-white transition-colors ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
                >
                  <Settings className="w-4 h-4" />
                  <span className="text-sm font-medium">Settings</span>
                </button>
                <div className={`border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`} />
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 p-3 text-rose-400 hover:bg-rose-500/10 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm font-medium">Log out</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
};