import React, { useState } from 'react';
import { ShieldCheck, CreditCard, ArrowUpRight, Zap, RefreshCw, Activity } from 'lucide-react';

const ActivityTimeline = () => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const activities = [
    { title: 'Security Check Passed', time: '10m ago', desc: 'Verified login from Chrome on Windows', icon: ShieldCheck, iconBg: 'bg-emerald-50 text-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-400', tag: 'Security' },
    { title: 'Card Charge Settled', time: '1h ago', desc: '$125.50 settled at Whole Foods Market', icon: CreditCard, iconBg: 'bg-indigo-50 text-[#6366F1] dark:bg-indigo-950/60 dark:text-indigo-400', tag: 'Transaction' },
    { title: 'Auto-Transfer Executed', time: '4h ago', desc: '$500.00 transferred to High-Yield Savings', icon: ArrowUpRight, iconBg: 'bg-blue-50 text-blue-500 dark:bg-blue-950/60 dark:text-blue-400', tag: 'Transfer' },
    { title: 'Recurring Bill Alert', time: '1d ago', desc: 'Adobe $54.99 upcoming on Aug 5', icon: Zap, iconBg: 'bg-amber-50 text-amber-500 dark:bg-amber-950/60 dark:text-amber-400', tag: 'Subscription' },
  ];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 600);
  };

  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-[#131927] border border-gray-200/80 dark:border-[#1F293D] shadow-sm">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-[#6366F1]">
            <Activity className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <h3 className="text-xs font-bold text-gray-900 dark:text-white">Recent Activity</h3>
              <span className="flex h-1.5 w-1.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
              </span>
            </div>
            <p className="text-[10px] text-gray-400 font-medium">Real-Time Audit Stream</p>
          </div>
        </div>

        <button 
          onClick={handleRefresh}
          className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-all"
          title="Refresh Feed"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#6366F1]' : ''}`} />
        </button>
      </div>

      {/* Timeline Stream */}
      <div className="relative pl-8 space-y-4 before:absolute before:left-3 before:top-2.5 before:bottom-2.5 before:w-0.5 before:bg-gray-100 dark:before:bg-slate-800">
        {activities.map((act, idx) => (
          <div key={idx} className="relative flex items-start justify-between gap-3 group">
            {/* Timeline Node Icon */}
            <div className={`absolute -left-8 top-0 p-1.5 rounded-xl ${act.iconBg} ring-4 ring-white dark:ring-[#131927] group-hover:scale-105 transition-transform flex items-center justify-center`}>
              <act.icon className="w-3.5 h-3.5" />
            </div>

            <div className="flex-1 min-w-0 pl-1">
              <div className="flex items-center justify-between gap-2">
                <h5 className="text-[11px] font-bold text-gray-900 dark:text-white group-hover:text-[#6366F1] transition-colors truncate">
                  {act.title}
                </h5>
                <span className="text-[9px] font-mono text-gray-400 flex-shrink-0">{act.time}</span>
              </div>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 leading-snug truncate">
                {act.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-4 pt-2.5 border-t border-gray-100 dark:border-slate-800/80 text-center">
        <button className="text-[11px] font-bold text-[#6366F1] hover:text-indigo-700 dark:hover:text-indigo-400 transition-colors">
          View Complete Audit Log →
        </button>
      </div>

    </div>
  );
};

export default ActivityTimeline;
