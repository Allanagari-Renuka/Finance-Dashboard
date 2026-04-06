import React, { useState } from 'react';
import { Shell } from './components/layout/Shell';
import { SummaryCard } from './components/dashboard/SummaryCard';
import { BalanceTrendChart, CategoryChart } from './components/dashboard/Charts';
import { TransactionTable } from './components/transactions/TransactionTable';
import { TransactionModal } from './components/transactions/TransactionModal';
import { Insights } from './components/insights/Insights';
import { Profile } from './components/profile/Profile';
import { Settings } from './components/settings/Settings';
import { Login } from './components/auth/Login';
import { useFinance } from './context/FinanceContext';
import { Plus, LayoutDashboard } from 'lucide-react';
import './App.css';

const DashboardContent = () => {
  const { totals, role, addTransaction, updateTransaction, settings } = useFinance();
  const isDark = settings.darkMode;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const handleAdd = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleSubmit = (data) => {
    if (editingTransaction) {
      updateTransaction({ ...data, id: editingTransaction.id });
    } else {
      addTransaction(data);
    }
  };

  return (
    <>
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 group">
        <div>
          <h1 className={`text-2xl md:text-3xl lg:text-4xl font-black tracking-tighter mb-1 gradient-text ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Financial Dashboard
          </h1>
          <p className={`text-xs md:text-sm font-bold uppercase tracking-widest opacity-60 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            Welcome back, your portfolio is up 12% this month.
          </p>
        </div>
        
        {role === 'Admin' && (
          <button 
            onClick={handleAdd}
            className="flex items-center gap-2 bg-brand-primary hover:bg-brand-primary/90 text-white font-bold py-2 md:py-3 px-4 md:px-6 rounded-xl md:rounded-2xl transition-all duration-300 shadow-lg shadow-indigo-500/25 active:scale-95 group"
          >
            <div className="bg-white/20 p-1 rounded-lg group-hover:rotate-90 transition-transform duration-500">
              <Plus className="w-4 h-4" />
            </div>
            <span className="text-sm md:text-base">Add Transaction</span>
          </button>
        )}
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        <SummaryCard title="Total Balance" amount={totals.balance} trend={12.5} type="balance" />
        <SummaryCard title="Total Income" amount={totals.income} trend={8.3} type="income" />
        <SummaryCard title="Total Expenses" amount={totals.expenses} trend={-2.1} type="expense" />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8 items-start">
        <div className="lg:col-span-2">
          <BalanceTrendChart />
        </div>
        <div>
          <CategoryChart />
        </div>
      </section>

      <section className={`border-y py-6 md:py-12 ${isDark ? 'border-gray-900' : 'border-gray-200'}`}>
        <Insights />
      </section>

      <section className="space-y-4 md:space-y-6">
        <div className="flex items-center gap-2">
          <LayoutDashboard className="w-5 h-5 text-indigo-400" />
          <h2 className={`text-sm font-bold tracking-widest uppercase opacity-70 ${isDark ? 'text-white' : 'text-gray-700'}`}>Activity Log</h2>
        </div>
        <TransactionTable onEdit={handleEdit} />
      </section>

      <TransactionModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingTransaction}
      />
    </>
  );
};

const TransactionsContent = () => {
  const { role, addTransaction, updateTransaction, settings } = useFinance();
  const isDark = settings.darkMode;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const handleAdd = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleSubmit = (data) => {
    if (editingTransaction) {
      updateTransaction({ ...data, id: editingTransaction.id });
    } else {
      addTransaction(data);
    }
  };

  return (
    <>
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 group">
        <div>
          <h1 className={`text-2xl md:text-3xl lg:text-4xl font-black tracking-tighter mb-1 gradient-text ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Transactions
          </h1>
          <p className={`text-xs md:text-sm font-bold uppercase tracking-widest opacity-60 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            Manage all your financial transactions in one place.
          </p>
        </div>
        
        {role === 'Admin' && (
          <button 
            onClick={handleAdd}
            className="flex items-center gap-2 bg-brand-primary hover:bg-brand-primary/90 text-white font-bold py-2 md:py-3 px-4 md:px-6 rounded-xl md:rounded-2xl transition-all duration-300 shadow-lg shadow-indigo-500/25 active:scale-95 group"
          >
            <div className="bg-white/20 p-1 rounded-lg group-hover:rotate-90 transition-transform duration-500">
              <Plus className="w-4 h-4" />
            </div>
            <span className="text-sm md:text-base">Add Transaction</span>
          </button>
        )}
      </div>

      <section className="space-y-4 md:space-y-6 mt-4 md:mt-8">
        <TransactionTable onEdit={handleEdit} />
      </section>

      <TransactionModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingTransaction}
      />
    </>
  );
};

const InsightsContent = () => {
  const { settings } = useFinance();
  const isDark = settings.darkMode;
  
  return (
    <>
      <div className="mb-6 md:mb-8">
        <h1 className={`text-2xl md:text-3xl lg:text-4xl font-black tracking-tighter mb-1 gradient-text ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Insights
        </h1>
        <p className={`text-xs md:text-sm font-bold uppercase tracking-widest opacity-60 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
          Smart analytics and financial intelligence for your money.
        </p>
      </div>

      <Insights />
    </>
  );
};

function App() {
  const { activeSection, isLoggedIn } = useFinance();

  const renderContent = () => {
    switch (activeSection) {
      case 'Dashboard':
        return <DashboardContent />;
      case 'Transactions':
        return <TransactionsContent />;
      case 'Insights':
        return <InsightsContent />;
      case 'Profile':
        return <Profile />;
      case 'Settings':
        return <Settings />;
      case 'Login':
        return <Login />;
      default:
        return <DashboardContent />;
    }
  };

  if (activeSection === 'Login') {
    return <Login />;
  }

  if (!isLoggedIn) {
    return <Login />;
  }

  return (
    <Shell>
      {renderContent()}
    </Shell>
  );
}

export default App;