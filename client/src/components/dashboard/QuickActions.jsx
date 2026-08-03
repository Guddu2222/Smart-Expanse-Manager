import React from 'react';
import { Send, CreditCard, PlusCircle, PieChart, ArrowUpRight } from 'lucide-react';

const QuickActions = ({ onOpenAddExpense }) => {
  const actions = [
    { title: 'Transfer', desc: 'Send money', icon: Send, color: 'from-blue-500 to-indigo-600', shadow: 'shadow-blue-500/20', onClick: () => alert('Transfer modal opened') },
    { title: 'Pay Bills', desc: 'Auto-settle', icon: CreditCard, color: 'from-purple-500 to-indigo-600', shadow: 'shadow-purple-500/20', onClick: () => alert('Pay Bills modal opened') },
    { title: 'Add Expense', desc: 'Record new', icon: PlusCircle, color: 'from-emerald-500 to-teal-600', shadow: 'shadow-emerald-500/20', onClick: onOpenAddExpense },
    { title: 'Create Budget', desc: 'Set limits', icon: PieChart, color: 'from-amber-500 to-orange-600', shadow: 'shadow-amber-500/20', onClick: () => alert('Create Budget modal opened') },
  ];

  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-[#131927] border border-gray-200/80 dark:border-[#1F293D] shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Quick Actions</h3>
        <span className="text-[10px] text-gray-400 font-medium">1-Click Control</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {actions.map((act) => (
          <button
            key={act.title}
            onClick={act.onClick}
            className="group p-3 rounded-xl bg-gray-50 hover:bg-gray-100 dark:bg-slate-800/40 dark:hover:bg-slate-800 border border-gray-100 dark:border-slate-800 hover:border-indigo-500/30 transition-all text-left flex flex-col justify-between"
          >
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-tr ${act.color} text-white flex items-center justify-center shadow-sm ${act.shadow} group-hover:scale-105 transition-transform mb-2`}>
              <act.icon className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-gray-900 dark:text-white group-hover:text-[#6366F1] transition-colors truncate">
                  {act.title}
                </span>
                <ArrowUpRight className="w-3 h-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-[9px] text-gray-400 truncate mt-0.5">{act.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
