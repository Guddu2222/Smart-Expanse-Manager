import React from 'react';
import { PieChart, AlertCircle } from 'lucide-react';

const BudgetProgress = () => {
  const budgets = [
    { category: 'Housing & Rent', spent: 1400, total: 1500, color: 'bg-[#5B5CEB]' },
    { category: 'Food & Groceries', spent: 650, total: 800, color: 'bg-emerald-500' },
    { category: 'Entertainment & Tech', spent: 320, total: 400, color: 'bg-purple-500' },
    { category: 'Travel & Transport', spent: 280, total: 500, color: 'bg-amber-500' },
  ];

  const totalSpent = budgets.reduce((a, b) => a + b.spent, 0);
  const totalBudget = budgets.reduce((a, b) => a + b.total, 0);
  const remaining = totalBudget - totalSpent;
  const remainingPercent = Math.round((remaining / totalBudget) * 100);

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Budget Overview</h3>
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-50 text-[#5B5CEB] dark:bg-indigo-950 dark:text-indigo-400">
            {remainingPercent}% Remaining
          </span>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-6">
          ${remaining.toLocaleString()} left of ${totalBudget.toLocaleString()} monthly goal
        </p>

        {/* Category Budget Bars */}
        <div className="space-y-4">
          {budgets.map((b) => {
            const percent = Math.min(Math.round((b.spent / b.total) * 100), 100);
            const isNearLimit = percent >= 85;

            return (
              <div key={b.category} className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-gray-800 dark:text-gray-200">{b.category}</span>
                    {isNearLimit && (
                      <AlertCircle className="w-3.5 h-3.5 text-amber-500" title="Near budget limit" />
                    )}
                  </div>
                  <span className="font-mono text-gray-500 dark:text-gray-400">
                    <strong className="text-gray-900 dark:text-white font-bold">${b.spent}</strong> / ${b.total}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-gray-100 dark:bg-slate-800 overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-700 ${b.color}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100 dark:border-slate-800/60 flex items-center justify-between text-xs font-semibold">
        <span className="text-gray-500 dark:text-gray-400">Monthly Budget Cap</span>
        <button className="text-[#5B5CEB] hover:text-indigo-700 dark:hover:text-indigo-400">
          Edit Budget Limits
        </button>
      </div>
    </div>
  );
};

export default BudgetProgress;
