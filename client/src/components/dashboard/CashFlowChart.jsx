import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const formatMonthLabel = (r, idx) => {
  if (r.month != null && typeof r.month === 'number' && r.month >= 1 && r.month <= 12) {
    return MONTH_NAMES[r.month - 1];
  }
  if (r._id != null && typeof r._id === 'number' && r._id >= 1 && r._id <= 12) {
    return MONTH_NAMES[r._id - 1];
  }
  if (r.month && typeof r.month === 'string' && r.month !== 'Month') return r.month;
  if (r._id && typeof r._id === 'string' && r._id !== 'Month' && r._id.trim() !== '') return r._id;
  return MONTH_NAMES[idx % 12];
};

const CashFlowChart = ({ reportData }) => {
  const defaultData = [
    { month: 'Jul', income: 5200, expense: 3800 },
    { month: 'Aug', income: 4800, expense: 3100 },
    { month: 'Sep', income: 5500, expense: 3500 },
    { month: 'Oct', income: 5100, expense: 2800 },
    { month: 'Nov', income: 5800, expense: 3400 },
    { month: 'Dec', income: 6100, expense: 3240 },
  ];

  const data = (reportData && reportData.length > 0)
    ? reportData.map((r, idx) => ({
        month: formatMonthLabel(r, idx),
        income: r.income || 4500,
        expense: r.expense || 3000
      })).slice(-6)
    : defaultData;

  const CustomBarTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-900/95 dark:bg-slate-800/95 text-white p-3 rounded-2xl shadow-xl text-xs space-y-1">
          <p className="font-semibold text-gray-400 mb-1">{label}</p>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            <span className="text-gray-300">Income:</span>
            <span className="font-mono font-bold text-emerald-400">+${payload[0].value.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
            <span className="text-gray-300">Expense:</span>
            <span className="font-mono font-bold text-rose-400">-${payload[1].value.toLocaleString()}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Cash Flow Comparison</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Monthly Income vs Expense ratio</p>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-md bg-[#10B981]" />
            <span className="text-gray-600 dark:text-gray-400">Income</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-md bg-[#EF4444]" />
            <span className="text-gray-600 dark:text-gray-400">Expenses</span>
          </div>
        </div>
      </div>

      <div className="w-full h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={6} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={(v) => `$${v}`} />
            <Tooltip content={<CustomBarTooltip />} />
            <Bar dataKey="income" fill="#10B981" radius={[6, 6, 0, 0]} maxBarSize={24} />
            <Bar dataKey="expense" fill="#EF4444" radius={[6, 6, 0, 0]} maxBarSize={24} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CashFlowChart;
