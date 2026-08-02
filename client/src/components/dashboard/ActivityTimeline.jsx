import React from 'react';
import { ShieldCheck, CreditCard, ArrowUpRight, Zap, RefreshCw } from 'lucide-react';

const ActivityTimeline = () => {
  const activities = [
    { title: 'Security Check Passed', time: '20 mins ago', desc: 'New login from Chrome on Windows', icon: ShieldCheck, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/60' },
    { title: 'Card Charge Settled', time: '2 hours ago', desc: '$125.50 charged at Whole Foods', icon: CreditCard, color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/60' },
    { title: 'Auto-Transfer Executed', time: '5 hours ago', desc: '$500 transferred to Savings Account', icon: ArrowUpRight, color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/60' },
    { title: 'Recurring Bill Alert', time: '1 day ago', desc: 'Netflix $15.99 upcoming on Aug 5', icon: Zap, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/60' },
  ];

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Recent Activity</h3>
        <RefreshCw className="w-4 h-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer" />
      </div>

      <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100 dark:before:bg-slate-800">
        {activities.map((act, idx) => (
          <div key={idx} className="relative flex items-start gap-3">
            <div className={`absolute -left-6 top-0 p-1.5 rounded-full ring-4 ring-white dark:ring-slate-900 ${act.color}`}>
              <act.icon className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="flex items-center justify-between gap-2">
                <h5 className="text-xs font-bold text-gray-900 dark:text-white">{act.title}</h5>
                <span className="text-[10px] text-gray-400 whitespace-nowrap">{act.time}</span>
              </div>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">{act.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityTimeline;
