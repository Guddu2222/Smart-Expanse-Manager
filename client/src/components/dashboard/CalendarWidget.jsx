import React from 'react';
import { Calendar as CalendarIcon, ChevronRight, CheckCircle2 } from 'lucide-react';

const CalendarWidget = () => {
  const upcomingBills = [
    { name: 'Adobe Creative Cloud', due: 'Aug 05', daysLeft: '2 days left', amount: '$54.99', category: 'Software', status: 'Auto-Pay', color: 'from-purple-500 to-indigo-600' },
    { name: 'Electric & Utility', due: 'Aug 12', daysLeft: '9 days left', amount: '$112.40', category: 'Utilities', status: 'Scheduled', color: 'from-amber-500 to-orange-500' },
    { name: 'AWS Cloud Hosting', due: 'Aug 15', daysLeft: '12 days left', amount: '$85.00', category: 'Infrastructure', status: 'Auto-Pay', color: 'from-blue-500 to-cyan-500' },
  ];

  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-[#131927] border border-gray-200/80 dark:border-[#1F293D] shadow-sm">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-[#6366F1]">
            <CalendarIcon className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-gray-900 dark:text-white">Upcoming Payments</h3>
            <p className="text-[10px] text-gray-400 font-medium">Scheduled Invoices</p>
          </div>
        </div>
        <button className="text-[11px] font-semibold text-[#6366F1] hover:text-indigo-700 dark:hover:text-indigo-400 flex items-center gap-0.5">
          Calendar <ChevronRight className="w-3 h-3" />
        </button>
      </div>

      {/* Bill Items List */}
      <div className="space-y-2.5">
        {upcomingBills.map((bill, idx) => (
          <div
            key={idx}
            className="p-2.5 rounded-xl bg-gray-50 dark:bg-slate-800/40 hover:bg-gray-100/80 dark:hover:bg-slate-800/70 border border-gray-100 dark:border-slate-800 transition-all flex items-center justify-between group"
          >
            <div className="flex items-center gap-2.5">
              {/* Date Avatar Badge */}
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-tr ${bill.color} text-white flex flex-col items-center justify-center font-mono shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform`}>
                <span className="text-[8px] font-bold uppercase tracking-wider opacity-80 leading-none">{bill.due.split(' ')[0]}</span>
                <span className="text-[11px] font-extrabold leading-none mt-0.5">{bill.due.split(' ')[1]}</span>
              </div>

              <div>
                <h5 className="text-[11px] font-bold text-gray-900 dark:text-white group-hover:text-[#6366F1] transition-colors truncate">
                  {bill.name}
                </h5>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-[9px] text-gray-400 font-medium">{bill.category}</span>
                  <span className="text-[8px] font-bold px-1 rounded bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                    {bill.daysLeft}
                  </span>
                </div>
              </div>
            </div>

            {/* Price & Auto-Pay Status */}
            <div className="text-right">
              <span className="font-mono font-extrabold text-[11px] text-gray-900 dark:text-white block">
                {bill.amount}
              </span>
              <span className="text-[8px] font-bold text-emerald-500 flex items-center justify-end gap-0.5 mt-0.5">
                <CheckCircle2 className="w-2.5 h-2.5" /> {bill.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Summary */}
      <div className="mt-3 pt-2.5 border-t border-gray-100 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
        <span className="text-gray-400 text-[10px]">14-day pipeline</span>
        <span className="font-mono font-extrabold text-[11px] text-gray-900 dark:text-white">$252.39</span>
      </div>

    </div>
  );
};

export default CalendarWidget;
