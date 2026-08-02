import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Calendar, ArrowUpRight } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900/95 dark:bg-slate-800/95 backdrop-blur-md text-white p-3 rounded-2xl shadow-xl border border-gray-700/50 text-xs">
        <p className="font-semibold text-gray-400 mb-1">{label}</p>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#5B5CEB]" />
          <span className="font-bold text-sm font-mono">
            ${payload[0].value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>
    );
  }
  return null;
};

const SpendingTrendChart = ({ reportData }) => {
  const [timeframe, setTimeframe] = useState('6M');

  // Fallback data if reportData is empty
  const defaultData = [
    { name: 'Jul', expense: 3800, income: 5200 },
    { name: 'Aug', expense: 3100, income: 4800 },
    { name: 'Sep', expense: 3500, income: 5500 },
    { name: 'Oct', expense: 2800, income: 5100 },
    { name: 'Nov', expense: 3400, income: 5800 },
    { name: 'Dec', expense: 3240, income: 6100 },
  ];

  const chartData = (reportData && reportData.length > 0)
    ? reportData.map(r => ({
        name: r._id || 'Month',
        expense: r.expense || 0,
        income: r.income || 0
      })).slice(-6)
    : defaultData;

  const totalSpent = chartData.reduce((acc, curr) => acc + curr.expense, 0);

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between h-full">
      
      {/* Chart Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Spending Trends</h3>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-[#5B5CEB] dark:bg-indigo-950 dark:text-indigo-400">
              <ArrowUpRight className="w-3 h-3" />
              +4.2%
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            Total spent over period: <span className="font-bold text-gray-900 dark:text-white font-mono">${totalSpent.toLocaleString()}</span>
          </p>
        </div>

        {/* Timeframe Filter Selector */}
        <div className="flex items-center p-1 rounded-2xl bg-gray-100 dark:bg-slate-800 text-xs font-semibold text-gray-600 dark:text-gray-400">
          {['1M', '3M', '6M', '1Y'].map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                timeframe === tf
                  ? 'bg-white dark:bg-slate-900 text-[#5B5CEB] shadow-sm font-bold'
                  : 'hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Area Chart Container */}
      <div className="w-full h-64 sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="spendingGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#5B5CEB" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#5B5CEB" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }}
              tickFormatter={(val) => `$${val}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="expense" 
              stroke="#5B5CEB" 
              strokeWidth={3} 
              fillOpacity={1} 
              fill="url(#spendingGradient)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default SpendingTrendChart;
