import React, { useState } from 'react';
import dayjs from 'dayjs';
import { 
  ShoppingBag, 
  Fuel, 
  Tv, 
  Briefcase, 
  Car, 
  CreditCard, 
  Smartphone, 
  Building2, 
  Search, 
  ArrowUpRight, 
  ArrowDownLeft,
  CheckCircle2,
  Clock
} from 'lucide-react';

const TransactionTable = ({ transactions }) => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Fallback mock transactions if transactions array is empty
  const defaultTransactions = [
    { title: 'Whole Foods Market', category: 'Groceries', date: new Date().toISOString(), amount: 125.50, type: 'expense', method: 'Visa •• 4242', status: 'Completed' },
    { title: 'Shell Gas Station', category: 'Transport', date: new Date(Date.now() - 86400000).toISOString(), amount: 65.00, type: 'expense', method: 'Apple Pay', status: 'Completed' },
    { title: 'Netflix Subscription', category: 'Entertainment', date: new Date(Date.now() - 172800000).toISOString(), amount: 15.99, type: 'expense', method: 'Visa •• 4242', status: 'Completed' },
    { title: 'Acme Corp Salary', category: 'Income', date: new Date(Date.now() - 259200000).toISOString(), amount: 4500.00, type: 'income', method: 'Direct Deposit', status: 'Completed' },
    { title: 'Uber Ride', category: 'Transport', date: new Date(Date.now() - 345600000).toISOString(), amount: 24.50, type: 'expense', method: 'Apple Pay', status: 'Pending' },
    { title: 'Apple Store Purchase', category: 'Electronics', date: new Date(Date.now() - 432000000).toISOString(), amount: 299.00, type: 'expense', method: 'Mastercard •• 8812', status: 'Completed' }
  ];

  const txList = (transactions && transactions.length > 0) ? transactions : defaultTransactions;

  const filteredTx = txList.filter(tx => {
    const term = searchTerm.trim().toLowerCase();
    const matchesFilter = filter === 'all' || tx.type === filter;
    
    const titleMatch = (tx.title || '').toLowerCase().includes(term);
    const catMatch = (tx.category || '').toLowerCase().includes(term);
    const methodMatch = (tx.method || '').toLowerCase().includes(term);
    const notesMatch = (tx.notes || '').toLowerCase().includes(term);
    const amountMatch = tx.amount != null && tx.amount.toString().includes(term);

    const matchesSearch = !term || titleMatch || catMatch || methodMatch || notesMatch || amountMatch;
    return matchesFilter && matchesSearch;
  });

  const getMerchantIcon = (title, category) => {
    const name = (title + ' ' + category).toLowerCase();
    if (name.includes('food') || name.includes('grocer') || name.includes('market')) 
      return { icon: ShoppingBag, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400' };
    if (name.includes('gas') || name.includes('shell') || name.includes('transport') || name.includes('uber')) 
      return { icon: Fuel, color: 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400' };
    if (name.includes('netflix') || name.includes('entertainment') || name.includes('tv')) 
      return { icon: Tv, color: 'bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400' };
    if (name.includes('salary') || name.includes('income') || name.includes('acme')) 
      return { icon: Briefcase, color: 'bg-indigo-50 text-[#5B5CEB] dark:bg-indigo-950/60 dark:text-indigo-400' };
    return { icon: Building2, color: 'bg-gray-100 text-gray-600 dark:bg-slate-800 dark:text-gray-300' };
  };

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between">
      
      {/* Table Top Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Recent Transactions</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Real-time payment audit log</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-xs rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#5B5CEB]/40"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center p-1 rounded-xl bg-gray-100 dark:bg-slate-800 text-xs font-semibold text-gray-600 dark:text-gray-400">
            {['all', 'income', 'expense'].map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-2.5 py-1 rounded-lg capitalize transition-all ${
                  filter === t
                    ? 'bg-white dark:bg-slate-900 text-[#5B5CEB] shadow-sm font-bold'
                    : 'hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table Structure */}
      <div className="overflow-x-auto no-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 dark:border-slate-800/80 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
              <th className="pb-3 px-2">Merchant & Detail</th>
              <th className="pb-3 px-2">Category</th>
              <th className="pb-3 px-2">Method</th>
              <th className="pb-3 px-2">Date</th>
              <th className="pb-3 px-2">Status</th>
              <th className="pb-3 px-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-slate-800/60 text-xs">
            {filteredTx.map((tx, idx) => {
              const { icon: MerchantIcon, color: iconColor } = getMerchantIcon(tx.title, tx.category);
              const isIncome = tx.type === 'income';

              return (
                <tr key={idx} className="group hover:bg-gray-50/80 dark:hover:bg-slate-800/40 transition-colors">
                  
                  {/* Merchant Title & Icon */}
                  <td className="py-3.5 px-2">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-2xl ${iconColor} flex-shrink-0`}>
                        <MerchantIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 dark:text-white group-hover:text-[#5B5CEB] transition-colors">
                          {tx.title}
                        </p>
                        <p className="text-[11px] text-gray-400 capitalize sm:hidden">{tx.category}</p>
                      </div>
                    </div>
                  </td>

                  {/* Category Badge */}
                  <td className="py-3.5 px-2">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-xl text-[11px] font-medium bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300">
                      {tx.category}
                    </span>
                  </td>

                  {/* Payment Method */}
                  <td className="py-3.5 px-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-gray-500 dark:text-gray-400 font-mono">
                      <CreditCard className="w-3.5 h-3.5 text-gray-400" />
                      {tx.method || 'Visa •• 4242'}
                    </span>
                  </td>

                  {/* Date */}
                  <td className="py-3.5 px-2 text-gray-500 dark:text-gray-400 font-medium whitespace-nowrap">
                    {dayjs(tx.date).format('MMM DD, YYYY')}
                  </td>

                  {/* Status Chip */}
                  <td className="py-3.5 px-2">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      (tx.status || 'Completed') === 'Completed'
                        ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/80 dark:text-emerald-400'
                        : 'bg-amber-50 text-amber-600 dark:bg-amber-950/80 dark:text-amber-400'
                    }`}>
                      {(tx.status || 'Completed') === 'Completed' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {tx.status || 'Completed'}
                    </span>
                  </td>

                  {/* Amount */}
                  <td className="py-3.5 px-2 text-right">
                    <span className={`font-mono font-bold text-sm ${
                      isIncome ? 'text-emerald-500' : 'text-gray-900 dark:text-white'
                    }`}>
                      {isIncome ? '+' : '-'}${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                  </td>

                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default TransactionTable;
