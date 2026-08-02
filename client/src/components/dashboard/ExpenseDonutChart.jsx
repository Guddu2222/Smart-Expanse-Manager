import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const ExpenseDonutChart = ({ categoryData }) => {
  const COLORS = ['#5B5CEB', '#7C3AED', '#10B981', '#F59E0B', '#64748B'];

  // Parse category distribution or use rich mock defaults
  const categories = categoryData && Object.keys(categoryData).length > 0 
    ? Object.keys(categoryData) 
    : ['Housing', 'Food', 'Transport', 'Entertainment', 'Others'];

  const amounts = categoryData && Object.keys(categoryData).length > 0 
    ? Object.values(categoryData) 
    : [3500, 2500, 2000, 1200, 800];

  const total = amounts.reduce((a, b) => a + b, 0);

  const data = categories.map((cat, idx) => ({
    name: cat,
    value: amounts[idx],
    color: COLORS[idx % COLORS.length],
    percentage: Math.round((amounts[idx] / total) * 100),
  }));

  const CustomPieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="bg-gray-900/95 dark:bg-slate-800/95 text-white px-3 py-2 rounded-xl shadow-xl text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="font-semibold">{item.name}:</span>
            <span className="font-mono font-bold">${item.value.toLocaleString()} ({item.percentage}%)</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between h-full">
      <div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Expense Breakdown</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">By major spending categories</p>
      </div>

      {/* Donut Chart with Center Summary Overlay */}
      <div className="relative w-full h-56 my-2 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={68}
              outerRadius={90}
              paddingAngle={4}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomPieTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Center Label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Total Spent</span>
          <span className="text-xl font-extrabold font-mono text-gray-900 dark:text-white">
            ${total.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </span>
        </div>
      </div>

      {/* Pill Legends List */}
      <div className="space-y-2 pt-2 border-t border-gray-100 dark:border-slate-800/60">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
              <span className="font-medium text-gray-700 dark:text-gray-300">{item.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-bold text-gray-900 dark:text-white font-mono">${item.value.toLocaleString()}</span>
              <span className="w-9 text-right font-medium text-gray-400">{item.percentage}%</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default ExpenseDonutChart;
