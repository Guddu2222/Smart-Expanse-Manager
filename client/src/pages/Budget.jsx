import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  PieChart, 
  Plus, 
  AlertTriangle, 
  CheckCircle2, 
  Edit3, 
  TrendingUp, 
  ShoppingBag, 
  Fuel, 
  Tv, 
  Building2, 
  Sparkles, 
  SlidersHorizontal, 
  RotateCcw, 
  Download 
} from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import FilterToolbar from '../components/common/FilterToolbar';
import AddExpenseModal from '../components/dashboard/AddExpenseModal';
import { toast } from 'react-toastify';

const mockBudgets = [
  { category: 'Food & Dining', budgeted: 800, spent: 486.90, transactions: 12, status: 'Healthy', icon: ShoppingBag, color: 'bg-[#5B5CEB]' },
  { category: 'Transportation', budgeted: 600, spent: 492.75, transactions: 8, status: 'Warning', icon: Fuel, color: 'bg-amber-500' },
  { category: 'Bills & Utilities', budgeted: 500, spent: 354.59, transactions: 6, status: 'Healthy', icon: Building2, color: 'bg-indigo-600' },
  { category: 'Shopping', budgeted: 400, spent: 456.20, transactions: 15, status: 'Overspent', icon: ShoppingBag, color: 'bg-rose-500' },
  { category: 'Entertainment', budgeted: 300, spent: 180.99, transactions: 9, status: 'Healthy', icon: Tv, color: 'bg-purple-500' },
];

const pastMonths = [
  { month: 'November', spent: 2890, budget: 5000 },
  { month: 'October', spent: 3120, budget: 5000 },
  { month: 'September', spent: 2765, budget: 5000 },
];

