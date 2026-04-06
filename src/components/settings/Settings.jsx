import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { motion } from 'framer-motion';
import { 
  Settings as SettingsIcon, 
  Bell, 
  Lock, 
  Palette, 
  Globe, 
  Moon, 
  Sun, 
  Shield, 
  Save,
  Check
} from 'lucide-react';

export const Settings = () => {
  const { role, setRole, settings, updateSettings } = useFinance();
  const [saved, setSaved] = useState(false);

  const handleToggle = (key) => {
    updateSettings({ [key]: !settings[key] });
    setSaved(false);
  };

  const handleChange = (key, value) => {
    updateSettings({ [key]: value });
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-white tracking-tighter mb-1 gradient-text">
          Settings
        </h1>
        <p className="text-xs md:text-sm text-gray-500 font-bold uppercase tracking-widest opacity-60">
          Customize your experience and preferences.
        </p>
      </div>

      {/* Appearance */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-xl">
        <h3 className="text-base md:text-lg font-bold text-white mb-4 md:mb-6 flex items-center gap-2">
          <Palette className="w-5 h-5 text-brand-primary" />
          Appearance
        </h3>
        
        <div className="flex items-center justify-between p-3 md:p-4 bg-gray-800/30 rounded-xl border border-gray-700/50">
          <div className="flex items-center gap-3 md:gap-4">
            <div className={`w-10 md:w-12 h-10 md:h-12 rounded-xl flex items-center justify-center ${settings.darkMode ? 'bg-indigo-500/20' : 'bg-amber-500/20'}`}>
              {settings.darkMode ? <Moon className="w-5 md:w-6 h-5 md:h-6 text-indigo-400" /> : <Sun className="w-5 md:w-6 h-5 md:h-6 text-amber-400" />}
            </div>
            <div>
              <p className="text-sm font-bold text-white">Dark Mode</p>
              <p className="text-xs text-gray-400 hidden sm:block">Use dark theme across the application</p>
            </div>
          </div>
          <button 
            onClick={() => handleToggle('darkMode')}
            className={`w-10 md:w-12 h-5 md:h-6 rounded-full transition-all duration-300 ${settings.darkMode ? 'bg-brand-primary' : 'bg-gray-600'}`}
          >
            <div className={`w-4 md:w-5 h-4 md:h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 ${settings.darkMode ? 'translate-x-5 md:translate-x-6' : 'translate-x-0.5'}`} />
          </button>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-xl">
        <h3 className="text-base md:text-lg font-bold text-white mb-4 md:mb-6 flex items-center gap-2">
          <Bell className="w-5 h-5 text-brand-primary" />
          Notifications
        </h3>
        
        <div className="space-y-3 md:space-y-4">
          <div className="flex items-center justify-between p-3 md:p-4 bg-gray-800/30 rounded-xl border border-gray-700/50">
            <div>
              <p className="text-sm font-bold text-white">Push Notifications</p>
              <p className="text-xs text-gray-400 hidden md:block">Receive push notifications for important updates</p>
            </div>
            <button 
              onClick={() => handleToggle('notifications')}
              className={`w-10 md:w-12 h-5 md:h-6 rounded-full transition-all duration-300 ${settings.notifications ? 'bg-brand-primary' : 'bg-gray-600'}`}
            >
              <div className={`w-4 md:w-5 h-4 md:h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 ${settings.notifications ? 'translate-x-5 md:translate-x-6' : 'translate-x-0.5'}`} />
            </button>
          </div>
          
          <div className="flex items-center justify-between p-3 md:p-4 bg-gray-800/30 rounded-xl border border-gray-700/50">
            <div>
              <p className="text-sm font-bold text-white">Email Alerts</p>
              <p className="text-xs text-gray-400 hidden md:block">Receive email alerts for transactions and insights</p>
            </div>
            <button 
              onClick={() => handleToggle('emailAlerts')}
              className={`w-10 md:w-12 h-5 md:h-6 rounded-full transition-all duration-300 ${settings.emailAlerts ? 'bg-brand-primary' : 'bg-gray-600'}`}
            >
              <div className={`w-4 md:w-5 h-4 md:h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 ${settings.emailAlerts ? 'translate-x-5 md:translate-x-6' : 'translate-x-0.5'}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Regional Settings */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-xl">
        <h3 className="text-base md:text-lg font-bold text-white mb-4 md:mb-6 flex items-center gap-2">
          <Globe className="w-5 h-5 text-brand-primary" />
          Regional Settings
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
          <div className="p-3 md:p-4 bg-gray-800/30 rounded-xl border border-gray-700/50">
            <label className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-widest block mb-2">Language</label>
            <select 
              value={settings.language}
              onChange={(e) => handleChange('language', e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg py-1.5 md:py-2 px-2 md:px-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            >
              <option value="English">English</option>
              <option value="Spanish">Spanish</option>
              <option value="French">French</option>
              <option value="German">German</option>
            </select>
          </div>
          
          <div className="p-3 md:p-4 bg-gray-800/30 rounded-xl border border-gray-700/50">
            <label className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-widest block mb-2">Currency</label>
            <select 
              value={settings.currency}
              onChange={(e) => handleChange('currency', e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg py-1.5 md:py-2 px-2 md:px-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="JPY">JPY (¥)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Security */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-xl">
        <h3 className="text-base md:text-lg font-bold text-white mb-4 md:mb-6 flex items-center gap-2">
          <Lock className="w-5 h-5 text-brand-primary" />
          Security
        </h3>
        
        <div className="flex items-center justify-between p-3 md:p-4 bg-gray-800/30 rounded-xl border border-gray-700/50">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="w-10 md:w-12 h-10 md:h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center">
              <Shield className="w-5 md:w-6 h-5 md:h-6 text-emerald-400" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Two-Factor Auth</p>
              <p className="text-xs text-gray-400 hidden md:block">Add an extra layer of security</p>
            </div>
          </div>
          <button 
            onClick={() => handleToggle('twoFactorAuth')}
            className={`w-10 md:w-12 h-5 md:h-6 rounded-full transition-all duration-300 ${settings.twoFactorAuth ? 'bg-brand-primary' : 'bg-gray-600'}`}
          >
            <div className={`w-4 md:w-5 h-4 md:h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 ${settings.twoFactorAuth ? 'translate-x-5 md:translate-x-6' : 'translate-x-0.5'}`} />
          </button>
        </div>
      </div>

      {/* Role Switcher */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-xl">
        <h3 className="text-base md:text-lg font-bold text-white mb-4 md:mb-6 flex items-center gap-2">
          <SettingsIcon className="w-5 h-5 text-brand-primary" />
          Demo Controls
        </h3>
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 md:p-4 bg-gray-800/30 rounded-xl border border-gray-700/50">
          <div>
            <p className="text-sm font-bold text-white">Current Role</p>
            <p className="text-xs text-gray-400">Switch between Admin and Viewer</p>
          </div>
          <div className="flex items-center gap-2 bg-gray-800 p-1 rounded-lg border border-gray-700">
            <button 
              onClick={() => setRole('Viewer')}
              className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${role === 'Viewer' ? 'bg-amber-100 text-amber-700' : 'text-gray-400 hover:text-white'}`}
            >
              Viewer
            </button>
            <button 
              onClick={() => setRole('Admin')}
              className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${role === 'Admin' ? 'bg-emerald-100 text-emerald-700' : 'text-gray-400 hover:text-white'}`}
            >
              Admin
            </button>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button 
          onClick={handleSave}
          className={`flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-xl font-bold transition-all duration-300 ${
            saved 
              ? 'bg-emerald-500 text-white' 
              : 'bg-brand-primary hover:bg-brand-primary/90 text-white'
          }`}
        >
          {saved ? <Check className="w-4 md:w-5 h-4 md:h-5" /> : <Save className="w-4 md:w-5 h-4 md:h-5" />}
          {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
};