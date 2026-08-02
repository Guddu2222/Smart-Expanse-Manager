import React from 'react';
import { Send, CreditCard, PlusCircle, PieChart, ArrowUpRight } from 'lucide-react';

const QuickActions = ({ onOpenAddExpense }) => {
  const actions = [
    { title: 'Transfer', desc: 'Send money instantly', icon: Send, color: 'from-blue-500 to-indigo-600', shadow: 'shadow-blue-500/20', onClick: () => alert('Transfer modal opened') },
    { title: 'Pay Bills', desc: 'Auto-settle invoices', icon: CreditCard, color: 'from-purple-500 to-indigo-600', shadow: 'shadow-purple-500/20', onClick: () => alert('Pay Bills modal opened') },
    { title: 'Add Expense', desc: 'Record new spending', icon: PlusCircle, color: 'from-emerald-500 to-teal-600', shadow: 'shadow-emerald-500/20', onClick: onOpenAddExpense },
    { title: 'Create Budget', desc: 'Set monthly limits', icon: PieChart, color: 'from-amber-500 to-orange-600', shadow: 'shadow-amber-500/20', onClick: () => alert('Create Budget modal opened') },
  ];

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Quick Actions</h3>
        <span className="text-xs text-gray-400 font-medium">1-Click Control</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {actions.map((act) => (
          <button
            key={act.title}
            onClick={act.onClick}
            className="group p-4 rounded-2xl bg-gray-50 hover:bg-gray-100 dark:bg-slate-800/60 dark:hover:bg-slate-800 border border-transparent hover:border-gray-200 dark:hover:border-slate-700 transition-all text-left flex flex-col justify-between"
          >
            <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${act.color} text-white flex items-center justify-center shadow-md ${act.shadow} group-hover:scale-110 transition-transform mb-3`}>
              <act.icon className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-900 dark:text-white group-hover:text-[#5B5CEB] transition-colors">
                  {act.title}
                </span>
                <ArrowUpRight className="w-3 h-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 truncate">{act.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
