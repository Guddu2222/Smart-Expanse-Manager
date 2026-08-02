import React from 'react';
import { Calendar as CalendarIcon, Clock, ChevronRight } from 'lucide-react';

const CalendarWidget = () => {
  const upcomingBills = [
    { name: 'Adobe Creative Cloud', date: 'Aug 05', amount: '$54.99', category: 'Software' },
    { name: 'Electric & Utility', date: 'Aug 12', amount: '$112.40', category: 'Utilities' },
    { name: 'AWS Cloud Hosting', date: 'Aug 15', amount: '$85.00', category: 'Infrastructure' },
  ];

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-indigo-50 text-[#5B5CEB] dark:bg-indigo-950/60 dark:text-indigo-400">
            <CalendarIcon className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">Upcoming Payments</h3>
            <p className="text-[11px] text-gray-400">Next 14 Days</p>
          </div>
        </div>
        <button className="text-xs font-semibold text-[#5B5CEB] hover:text-indigo-700 flex items-center gap-0.5">
          Calendar <ChevronRight className="w-3 h-3" />
        </button>
      </div>

      <div className="space-y-3">
        {upcomingBills.map((bill, idx) => (
          <div key={idx} className="p-3 rounded-2xl bg-gray-50 dark:bg-slate-800/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="px-2.5 py-1 rounded-xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-700 text-center">
                <span className="block text-[10px] font-bold uppercase text-gray-400">{bill.date.split(' ')[0]}</span>
                <span className="block text-xs font-extrabold text-gray-900 dark:text-white font-mono">{bill.date.split(' ')[1]}</span>
              </div>
              <div>
                <h5 className="text-xs font-bold text-gray-900 dark:text-white">{bill.name}</h5>
                <p className="text-[10px] text-gray-400">{bill.category}</p>
              </div>
            </div>
            <span className="font-mono font-extrabold text-xs text-gray-900 dark:text-white">{bill.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarWidget;
