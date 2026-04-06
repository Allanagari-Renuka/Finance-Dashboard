import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockTransactions } from '../data/mockData';

const FinanceContext = createContext();

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('Finance Dashboard_transactions');
    return saved ? JSON.parse(saved) : mockTransactions;
  });
  
  const [role, setRole] = useState('Admin');
  const [activeSection, setActiveSection] = useState('Dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('Finance Dashboard_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('Finance Dashboard_user') !== null;
  });

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('Finance Dashboard_settings');
    return saved ? JSON.parse(saved) : {
      darkMode: true,
      notifications: true,
      emailAlerts: true,
      language: 'English',
      currency: 'USD',
      twoFactorAuth: false,
    };
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('Finance Dashboard_notifications');
    return saved ? JSON.parse(saved) : [
      { id: 1, title: 'New Transaction', message: 'You received $500 from Salary', date: '2026-04-06', read: false },
      { id: 2, title: 'Bill Reminder', message: 'Electricity bill due in 3 days', date: '2026-04-05', read: false },
      { id: 3, title: 'Savings Goal', message: 'You reached 75% of your savings goal!', date: '2026-04-04', read: true },
    ];
  });

  useEffect(() => {
    localStorage.setItem('Finance Dashboard_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('Finance Dashboard_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('Finance Dashboard_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('Finance Dashboard_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const login = (email, password) => {
    const pendingUser = localStorage.getItem('Finance Dashboard_pending_user');
    if (pendingUser) {
      const pending = JSON.parse(pendingUser);
      if (pending.email === email && pending.password === password) {
        const userData = {
          id: Date.now(),
          email: pending.email,
          name: pending.name,
          avatar: null
        };
        setUser(userData);
        setIsLoggedIn(true);
        localStorage.removeItem('Finance Dashboard_pending_user');
        return { success: true };
      }
    }
    
    if (email && password) {
      const userData = {
        id: Date.now(),
        email,
        name: email.split('@')[0],
        avatar: null
      };
      setUser(userData);
      setIsLoggedIn(true);
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const signup = (name, email, password) => {
    if (name && email && password) {
      localStorage.setItem('Finance Dashboard_pending_user', JSON.stringify({ name, email, password }));
      return { success: true };
    }
    return { success: false, error: 'Please fill all fields' };
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setActiveSection('Dashboard');
  };

  const updateSettings = (newSettings) => {
    setSettings({ ...settings, ...newSettings });
  };

  const markNotificationRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllNotificationsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const addTransaction = (transaction) => {
    if (role !== 'Admin') return;
    const newTransaction = {
      ...transaction,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const deleteTransaction = (id) => {
    if (role !== 'Admin') return;
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const updateTransaction = (updated) => {
    if (role !== 'Admin') return;
    setTransactions(transactions.map(t => (t.id === updated.id ? updated : t)));
  };

  const normalizedSearchTerm = searchTerm.trim().toLowerCase();

  const filteredTransactions = transactions.filter(t => {
    if (!normalizedSearchTerm) {
      const matchesType = filterType === 'All' || t.type === filterType.toLowerCase();
      const matchesCategory = filterCategory === 'All' || t.category === filterCategory;
      return matchesType && matchesCategory;
    }

    const matchesSearch = t.description.toLowerCase().includes(normalizedSearchTerm) ||
                          t.category.toLowerCase().includes(normalizedSearchTerm) ||
                          t.type.toLowerCase().includes(normalizedSearchTerm) ||
                          t.date.toLowerCase().includes(normalizedSearchTerm) ||
                          t.amount.toString().includes(normalizedSearchTerm);
    const matchesType = filterType === 'All' || t.type === filterType.toLowerCase();
    const matchesCategory = filterCategory === 'All' || t.category === filterCategory;
    return matchesSearch && matchesType && matchesCategory;
  });

  const totals = transactions.reduce((acc, current) => {
    if (current.type === 'income') {
      acc.income += current.amount;
      acc.balance += current.amount;
    } else {
      acc.expenses += current.amount;
      acc.balance -= current.amount;
    }
    return acc;
  }, { income: 0, expenses: 0, balance: 0 });

  return (
    <FinanceContext.Provider value={{
      transactions: filteredTransactions,
      allTransactions: transactions,
      role,
      setRole,
      activeSection,
      setActiveSection,
      searchTerm,
      setSearchTerm,
      filterType,
      setFilterType,
      filterCategory,
      setFilterCategory,
      addTransaction,
      deleteTransaction,
      updateTransaction,
      totals,
      user,
      setUser,
      isLoggedIn,
      setIsLoggedIn,
      login,
      signup,
      logout,
      settings,
      updateSettings,
      notifications,
      markNotificationRead,
      markAllNotificationsRead
    }}>
      {children}
    </FinanceContext.Provider>
  );
};