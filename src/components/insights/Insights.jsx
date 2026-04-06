import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Sparkles, TrendingUp, AlertCircle, Calendar, ArrowRight, X, TrendingDown, DollarSign, Percent, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Insights = () => {
  const { allTransactions, totals } = useFinance();
  const [selectedInsight, setSelectedInsight] = useState(null);

  const getInsights = () => {
    const expenses = allTransactions.filter(t => t.type === 'expense');
    if (expenses.length === 0) return [
      {
        id: 1,
        title: "No Data Yet",
        description: "Add some transactions to see smart insights about your spending.",
        icon: AlertCircle,
        color: "text-amber-400",
        bg: "bg-amber-400/10",
        details: "Start by adding your first transaction. You can add income or expenses from the dashboard."
      }
    ];

    const categories = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

    const sortedCategories = Object.keys(categories).sort((a, b) => categories[b] - categories[a]);
    const highestCategory = sortedCategories[0];
    
    const insights = [];

    insights.push({
      id: 1,
      title: "Highest Spending",
      description: `You've spent $${categories[highestCategory].toLocaleString()} on ${highestCategory} so far.`,
      icon: TrendingDown,
      color: "text-rose-400",
      bg: "bg-rose-400/10",
      details: `Your ${highestCategory} expenses total $${categories[highestCategory].toLocaleString()}. This is your highest spending category. Consider reviewing your ${highestCategory} expenses to find savings opportunities.`,
      breakdown: Object.entries(categories).sort((a, b) => b[1] - a[1]).map(([cat, amount]) => ({ category: cat, amount, percentage: (amount / totals.expenses * 100).toFixed(1) }))
    });

    if (totals.income > 0) {
      const savingsRatio = ((totals.income - totals.expenses) / totals.income) * 100;
      insights.push({
        id: 2,
        title: "Savings Ratio",
        description: `You are currently saving ${Math.max(0, savingsRatio).toFixed(1)}% of your total income.`,
        icon: TrendingUp,
        color: "text-emerald-400",
        bg: "bg-emerald-400/10",
        details: `With a savings ratio of ${Math.max(0, savingsRatio).toFixed(1)}%, you have ${totals.income - totals.expenses > 0 ? `$${(totals.income - totals.expenses).toLocaleString()} remaining` : 'no savings'}. Financial experts recommend saving at least 20% of your income.`,
        stats: [
          { label: 'Total Income', value: `$${totals.income.toLocaleString()}` },
          { label: 'Total Expenses', value: `$${totals.expenses.toLocaleString()}` },
          { label: 'Savings', value: `$${Math.max(0, totals.income - totals.expenses).toLocaleString()}` },
          { label: 'Savings Rate', value: `${Math.max(0, savingsRatio).toFixed(1)}%` }
        ]
      });
    } else {
       insights.push({
        id: 2,
        title: "Income Needed",
        description: "No income recorded yet. Add your salary to track savings metrics.",
        icon: AlertCircle,
        color: "text-amber-400",
        bg: "bg-amber-400/10",
        details: "To calculate your savings ratio, please add your income transactions first. Go to the Dashboard and click 'Add Transaction' to record your salary or other income."
      });
    }

    insights.push({
      id: 3,
      title: "Activity Summary",
      description: `You have recorded ${allTransactions.length} transactions in this period.`,
      icon: Activity,
      color: "text-brand-primary",
      bg: "bg-brand-primary/10",
      details: `You have made ${allTransactions.length} transactions total. ${allTransactions.filter(t => t.type === 'income').length} income and ${allTransactions.filter(t => t.type === 'expense').length} expenses. This gives you an average of ${(allTransactions.length / 4).toFixed(1)} transactions per month.`,
      stats: [
        { label: 'Total Transactions', value: allTransactions.length },
        { label: 'Income Transactions', value: allTransactions.filter(t => t.type === 'income').length },
        { label: 'Expense Transactions', value: allTransactions.filter(t => t.type === 'expense').length },
        { label: 'Net Change', value: `$${totals.balance.toLocaleString()}` }
      ]
    });

    return insights;
  };

  const insights = getInsights();

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="w-5 h-5 text-brand-primary animate-pulse" />
        <h3 className="text-sm font-bold text-white tracking-widest uppercase opacity-70">Smart Insights</h3>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {insights.map((insight, index) => (
          <motion.div 
            key={insight.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-gray-900 border border-gray-800 rounded-xl md:rounded-2xl p-4 md:p-6 group hover:border-gray-700 transition-all shadow-lg min-h-[160px] md:min-h-[180px] flex flex-col justify-between cursor-pointer"
            onClick={() => setSelectedInsight(insight)}
          >
            <div>
              <div className={`w-10 md:w-12 h-10 md:h-12 rounded-xl ${insight.bg} ${insight.color} flex items-center justify-center mb-3 md:mb-4 transform group-hover:scale-110 transition-transform duration-300`}>
                <insight.icon className="w-5 md:w-6 h-5 md:h-6" />
              </div>
              <h4 className="text-white font-bold mb-1 md:mb-2 tracking-tight text-sm md:text-base">{insight.title}</h4>
              <p className="text-xs md:text-sm text-gray-400 leading-relaxed line-clamp-2">{insight.description}</p>
            </div>
            <button className="mt-3 md:mt-4 flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-brand-primary opacity-0 group-hover:opacity-100 transition-opacity">
              View Details <ArrowRight className="w-3 h-3" />
            </button>
          </motion.div>
        ))}
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedInsight && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedInsight(null)}
          >
            <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-sm" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-gray-900 border border-gray-800 rounded-2xl md:rounded-3xl w-full max-w-lg max-h-[90vh] overflow-hidden shadow-2xl"
            >
              <div className="p-4 md:p-6 border-b border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-2 md:gap-3">
                  <div className={`w-8 md:w-10 h-8 md:h-10 rounded-xl ${selectedInsight.bg} ${selectedInsight.color} flex items-center justify-center`}>
                    <selectedInsight.icon className="w-4 md:w-5 h-4 md:h-5" />
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-white">{selectedInsight.title}</h3>
                </div>
                <button 
                  onClick={() => setSelectedInsight(null)}
                  className="p-1.5 md:p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-all"
                >
                  <X className="w-4 md:w-5 h-4 md:h-5" />
                </button>
              </div>

              <div className="p-4 md:p-6 space-y-3 md:space-y-4 overflow-y-auto max-h-[calc(90vh-80px)]">
                <p className="text-xs md:text-sm text-gray-300 leading-relaxed">{selectedInsight.details}</p>
                
                {selectedInsight.breakdown && (
                  <div className="mt-3 md:mt-4">
                    <h4 className="text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 md:mb-3">Category Breakdown</h4>
                    <div className="space-y-2">
                      {selectedInsight.breakdown.map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-2 md:p-3 bg-gray-800/50 rounded-lg">
                          <span className="text-xs md:text-sm text-white">{item.category}</span>
                          <div className="text-right">
                            <span className="text-xs md:text-sm font-bold text-white">${item.amount.toLocaleString()}</span>
                            <span className="text-[10px] md:text-xs text-gray-500 ml-1 md:ml-2">({item.percentage}%)</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedInsight.stats && (
                  <div className="mt-3 md:mt-4">
                    <h4 className="text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 md:mb-3">Statistics</h4>
                    <div className="grid grid-cols-2 gap-2 md:gap-3">
                      {selectedInsight.stats.map((stat, i) => (
                        <div key={i} className="p-2 md:p-3 bg-gray-800/50 rounded-lg">
                          <p className="text-[10px] md:text-xs text-gray-500">{stat.label}</p>
                          <p className="text-xs md:text-sm font-bold text-white">{stat.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};