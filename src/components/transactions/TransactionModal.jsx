import React, { useState, useEffect } from 'react';
import { X, DollarSign, Tag, FileText, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFinance } from '../../context/FinanceContext';

export const TransactionModal = ({ isOpen, onClose, onSubmit, initialData }) => {
  const { settings } = useFinance();
  const isDark = settings.darkMode;
  const [formData, setFormData] = useState({
    amount: '',
    category: 'Food',
    type: 'expense',
    description: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({ amount: '', category: 'Food', type: 'expense', description: '' });
    }
  }, [initialData, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...formData, amount: parseFloat(formData.amount) });
    onClose();
  };

  const categories = ['Salary', 'Food', 'Travel', 'Shopping', 'Bills', 'Freelance'];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className={`absolute inset-0 backdrop-blur-sm ${isDark ? 'bg-gray-900/80' : 'bg-gray-900/50'}`}
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className={`relative border rounded-2xl md:rounded-3xl w-full max-w-md max-h-[90vh] overflow-hidden shadow-2xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}
        >
          <div className={`p-4 md:p-6 border-b flex items-center justify-between ${isDark ? 'border-gray-800 bg-gray-800/20' : 'border-gray-200 bg-gray-100'}`}>
            <h3 className={`text-base md:text-lg font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {initialData ? 'Edit Transaction' : 'Add New Transaction'}
            </h3>
            <button 
              onClick={onClose}
              className={`p-1.5 md:p-2 rounded-full transition-all shadow-sm ${isDark ? 'hover:bg-gray-800 text-gray-400 hover:text-white' : 'hover:bg-gray-200 text-gray-500 hover:text-gray-900'}`}
            >
              <X className="w-4 md:w-5 h-4 md:h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-4 md:space-y-6 overflow-y-auto max-h-[calc(90vh-80px)]">
            <div className={`flex p-1 rounded-xl md:rounded-2xl border shadow-inner ${isDark ? 'bg-gray-800/50 border-gray-700/50' : 'bg-gray-100 border-gray-300'}`}>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, type: 'expense' })}
                className={`flex-1 py-2 md:py-3 rounded-lg md:rounded-xl text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                  formData.type === 'expense' 
                    ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20 scale-100' 
                    : isDark ? 'text-gray-400 hover:text-white scale-95 opacity-70' : 'text-gray-500 hover:text-gray-900 scale-95 opacity-70'
                }`}
              >
                Expense
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, type: 'income' })}
                className={`flex-1 py-2 md:py-3 rounded-lg md:rounded-xl text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                  formData.type === 'income' 
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 scale-100' 
                    : isDark ? 'text-gray-400 hover:text-white scale-95 opacity-70' : 'text-gray-500 hover:text-gray-900 scale-95 opacity-70'
                }`}
              >
                Income
              </button>
            </div>

            <div className="space-y-3 md:space-y-4">
              <div className="group">
                <label className={`text-[10px] font-bold uppercase tracking-widest ml-1 mb-1 block ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Amount</label>
                <div className="relative">
                  <DollarSign className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 group-focus-within:text-brand-primary transition-colors ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                  <input
                    type="number"
                    required
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className={`w-full border rounded-xl py-2.5 md:py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all duration-300 placeholder-gray-600 font-bold tracking-tight ${isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-gray-100 border-gray-300 text-gray-900'}`}
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div className="group">
                <label className={`text-[10px] font-bold uppercase tracking-widest ml-1 mb-1 block ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Category</label>
                <div className="relative">
                  <Tag className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 group-focus-within:text-brand-primary transition-colors ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className={`w-full border rounded-xl py-2.5 md:py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all duration-300 appearance-none font-medium ${isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-gray-100 border-gray-300 text-gray-900'}`}
                  >
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
              </div>

              <div className="group">
                <label className={`text-[10px] font-bold uppercase tracking-widest ml-1 mb-1 block ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Description</label>
                <div className="relative">
                  <FileText className={`absolute left-3 top-3 w-4 h-4 group-focus-within:text-brand-primary transition-colors ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className={`w-full border rounded-xl py-2.5 md:py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all duration-300 min-h-[80px] md:min-h-[100px] ${isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-gray-100 border-gray-300 text-gray-900'}`}
                    placeholder="What was this for?"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white font-bold py-3 md:py-4 rounded-xl md:rounded-2xl flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-indigo-500/20 active:scale-[0.98]"
            >
              <CheckCircle2 className="w-4 md:w-5 h-4 md:h-5" />
              {initialData ? 'Update Transaction' : 'Save Transaction'}
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};