const Budget = () => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [sortBy, setSortBy] = useState('newest');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const totalBudget = 5000.00;
  const totalSpent = 3240.80;
  const remaining = totalBudget - totalSpent;
  const percentSpent = Math.round((totalSpent / totalBudget) * 100);

  const cleanTerm = searchTerm.trim().toLowerCase();
  const filteredBudgets = mockBudgets.filter(b => 
    !cleanTerm || 
    (b.category || '').toLowerCase().includes(cleanTerm) ||
    (b.status || '').toLowerCase().includes(cleanTerm)
  );

  return (
    <div className="space-y-8 pb-16">
      
      {/* 1. Page Header */}
      <PageHeader
        title="Budget Planning & Allocation"
        subtitle="Set monthly target limits, prevent overspending, and track real-time utilization."
        breadcrumb={['Dashboard', 'Budget']}
        primaryActionText="Set New Budget"
        onPrimaryAction={() => setIsModalOpen(true)}
        secondaryActionText="Export Report"
        onSecondaryAction={() => toast.info('Exporting budget report...')}
      />

      {/* 2. Top Summary Hero Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Monthly Budget */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold uppercase text-gray-400">Total Monthly Cap</span>
            <button onClick={() => toast.info('Edit budget limits')} className="p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-400 hover:text-[#5B5CEB]">
              <Edit3 className="w-4 h-4" />
            </button>
          </div>
          <div className="mt-3">
            <h3 className="text-3xl font-extrabold font-mono text-gray-900 dark:text-white">${totalBudget.toLocaleString()}</h3>
            <p className="text-xs text-gray-400 mt-1">December 2024 Budget Limit</p>
          </div>
        </div>

        {/* Card 2: Total Spent & Remaining */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between">
          <span className="text-xs font-semibold uppercase text-gray-400">Total Spend</span>
          <div className="mt-3">
            <h3 className="text-3xl font-extrabold font-mono text-[#5B5CEB]">${totalSpent.toLocaleString()}</h3>
            <p className="text-xs font-bold text-emerald-500 mt-1">
              Remaining Balance: ${remaining.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Card 3: Health Score */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between">
          <span className="text-xs font-semibold uppercase text-gray-400">Budget Health Status</span>
          <div className="mt-3 flex items-center justify-between">
            <h3 className="text-3xl font-extrabold font-mono text-gray-900 dark:text-white">{percentSpent}%</h3>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/80 dark:text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" /> On Track
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-1">+$180.00 efficiency vs last month</p>
        </div>

      </div>

      {/* 3. Filter Toolbar */}
      <FilterToolbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        sortBy={sortBy}
        setSortBy={setSortBy}
        placeholder="Search budget categories..."
      />

      {/* 4. Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Category Budget Cards */}
        <div className="lg:col-span-8 space-y-4">
          {filteredBudgets.map((b) => {
            const perc = Math.round((b.spent / b.budgeted) * 100);
            const clampedPerc = Math.min(perc, 100);
            const leftAmt = b.budgeted - b.spent;
            const isOver = leftAmt < 0;

            return (
              <div
                key={b.category}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm hover:shadow-md transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-[#5B5CEB]`}>
                      <b.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-gray-900 dark:text-white">{b.category}</h4>
                      <p className="text-xs text-gray-400">
                        Budgeted: ${b.budgeted} • Spent: ${b.spent.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      b.status === 'Healthy' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/80 dark:text-emerald-400' :
                      b.status === 'Warning' ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/80 dark:text-amber-400' :
                      'bg-rose-50 text-rose-600 dark:bg-rose-950/80 dark:text-rose-400'
                    }`}>
                      {b.status}
                    </span>
                    <button className="p-1.5 text-gray-400 hover:text-[#5B5CEB]"><Edit3 className="w-4 h-4" /></button>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2.5 rounded-full bg-gray-100 dark:bg-slate-800 overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-700 ${b.color}`} style={{ width: `${clampedPerc}%` }} />
                </div>

                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#5B5CEB] font-mono">{perc}% Used</span>
                  <div className="flex gap-4">
                    <span className={`font-mono ${isOver ? 'text-rose-500' : 'text-emerald-500'}`}>
                      {isOver ? `$${Math.abs(leftAmt).toFixed(2)} over limit` : `$${leftAmt.toFixed(2)} remaining`}
                    </span>
                    <span className="text-gray-400">{b.transactions} transactions</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Alerts & Past History */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Overspent Alert Box */}
          <div className="p-6 rounded-3xl bg-rose-500 text-white shadow-xl shadow-rose-500/20 space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-200" />
              <h3 className="text-base font-bold">Category Alert!</h3>
            </div>
            <p className="text-xs text-rose-100">
              Shopping category exceeded by <strong className="text-white font-mono font-bold">$56.20</strong>. Consider reallocating from Entertainment.
            </p>
            <button className="w-full py-2.5 rounded-xl bg-white text-rose-600 text-xs font-bold hover:bg-rose-50 transition-colors">
              Reallocate Budget
            </button>
          </div>

          {/* Past 3 Months Performance */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-gray-900 dark:text-white">Past 3 Months History</h3>
            <div className="space-y-4">
              {pastMonths.map((pm) => (
                <div key={pm.month} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-gray-700 dark:text-gray-300">{pm.month}</span>
                    <span className="font-mono text-gray-500 dark:text-gray-400">${pm.spent} / ${pm.budget}</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-gray-100 dark:bg-slate-800 overflow-hidden">
                    <div className="h-full rounded-full bg-[#5B5CEB]" style={{ width: `${(pm.spent / pm.budget) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5">
            <button className="w-full py-3 px-4 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-gray-300 text-xs font-bold hover:bg-gray-50 flex items-center justify-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-gray-400" /> Adjust All Limits
            </button>
            <button className="w-full py-3 px-4 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-gray-300 text-xs font-bold hover:bg-gray-50 flex items-center justify-center gap-2">
              <RotateCcw className="w-4 h-4 text-gray-400" /> Reset Defaults
            </button>
          </div>

        </div>

      </div>

      {/* Add Expense / Budget Modal */}
      <AddExpenseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onExpenseAdded={() => toast.success('Budget category updated!')}
      />

    </div>
  );
};

export default Budget;
