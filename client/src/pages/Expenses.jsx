import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import dayjs from 'dayjs';
import api from '../api/axios';
import { 
  Receipt, 
  TrendingDown, 
  Clock, 
  DollarSign, 
  ShoppingBag, 
  Fuel, 
  Tv, 
  Briefcase, 
  Building2, 
  CreditCard, 
  CheckCircle2, 
  Edit3, 
  Trash2, 
  Plus, 
  Sparkles,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  SlidersHorizontal,
  PieChart as PieIcon
} from 'lucide-react';

import PageHeader from '../components/common/PageHeader';
import FilterToolbar from '../components/common/FilterToolbar';
import MetricCard from '../components/dashboard/MetricCard';
import ExpenseDonutChart from '../components/dashboard/ExpenseDonutChart';
import AddExpenseModal from '../components/dashboard/AddExpenseModal';
import { toast } from 'react-toastify';

const Expenses = () => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter & Search states
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('table');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [formData, setFormData] = useState({
    title: '', amount: '', category: 'Food', type: 'expense', date: dayjs().format('YYYY-MM-DD'), notes: ''
  });

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const res = await api.get('/expenses');
      const data = res.data || [];
      setExpenses(data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleOpenModal = (record = null) => {
    if (record) {
      setCurrentRecord(record);
      setFormData({
        title: record.title,
        amount: record.amount,
        category: record.category || 'Food',
        type: record.type || 'expense',
        date: dayjs(record.date).format('YYYY-MM-DD'),
        notes: record.notes || ''
      });
    } else {
      setCurrentRecord(null);
      setFormData({ 
        title: '', 
        amount: '', 
        category: 'Food', 
        type: 'expense', 
        date: dayjs().format('YYYY-MM-DD'), 
        notes: '' 
      });
    }
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await api.delete(`/expenses/${id}`);
        toast.success('Record deleted');
        fetchExpenses();
      } catch (error) {
        console.error(error);
        toast.error('Failed to delete record');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (currentRecord) {
        await api.put(`/expenses/${currentRecord._id}`, formData);
        toast.success('Transaction updated successfully!');
      } else {
        await api.post('/expenses', formData);
        toast.success('Transaction created successfully!');
      }
      setIsModalOpen(false);
      fetchExpenses();
    } catch (error) {
      console.error(error);
      toast.error('Error saving record');
    }
  };

  // Mock Defaults for fresh accounts
  const defaultExpenses = [
    { _id: '1', title: 'Whole Foods Market', category: 'Food', date: new Date().toISOString(), amount: 125.50, type: 'expense', method: 'Visa •• 4242', status: 'Completed', notes: 'Weekly groceries' },
    { _id: '2', title: 'Shell Gas Station', category: 'Transport', date: new Date(Date.now() - 86400000).toISOString(), amount: 65.00, type: 'expense', method: 'Apple Pay', status: 'Completed', notes: 'Fuel fill-up' },
    { _id: '3', title: 'Netflix Subscription', category: 'Entertainment', date: new Date(Date.now() - 172800000).toISOString(), amount: 15.99, type: 'expense', method: 'Visa •• 4242', status: 'Completed', notes: 'Monthly plan' },
    { _id: '4', title: 'Acme Corp Salary', category: 'Income', date: new Date(Date.now() - 259200000).toISOString(), amount: 4500.00, type: 'income', method: 'Direct Deposit', status: 'Completed', notes: 'Payroll payout' },
    { _id: '5', title: 'Uber Ride', category: 'Transport', date: new Date(Date.now() - 345600000).toISOString(), amount: 24.50, type: 'expense', method: 'Apple Pay', status: 'Pending', notes: 'Airport commute' },
    { _id: '6', title: 'Apple Store Purchase', category: 'Electronics', date: new Date(Date.now() - 432000000).toISOString(), amount: 299.00, type: 'expense', method: 'Mastercard •• 8812', status: 'Completed', notes: 'AirPods Max' }
  ];

  const displayList = (expenses && expenses.length > 0) ? expenses : defaultExpenses;

  // Filter & Sort Logic
  const filteredExpenses = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return displayList.filter(ex => {
      const titleMatch = (ex.title || '').toLowerCase().includes(term);
      const categoryMatch = (ex.category || '').toLowerCase().includes(term);
      const notesMatch = (ex.notes || '').toLowerCase().includes(term);
      const methodMatch = (ex.method || '').toLowerCase().includes(term);
      const amountMatch = ex.amount != null && ex.amount.toString().includes(term);
      
      const matchesSearch = !term || titleMatch || categoryMatch || notesMatch || methodMatch || amountMatch;
      const matchesCat = selectedCategory === 'all' || (ex.category || '').toLowerCase() === selectedCategory.toLowerCase();
      return matchesSearch && matchesCat;
    }).sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'oldest') return new Date(a.date) - new Date(b.date);
      if (sortBy === 'highest') return (b.amount || 0) - (a.amount || 0);
      if (sortBy === 'lowest') return (a.amount || 0) - (b.amount || 0);
      return 0;
    });
  }, [displayList, searchTerm, selectedCategory, sortBy]);

  // Derived KPI Stats
  const totalExpense = useMemo(() => {
    return displayList.filter(e => e.type === 'expense').reduce((sum, e) => sum + e.amount, 0);
  }, [displayList]);

  const thisMonthExpenses = useMemo(() => {
    const startOfMonth = dayjs().startOf('month');
    return displayList
      .filter(e => e.type === 'expense' && dayjs(e.date).isAfter(startOfMonth))
      .reduce((sum, e) => sum + e.amount, 0);
  }, [displayList]);

  const avgTransaction = useMemo(() => {
    const expList = displayList.filter(e => e.type === 'expense');
    return expList.length > 0 ? (totalExpense / expList.length) : 84.20;
  }, [displayList, totalExpense]);

  const categoryMap = useMemo(() => {
    const map = {};
    displayList.filter(e => e.type === 'expense').forEach(e => {
      map[e.category] = (map[e.category] || 0) + e.amount;
    });
    return map;
  }, [displayList]);

  const getMerchantIcon = (title, category) => {
    const name = (title + ' ' + category).toLowerCase();
    if (name.includes('food') || name.includes('grocer')) 
      return { icon: ShoppingBag, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400' };
    if (name.includes('gas') || name.includes('shell') || name.includes('transport') || name.includes('uber')) 
      return { icon: Fuel, color: 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400' };
    if (name.includes('netflix') || name.includes('entertainment')) 
      return { icon: Tv, color: 'bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400' };
    if (name.includes('income') || name.includes('salary')) 
      return { icon: Briefcase, color: 'bg-indigo-50 text-[#5B5CEB] dark:bg-indigo-950/60 dark:text-indigo-400' };
    return { icon: Building2, color: 'bg-gray-100 text-gray-600 dark:bg-slate-800 dark:text-gray-300' };
  };

  const categoriesList = ['Food', 'Transport', 'Entertainment', 'Electronics', 'Utilities', 'Shopping'];

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse p-2">
        <div className="h-20 bg-gray-200 dark:bg-slate-800 rounded-3xl" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => <div key={i} className="h-32 bg-gray-200 dark:bg-slate-800 rounded-3xl" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16">
      
      {/* 1. Page Header */}
      <PageHeader
        title="Expense Management"
        subtitle="Track, audit, and organize your company transactions efficiently."
        breadcrumb={['Dashboard', 'Expenses']}
        primaryActionText="Add Expense"
        onPrimaryAction={() => handleOpenModal()}
        secondaryActionText="Export Data"
        onSecondaryAction={() => toast.info('Exporting expense records...')}
      />

      {/* 2. KPI Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Expenses"
          value={totalExpense}
          change="+4.2%"
          isPositive={false}
          icon={Receipt}
          iconBg="bg-rose-50 dark:bg-rose-950/60 text-rose-500"
          color="#EF4444"
          sparklineData={[3200, 3100, 3400, 3240, 3500, totalExpense]}
        />
        <MetricCard
          title="This Month Spent"
          value={thisMonthExpenses > 0 ? thisMonthExpenses : 3240.80}
          change="-8.2%"
          isPositive={true}
          icon={TrendingDown}
          iconBg="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-500"
          color="#10B981"
          sparklineData={[3800, 3500, 3200, 3400, 3100, 3240]}
        />
        <MetricCard
          title="Pending Approval"
          value="$240.50"
          change="3 Items"
          isPositive={false}
          icon={Clock}
          iconBg="bg-amber-50 dark:bg-amber-950/60 text-amber-500"
          color="#F59E0B"
          sparklineData={[100, 150, 200, 180, 240]}
        />
        <MetricCard
          title="Avg Transaction"
          value={avgTransaction}
          change="Per Purchase"
          isPositive={true}
          icon={DollarSign}
          iconBg="bg-indigo-50 dark:bg-indigo-950/60 text-[#5B5CEB]"
          color="#5B5CEB"
          sparklineData={[75, 80, 78, 82, 85, avgTransaction]}
        />
      </div>

      {/* 3. Filter Toolbar */}
      <FilterToolbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categories={categoriesList}
        sortBy={sortBy}
        setSortBy={setSortBy}
        viewMode={viewMode}
        setViewMode={setViewMode}
        placeholder="Search expenses by title or category..."
      />

      {/* 4. Main Content (2 Columns: Table 8 Cols, Breakdown 4 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Data Table or Grid */}
        <div className="lg:col-span-8 space-y-6">
          
          {viewMode === 'table' ? (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm overflow-hidden">
              <div className="overflow-x-auto no-scrollbar">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100 dark:border-slate-800 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                      <th className="pb-3 px-2">Merchant & Notes</th>
                      <th className="pb-3 px-2">Category</th>
                      <th className="pb-3 px-2">Date</th>
                      <th className="pb-3 px-2">Status</th>
                      <th className="pb-3 px-2 text-right">Amount</th>
                      <th className="pb-3 px-2 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-slate-800/60 text-xs">
                    {filteredExpenses.map((ex) => {
                      const { icon: MerchantIcon, color: iconColor } = getMerchantIcon(ex.title, ex.category);
                      const isIncome = ex.type === 'income';

                      return (
                        <tr key={ex._id} className="group hover:bg-gray-50/80 dark:hover:bg-slate-800/40 transition-colors">
                          
                          {/* Merchant Title */}
                          <td className="py-4 px-2">
                            <div className="flex items-center gap-3">
                              <div className={`p-2.5 rounded-2xl ${iconColor} flex-shrink-0`}>
                                <MerchantIcon className="w-4 h-4" />
                              </div>
                              <div>
                                <p className="font-bold text-gray-900 dark:text-white group-hover:text-[#5B5CEB] transition-colors">
                                  {ex.title}
                                </p>
                                <p className="text-[11px] text-gray-400 truncate max-w-xs">{ex.notes || 'Transaction note'}</p>
                              </div>
                            </div>
                          </td>

                          {/* Category Badge */}
                          <td className="py-4 px-2">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-xl text-[11px] font-medium bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300">
                              {ex.category}
                            </span>
                          </td>

                          {/* Date */}
                          <td className="py-4 px-2 text-gray-500 dark:text-gray-400 font-medium whitespace-nowrap">
                            {dayjs(ex.date).format('MMM DD, YYYY')}
                          </td>

                          {/* Status Chip */}
                          <td className="py-4 px-2">
                            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              (ex.status || 'Completed') === 'Completed'
                                ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/80 dark:text-emerald-400'
                                : 'bg-amber-50 text-amber-600 dark:bg-amber-950/80 dark:text-amber-400'
                            }`}>
                              <CheckCircle2 className="w-3 h-3" />
                              {ex.status || 'Completed'}
                            </span>
                          </td>

                          {/* Amount */}
                          <td className="py-4 px-2 text-right">
                            <span className={`font-mono font-bold text-sm ${
                              isIncome ? 'text-emerald-500' : 'text-gray-900 dark:text-white'
                            }`}>
                              {isIncome ? '+' : '-'}${ex.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </span>
                          </td>

                          {/* Actions */}
                          <td className="py-4 px-2 text-right">
                            <div className="flex items-center justify-end gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                              <button
                                onClick={() => handleOpenModal(ex)}
                                className="p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-500 dark:text-gray-400 hover:text-[#5B5CEB]"
                                title="Edit Expense"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDelete(ex._id)}
                                className="p-1.5 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/50 text-gray-400 hover:text-rose-500"
                                title="Delete Expense"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>

                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-100 dark:border-slate-800 text-xs font-medium text-gray-500">
                <span>Showing 1 to {filteredExpenses.length} of {filteredExpenses.length} entries</span>
                <div className="flex items-center gap-1">
                  <button className="p-1.5 rounded-xl border border-gray-200 dark:border-slate-800 disabled:opacity-50"><ChevronLeft className="w-4 h-4" /></button>
                  <button className="px-3 py-1.5 rounded-xl bg-[#5B5CEB] text-white font-bold">1</button>
                  <button className="p-1.5 rounded-xl border border-gray-200 dark:border-slate-800 disabled:opacity-50"><ChevronRight className="w-4 h-4" /></button>
                </div>
              </div>

            </div>
          ) : (
            /* Grid View Mode */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredExpenses.map((ex) => {
                const { icon: MerchantIcon, color: iconColor } = getMerchantIcon(ex.title, ex.category);
                const isIncome = ex.type === 'income';

                return (
                  <div key={ex._id} className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-2xl ${iconColor}`}>
                        <MerchantIcon className="w-5 h-5" />
                      </div>
                      <span className={`font-mono font-extrabold text-base ${isIncome ? 'text-emerald-500' : 'text-gray-900 dark:text-white'}`}>
                        {isIncome ? '+' : '-'}${ex.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-bold text-sm text-gray-900 dark:text-white">{ex.title}</h4>
                      <p className="text-xs text-gray-400 mt-0.5">{ex.category} • {dayjs(ex.date).format('MMM DD, YYYY')}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-gray-100 dark:border-slate-800/60 flex items-center justify-between">
                      <span className="text-[11px] text-gray-400 font-mono">{ex.method || 'Visa •• 4242'}</span>
                      <div className="flex items-center gap-1">
                        <button onClick={() => handleOpenModal(ex)} className="p-1 text-gray-400 hover:text-[#5B5CEB]"><Edit3 className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(ex._id)} className="p-1 text-gray-400 hover:text-rose-500"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>

        {/* Right Column: Breakdown & AI Intelligence */}
        <div className="lg:col-span-4 space-y-6">
          <ExpenseDonutChart categoryData={categoryMap} />

          {/* AI Insights & Budget Warning Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-600 text-white shadow-xl shadow-indigo-500/20 relative overflow-hidden space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-100">AI Budget Assistant</span>
            </div>
            <h4 className="text-base font-extrabold leading-snug">
              Food & Groceries account for 35% of overall spending.
            </h4>
            <p className="text-xs text-indigo-100/90 leading-relaxed">
              You are projected to stay $350 under budget by month end if current trend continues.
            </p>
            <button className="w-full py-2 px-3 rounded-xl bg-white text-[#5B5CEB] text-xs font-bold hover:bg-indigo-50 transition-colors">
              Optimise Budget Allocation
            </button>
          </div>
        </div>

      </div>

      {/* Floating FAB */}
      <button
        onClick={() => handleOpenModal()}
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-tr from-[#5B5CEB] to-[#7C3AED] text-white rounded-full flex items-center justify-center shadow-xl shadow-indigo-500/40 hover:scale-110 active:scale-95 transition-all z-40"
        title="Add Expense"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Add / Edit Expense Modal */}
      <AddExpenseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onExpenseAdded={fetchExpenses}
      />

    </div>
  );
};

export default Expenses;
