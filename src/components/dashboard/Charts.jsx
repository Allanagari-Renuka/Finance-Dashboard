import React from 'react';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell, Legend 
} from 'recharts';
import { categoryColors } from '../../data/mockData';
import { useFinance } from '../../context/FinanceContext';

const CustomTooltip = ({ active, payload, label, isDark }) => {
  if (active && payload && payload.length) {
    return (
      <div className={`p-3 rounded-lg shadow-2xl backdrop-blur-md border ${isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
        <p className={`text-xs font-bold mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{label}</p>
        <p className="text-sm font-bold text-brand-primary">
          ${payload[0].value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

export const BalanceTrendChart = () => {
  const { allTransactions, totals, settings } = useFinance();
  const isDark = settings.darkMode;

  const computeTrend = () => {
    const monthlyData = {};
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    
    const now = new Date();
    for (let i = 3; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      monthlyData[months[d.getMonth()]] = 0;
    }

    let runningBalance = totals.balance - allTransactions.reduce((acc, t) => {
      return acc + (t.type === 'income' ? t.amount : -t.amount);
    }, 0);

    const sorted = [...allTransactions].sort((a, b) => new Date(a.date) - new Date(b.date));
    const trend = [];
    let currentBal = 5000;

    const grouped = sorted.reduce((acc, t) => {
      const m = months[new Date(t.date).getMonth()];
      if (!acc[m]) acc[m] = 0;
      acc[m] += (t.type === 'income' ? t.amount : -t.amount);
      return acc;
    }, {});

    Object.keys(grouped).forEach(m => {
      currentBal += grouped[m];
      trend.push({ month: m, balance: currentBal });
    });

    if (trend.length === 0) {
      return [
        { month: "Jan", balance: 4000 },
        { month: "Feb", balance: 4500 },
        { month: "Mar", balance: 4200 },
        { month: "Apr", balance: totals.balance }
      ];
    }

    return trend.slice(-6);
  };

  const trendData = computeTrend();

  return (
    <div className={`border rounded-xl md:rounded-2xl p-4 md:p-6 h-[300px] md:h-[400px] flex flex-col shadow-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 md:mb-8">
        <div>
          <h3 className={`text-sm md:text-lg font-bold tracking-tight uppercase text-xs opacity-60 ${isDark ? 'text-white' : 'text-gray-700'}`}>Balance Trend</h3>
          <p className={`text-xl md:text-2xl font-bold tracking-tighter mt-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>${totals.balance.toLocaleString()}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-brand-primary" />
          <span className={`text-xs font-medium tracking-wide ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Dynamic Feed</span>
        </div>
      </div>
      <div className="flex-1 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={trendData}>
            <defs>
              <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#1f2937" : "#e5e7eb"} />
            <XAxis 
              dataKey="month" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: isDark ? '#6b7280' : '#9ca3af', fontSize: 11, fontWeight: 500 }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: isDark ? '#6b7280' : '#9ca3af', fontSize: 11, fontWeight: 500 }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip content={<CustomTooltip isDark={isDark} />} />
            <Area 
              type="monotone" 
              dataKey="balance" 
              stroke="#4f46e5" 
              strokeWidth={3} 
              fillOpacity={1} 
              fill="url(#colorBalance)" 
              animationDuration={2000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const CategoryChart = () => {
  const { allTransactions, settings } = useFinance();
  const isDark = settings.darkMode;
  
  const spendingByCategory = allTransactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const data = Object.keys(spendingByCategory).map(name => ({
    name,
    value: spendingByCategory[name]
  }));

  return (
    <div className={`border rounded-xl md:rounded-2xl p-4 md:p-6 h-[300px] md:h-[400px] flex flex-col items-center justify-center shadow-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
      <h3 className={`text-sm md:text-lg font-bold mb-4 md:mb-6 uppercase text-xs opacity-60 tracking-widest self-start ${isDark ? 'text-white' : 'text-gray-700'}`}>Spending Distribution</h3>
      <div className="flex-1 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data.length > 0 ? data : [{ name: 'No Data', value: 1 }]}
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={120}
              paddingAngle={8}
              dataKey="value"
              animationBegin={500}
              animationDuration={1500}
            >
              {data.length > 0 ? data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={categoryColors[entry.name] || '#4f46e5'} 
                  stroke="rgba(0,0,0,0)"
                />
              )) : <Cell fill={isDark ? "#1f2937" : "#e5e7eb"} />}
            </Pie>
            <Tooltip 
              contentStyle={{ background: isDark ? '#111827' : '#ffffff', border: isDark ? '1px solid #374151' : '1px solid #e5e7eb', borderRadius: '12px' }}
              itemStyle={{ color: isDark ? '#fff' : '#1f2937', fontSize: '12px' }}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36} 
              iconType="circle"
              formatter={(value) => <span className={`text-xs font-bold uppercase tracking-wider ml-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};