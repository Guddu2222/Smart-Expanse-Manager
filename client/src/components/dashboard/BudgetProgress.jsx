import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, ArrowUpRight, Home, Utensils, Tv, Car, ShieldAlert } from 'lucide-react';

const BudgetProgress = () => {
  const budgets = [
    { category: 'Housing & Rent', spent: 1400, total: 1500, icon: Home, gradient: 'from-[#6366F1] to-[#8B5CF6]', iconBg: 'bg-indigo-50 dark:bg-indigo-950/60 text-[#6366F1]' },
    { category: 'Food & Groceries', spent: 650, total: 800, icon: Utensils, gradient: 'from-emerald-500 to-teal-500', iconBg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-500' },
    { category: 'Entertainment & Tech', spent: 320, total: 400, icon: Tv, gradient: 'from-purple-500 to-pink-500', iconBg: 'bg-purple-50 dark:bg-purple-950/60 text-purple-500' },
    { category: 'Travel & Transport', spent: 280, total: 500, icon: Car, gradient: 'from-amber-500 to-orange-500', iconBg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-500' },
  ];

  const totalSpent = budgets.reduce((a, b) => a + b.spent, 0);
  const totalBudget = budgets.reduce((a, b) => a + b.total, 0);
  const remaining = totalBudget - totalSpent;
  const percentSpent = Math.round((totalSpent / totalBudget) * 100);

  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-[#131927] border border-gray-200/80 dark:border-[#1F293D] shadow-sm">
      {/* Card Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-[#6366F1]">
            <PieChart className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-gray-900 dark:text-white">Budget Overview</h3>
            <p className="text-[10px] text-gray-400 font-medium">Monthly Category Caps</p>
          </div>
        </div>
        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold font-mono bg-indigo-50 text-[#6366F1] dark:bg-indigo-950/80 dark:text-indigo-400 border border-indigo-200/50 dark:border-indigo-800/40">
          {percentSpent}% Spent
        </span>
      </div>

      {/* Overall Utilization Metric */}
      <div className="p-2.5 rounded-xl bg-gray-50 dark:bg-slate-800/40 border border-gray-100 dark:border-slate-800/80 mb-3 flex items-center justify-between">
        <div>
          <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400">Remaining Balance</span>
          <div className="text-sm font-extrabold font-mono text-emerald-500 dark:text-emerald-400">
            ${remaining.toLocaleString()} <span className="text-[10px] text-gray-400 font-normal">left of ${totalBudget.toLocaleString()}</span>
          </div>
        </div>
        <button className="text-[11px] font-bold text-[#6366F1] hover:text-indigo-700 dark:hover:text-indigo-400 flex items-center gap-0.5">
          Edit <ArrowUpRight className="w-3 h-3" />
        </button>
      </div>

      {/* Category Budget Bars */}
      <div className="space-y-3">
        {budgets.map((b) => {
          const percent = Math.min(Math.round((b.spent / b.total) * 100), 100);
          const isNearLimit = percent >= 85;

          return (
            <div key={b.category} className="space-y-1 group">
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-1.5">
                  <div className={`p-1 rounded-md ${b.iconBg}`}>
                    <b.icon className="w-3 h-3" />
                  </div>
                  <span className="font-bold text-[11px] text-gray-800 dark:text-gray-200 group-hover:text-[#6366F1] transition-colors">
                    {b.category}
                  </span>
                  {isNearLimit && (
                    <span className="inline-flex items-center gap-0.5 text-[9px] font-bold text-amber-500 bg-amber-50 dark:bg-amber-950/60 px-1 py-0.2 rounded">
                      <ShieldAlert className="w-2.5 h-2.5" /> 85%+
                    </span>
                  )}
                </div>
                <span className="font-mono text-[11px]">
                  <strong className="text-gray-900 dark:text-white font-extrabold">${b.spent}</strong>
                  <span className="text-gray-400 font-medium"> / ${b.total}</span>
                </span>
              </div>

              {/* Gradient Progress Bar */}
              <div className="w-full h-1.5 rounded-full bg-gray-100 dark:bg-slate-800 overflow-hidden relative">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${percent}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`h-full rounded-full bg-gradient-to-r ${b.gradient} relative`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Card Footer */}
      <div className="mt-3 pt-2.5 border-t border-gray-100 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
        <span className="text-gray-400 text-[10px] font-medium">Auto-synced with monthly goals</span>
        <span className="text-emerald-500 font-bold text-[10px] flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> On Track
        </span>
      </div>
    </div>
  );
};

export default BudgetProgress;
