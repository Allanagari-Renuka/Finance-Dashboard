import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Edit2, Trash2, ArrowUpRight, ArrowDownLeft, Filter, MoreHorizontal, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const TransactionTable = ({ onEdit }) => {
  const { allTransactions, searchTerm, deleteTransaction, role, filterType, setFilterType, filterCategory, setFilterCategory, settings } = useFinance();
  const isDark = settings.darkMode;
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });

  const normalizedSearchTerm = searchTerm.trim().toLowerCase();
  const filteredTransactions = allTransactions.filter(t => {
    const matchesType = filterType === 'All' || t.type === filterType.toLowerCase();
    const matchesCategory = filterCategory === 'All' || t.category === filterCategory;
    if (!normalizedSearchTerm) {
      return matchesType && matchesCategory;
    }
    const matchesSearch = t.description.toLowerCase().includes(normalizedSearchTerm) ||
                          t.category.toLowerCase().includes(normalizedSearchTerm) ||
                          t.type.toLowerCase().includes(normalizedSearchTerm) ||
                          t.date.toLowerCase().includes(normalizedSearchTerm) ||
                          t.amount.toString().includes(normalizedSearchTerm);
    return matchesSearch && matchesType && matchesCategory;
  });

  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
    if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const categories = ['All', 'Salary', 'Food', 'Travel', 'Shopping', 'Bills', 'Freelance'];

  return (
    <div className={`border rounded-2xl overflow-hidden shadow-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
      <div className={`p-4 md:p-6 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0 backdrop-blur-md sticky top-0 z-10 ${isDark ? 'border-gray-800 bg-gray-900/50' : 'border-gray-200 bg-gray-50/50'}`}>
        <h3 className={`text-sm font-bold tracking-widest uppercase opacity-70 ${isDark ? 'text-white' : 'text-gray-700'}`}>Recent Activity</h3>
        <div className="flex items-center gap-2 md:gap-4 flex-wrap">
          <div className={`flex items-center gap-2 p-1.5 rounded-lg border transition-all ${isDark ? 'bg-gray-800/50 border-gray-700/50 hover:bg-gray-800' : 'bg-gray-100 border-gray-300 hover:bg-gray-200'}`}>
            <Filter className={`w-3.5 h-3.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className={`bg-transparent text-xs focus:outline-none cursor-pointer font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
            >
              <option value="All">All Types</option>
              <option value="Income">Income</option>
              <option value="Expense">Expense</option>
            </select>
          </div>
          
          <div className={`flex items-center gap-2 p-1.5 rounded-lg border transition-all ${isDark ? 'bg-gray-800/50 border-gray-700/50 hover:bg-gray-800' : 'bg-gray-100 border-gray-300 hover:bg-gray-200'}`}>
            <select 
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className={`bg-transparent text-xs focus:outline-none cursor-pointer font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
            >
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left min-w-[600px]">
          <thead className={`text-[10px] uppercase tracking-widest font-bold ${isDark ? 'bg-gray-800/30 text-gray-500' : 'bg-gray-100 text-gray-500'}`}>
            <tr>
              <th className={`px-4 md:px-6 py-3 md:py-4 cursor-pointer transition-colors ${isDark ? 'hover:text-white' : 'hover:text-gray-900'}`} onClick={() => requestSort('date')}>Date {sortConfig.key === 'date' && (sortConfig.direction === 'asc' ? '↑' : '↓')}</th>
              <th className="px-4 md:px-6 py-3 md:py-4">Transaction</th>
              <th className="px-4 md:px-6 py-3 md:py-4">Category</th>
              <th className={`px-4 md:px-6 py-3 md:py-4 cursor-pointer transition-colors ${isDark ? 'hover:text-white' : 'hover:text-gray-900'}`} onClick={() => requestSort('amount')}>Amount {sortConfig.key === 'amount' && (sortConfig.direction === 'asc' ? '↑' : '↓')}</th>
              <th className="px-4 md:px-6 py-3 md:py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${isDark ? 'divide-gray-800/50' : 'divide-gray-200'}`}>
            <AnimatePresence>
              {sortedTransactions.length > 0 ? sortedTransactions.map((t) => (
                <motion.tr 
                  key={t.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className={`transition-colors ${isDark ? 'hover:bg-gray-800/40' : 'hover:bg-gray-50'} group`}
                >
                  <td className={`px-4 md:px-6 py-3 md:py-4 text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{t.date}</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">
                    <div className="flex items-center gap-2 md:gap-3">
                      <div className={`p-1.5 md:p-2 rounded-lg md:rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 ${
                        t.type === 'income' ? 'bg-emerald-500/10' : 'bg-rose-500/10'
                      }`}>
                        {t.type === 'income' ? 
                          <ArrowUpRight className="w-3 md:w-4 h-3 md:h-4 text-emerald-400" /> : 
                          <ArrowDownLeft className="w-3 md:w-4 h-3 md:h-4 text-rose-400" />
                        }
                      </div>
                      <span className={`text-xs md:text-sm font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>{t.description}</span>
                    </div>
                  </td>
                  <td className="px-4 md:px-6 py-3 md:py-4">
                    <span className={`px-2 md:px-2.5 py-0.5 md:py-1 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-wider ${isDark ? 'bg-gray-800 text-gray-300 border border-gray-700' : 'bg-gray-200 text-gray-700 border border-gray-300'}`}>
                      {t.category}
                    </span>
                  </td>
                  <td className="px-4 md:px-6 py-3 md:py-4">
                    <span className={`text-xs md:text-sm font-bold tracking-tight ${
                      t.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                    }`}>
                      {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-4 md:px-6 py-3 md:py-4 text-right">
                    {role === 'Admin' ? (
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button 
                          onClick={() => onEdit(t)}
                          className={`p-2 rounded-lg transition-all shadow-sm ${isDark ? 'text-gray-400 hover:text-white hover:bg-gray-700' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200'}`}
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => deleteTransaction(t.id)}
                          className={`p-2 rounded-lg transition-all shadow-sm ${isDark ? 'text-gray-400 hover:text-rose-400 hover:bg-rose-400/10' : 'text-gray-500 hover:text-rose-500 hover:bg-rose-50'}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <MoreHorizontal className={`w-4 h-4 inline-block opacity-40 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
                    )}
                  </td>
                </motion.tr>
              )) : (
                <tr>
                  <td colSpan="5" className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center gap-3 opacity-40">
                      <Search className="w-12 h-12 text-gray-500" />
                      <p className="text-sm font-bold tracking-widest uppercase">No transactions found</p>
                    </div>
                  </td>
                </tr>
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
};