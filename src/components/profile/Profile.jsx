import React, { useState, useRef } from 'react';
import { User, Mail, Phone, MapPin, Calendar, CreditCard, Shield, Edit2, Camera, X, Check } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { motion } from 'framer-motion';

export const Profile = () => {
  const { totals, allTransactions, user, setUser, settings } = useFinance();
  const isDark = settings.darkMode;
  const fileInputRef = useRef(null);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState({
    name: '',
    email: '',
    phone: '',
    location: ''
  });
  const [avatarPreview, setAvatarPreview] = useState(null);

  const stats = [
    { label: 'Total Transactions', value: allTransactions.length },
    { label: 'Total Income', value: `$${totals.income.toLocaleString()}` },
    { label: 'Total Expenses', value: `$${totals.expenses.toLocaleString()}` },
    { label: 'Current Balance', value: `$${totals.balance.toLocaleString()}` },
  ];

  const userName = user?.name || 'User';
  const userEmail = user?.email || 'user@email.com';

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
        setUser({ ...user, avatar: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditClick = () => {
    setEditedUser({
      name: userName,
      email: userEmail,
      phone: '+91 98765 43210',
      location: 'Mumbai, Maharashtra'
    });
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    setUser({
      ...user,
      name: editedUser.name,
      email: editedUser.email
    });
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h1 className={`text-2xl md:text-3xl lg:text-4xl font-black tracking-tighter mb-1 gradient-text ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Profile
        </h1>
        <p className={`text-xs md:text-sm font-bold uppercase tracking-widest opacity-60 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
          Manage your account and personal information.
        </p>
      </div>

      {/* Profile Header */}
      <div className={`border rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8 shadow-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
        <div className="flex flex-col sm:flex-row items-start gap-4 md:gap-6">
          <div className="relative self-center sm:self-start">
            <div className="w-20 md:w-28 h-20 md:h-28 rounded-xl md:rounded-2xl bg-gradient-to-tr from-brand-primary to-indigo-400 p-1 shadow-lg">
              <div className={`w-full h-full rounded-xl flex items-center justify-center overflow-hidden ${isDark ? 'bg-gray-900' : 'bg-gray-100'}`}>
                {avatarPreview || user?.avatar ? (
                  <img src={avatarPreview || user.avatar} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-10 md:w-12 h-10 md:h-12 text-brand-primary" />
                )}
              </div>
            </div>
            <button 
              onClick={handleCameraClick}
              className="absolute -bottom-1 -right-1 w-6 md:w-8 h-6 md:h-8 bg-brand-primary rounded-full flex items-center justify-center shadow-lg hover:bg-brand-primary/90 transition-colors"
            >
              <Camera className="w-3 md:w-4 h-3 md:h-4 text-white" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
          
          <div className="flex-1 w-full">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedUser.name}
                    onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
                    className={`text-lg md:text-2xl font-bold border rounded-lg px-2 py-1 ${isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-gray-100 border-gray-300 text-gray-900'}`}
                  />
                ) : (
                  <h2 className={`text-xl md:text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>{userName}</h2>
                )}
                <p className={`text-xs md:text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Wealth Prime Member</p>
              </div>
              {isEditing ? (
                <div className="flex items-center gap-2">
                  <button 
                    onClick={handleCancelEdit}
                    className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors ${isDark ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'}`}
                  >
                    <X className="w-3 md:w-4 h-3 md:h-4" />
                    Cancel
                  </button>
                  <button 
                    onClick={handleSaveEdit}
                    className="flex items-center gap-2 px-3 md:px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-xs md:text-sm font-medium text-white transition-colors"
                  >
                    <Check className="w-3 md:w-4 h-3 md:h-4" />
                    Save
                  </button>
                </div>
              ) : (
                <button 
                  onClick={handleEditClick}
                  className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors ${isDark ? 'bg-gray-800 hover:bg-gray-700 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'}`}
                >
                  <Edit2 className="w-3 md:w-4 h-3 md:h-4" />
                  Edit
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 lg:gap-6 mt-4 md:mt-8">
              {stats.map((stat, index) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-3 md:p-4 rounded-xl border ${isDark ? 'bg-gray-800/50 border-gray-700/50' : 'bg-gray-100 border-gray-200'}`}
                >
                  <p className={`text-[9px] md:text-xs font-bold uppercase tracking-widest mb-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{stat.label}</p>
                  <p className={`text-sm md:text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{stat.value}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className={`border rounded-xl md:rounded-2xl p-4 md:p-6 shadow-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
        <h3 className={`text-base md:text-lg font-bold mb-4 md:mb-6 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          <User className="w-5 h-5 text-brand-primary" />
          Personal Information
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          <div className={`flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-xl border ${isDark ? 'bg-gray-800/30 border-gray-700/50' : 'bg-gray-50 border-gray-200'}`}>
            <div className="w-8 md:w-10 h-8 md:h-10 bg-brand-primary/10 rounded-lg flex items-center justify-center">
              <Mail className="w-4 md:w-5 h-4 md:h-5 text-brand-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-widest">Email</p>
              {isEditing ? (
                <input
                  type="email"
                  value={editedUser.email}
                  onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                  className={`text-xs md:text-sm font-medium border rounded-lg px-2 py-1 w-full ${isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                />
              ) : (
                <p className={`text-xs md:text-sm font-medium truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>{userEmail}</p>
              )}
            </div>
          </div>
          
          <div className={`flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-xl border ${isDark ? 'bg-gray-800/30 border-gray-700/50' : 'bg-gray-50 border-gray-200'}`}>
            <div className="w-8 md:w-10 h-8 md:h-10 bg-brand-primary/10 rounded-lg flex items-center justify-center">
              <Phone className="w-4 md:w-5 h-4 md:h-5 text-brand-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-widest">Phone</p>
              {isEditing ? (
                <input
                  type="tel"
                  value={editedUser.phone}
                  onChange={(e) => setEditedUser({ ...editedUser, phone: e.target.value })}
                  className={`text-xs md:text-sm font-medium border rounded-lg px-2 py-1 w-full ${isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                />
              ) : (
                <p className={`text-xs md:text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>+91 98765 43210</p>
              )}
            </div>
          </div>
          
          <div className={`flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-xl border ${isDark ? 'bg-gray-800/30 border-gray-700/50' : 'bg-gray-50 border-gray-200'}`}>
            <div className="w-8 md:w-10 h-8 md:h-10 bg-brand-primary/10 rounded-lg flex items-center justify-center">
              <MapPin className="w-4 md:w-5 h-4 md:h-5 text-brand-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-widest">Location</p>
              {isEditing ? (
                <input
                  type="text"
                  value={editedUser.location}
                  onChange={(e) => setEditedUser({ ...editedUser, location: e.target.value })}
                  className={`text-xs md:text-sm font-medium border rounded-lg px-2 py-1 w-full ${isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                />
              ) : (
                <p className={`text-xs md:text-sm font-medium truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>Mumbai, Maharashtra</p>
              )}
            </div>
          </div>
          
          <div className={`flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-xl border ${isDark ? 'bg-gray-800/30 border-gray-700/50' : 'bg-gray-50 border-gray-200'}`}>
            <div className="w-8 md:w-10 h-8 md:h-10 bg-brand-primary/10 rounded-lg flex items-center justify-center">
              <Calendar className="w-4 md:w-5 h-4 md:h-5 text-brand-primary" />
            </div>
            <div>
              <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-widest">Member Since</p>
              <p className={`text-xs md:text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>January 2026</p>
            </div>
          </div>
        </div>
      </div>

      {/* Account Type */}
      <div className={`border rounded-xl md:rounded-2xl p-4 md:p-6 shadow-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
        <h3 className={`text-base md:text-lg font-bold mb-4 md:mb-6 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          <CreditCard className="w-5 h-5 text-brand-primary" />
          Account Details
        </h3>
        
        <div className={`flex items-center justify-between p-3 md:p-4 rounded-xl border ${isDark ? 'bg-gray-800/30 border-gray-700/50' : 'bg-gray-50 border-gray-200'}`}>
          <div className="flex items-center gap-3 md:gap-4">
            <div className="w-10 md:w-12 h-10 md:h-12 bg-gradient-to-tr from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
              <Shield className="w-5 md:w-6 h-5 md:h-6 text-white" />
            </div>
            <div>
              <p className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Premium Account</p>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Full access to all features</p>
            </div>
          </div>
          <span className="px-2 md:px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] md:text-xs font-bold uppercase tracking-widest rounded-full">
            Active
          </span>
        </div>
      </div>
    </div>
  );
};