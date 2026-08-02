import React from 'react';
import { ShoppingCart, Calendar, TrendingUp, DollarSign } from 'lucide-react';

const AnalyticsCards = () => {
  const cards = [
    {
      title: 'Largest Expense',
      value: '$1,400.00',
      subtitle: 'Apartment Monthly Rent',
      icon: ShoppingCart,
      color: 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400',
    },
    {
      title: 'Avg Daily Spending',
      value: '$108.00',
      subtitle: 'Within $120 budget limit',
      icon: DollarSign,
      color: 'bg-indigo-50 text-[#5B5CEB] dark:bg-indigo-950/60 dark:text-indigo-400',
    },
    {
      title: 'Upcoming Bills',
      value: '$340.00',
      subtitle: '3 bills due in next 7 days',
      icon: Calendar,
      color: 'bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400',
    },
    {
      title: 'Investment Growth',
      value: '+18.4%',
      subtitle: '$14,250 Portfolio Value',
      icon: TrendingUp,
      color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((c) => (
        <div
          key={c.title}
          className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm flex items-center gap-4"
        >
          <div className={`p-3 rounded-2xl ${c.color} flex-shrink-0`}>
            <c.icon className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">{c.title}</span>
            <h4 className="text-xl font-extrabold font-mono text-gray-900 dark:text-white mt-0.5">{c.value}</h4>
            <p className="text-[11px] text-gray-500 dark:text-gray-400">{c.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AnalyticsCards;
