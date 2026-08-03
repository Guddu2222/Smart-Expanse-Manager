import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  X, 
  Receipt, 
  FileText, 
  PieChart, 
  LayoutDashboard, 
  BarChart3, 
  ArrowRight,
  Sparkles,
  Tag,
  Calendar,
  DollarSign
} from 'lucide-react';
import api from '../../api/axios';

const CommandPalette = ({ isOpen, onClose, initialQuery = '' }) => {
  const [query, setQuery] = useState(initialQuery);
  const [expenses, setExpenses] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Mock defaults for fresh accounts
  const defaultExpenses = [
    { _id: '1', title: 'Whole Foods Market', category: 'Food', amount: 125.50, type: 'expense', notes: 'Weekly groceries' },
    { _id: '2', title: 'Shell Gas Station', category: 'Transport', amount: 65.00, type: 'expense', notes: 'Fuel fill-up' },
    { _id: '3', title: 'Netflix Subscription', category: 'Entertainment', amount: 15.99, type: 'expense', notes: 'Monthly plan' },
    { _id: '4', title: 'Acme Corp Salary', category: 'Income', amount: 4500.00, type: 'income', notes: 'Payroll payout' },
    { _id: '5', title: 'Uber Ride', category: 'Transport', amount: 24.50, type: 'expense', notes: 'Airport commute' },
    { _id: '6', title: 'Apple Store Purchase', category: 'Electronics', amount: 299.00, type: 'expense', notes: 'AirPods Max' }
  ];

  const defaultInvoices = [
    { _id: 'inv-101', clientName: 'Acme Enterprises', clientEmail: 'billing@acme.com', totalAmount: 4250.00, status: 'pending' },
    { _id: 'inv-102', clientName: 'Stripe Global', clientEmail: 'finance@stripe.com', totalAmount: 8900.00, status: 'paid' },
    { _id: 'inv-103', clientName: 'Mercury Banking', clientEmail: 'accounts@mercury.com', totalAmount: 1450.00, status: 'overdue' }
  ];

  const budgetCategories = [
    { name: 'Food & Dining', budgeted: 800, spent: 486.90 },
    { name: 'Transportation', budgeted: 600, spent: 492.75 },
    { name: 'Bills & Utilities', budgeted: 500, spent: 354.59 },
    { name: 'Shopping', budgeted: 400, spent: 456.20 },
    { name: 'Entertainment', budgeted: 300, spent: 180.99 }
  ];

  const pages = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, desc: 'Overview of finances & recent metrics' },
    { name: 'Expenses & Transactions', path: '/expenses', icon: Receipt, desc: 'Track spending, view audit log, add expenses' },
    { name: 'Invoices Control', path: '/invoices', icon: FileText, desc: 'Manage client billing & PDF invoices' },
    { name: 'Budget Planning', path: '/budget', icon: PieChart, desc: 'Monthly limits, category caps & health score' },
    { name: 'Financial Analytics', path: '/analytics', icon: BarChart3, desc: 'Cashflow trends, revenue breakdown & insights' },
  ];

  useEffect(() => {
    if (isOpen) {
      setQuery(initialQuery);
      setTimeout(() => inputRef.current?.focus(), 50);
      
      const fetchData = async () => {
        setLoading(true);
        try {
          const [expRes, invRes] = await Promise.all([
            api.get('/expenses').catch(() => ({ data: [] })),
            api.get('/invoices').catch(() => ({ data: [] }))
          ]);
          setExpenses(expRes.data?.length > 0 ? expRes.data : defaultExpenses);
          setInvoices(invRes.data?.length > 0 ? invRes.data : defaultInvoices);
        } catch (err) {
          setExpenses(defaultExpenses);
          setInvoices(defaultInvoices);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }
  }, [isOpen, initialQuery]);

  if (!isOpen) return null;

  const cleanQuery = query.trim().toLowerCase();

  // Filter matching items
  const matchedPages = cleanQuery
    ? pages.filter(p => p.name.toLowerCase().includes(cleanQuery) || p.desc.toLowerCase().includes(cleanQuery))
    : pages;

  const matchedExpenses = cleanQuery
    ? (expenses.length > 0 ? expenses : defaultExpenses).filter(e => 
        e.title?.toLowerCase().includes(cleanQuery) ||
        e.category?.toLowerCase().includes(cleanQuery) ||
        e.notes?.toLowerCase().includes(cleanQuery) ||
        e.amount?.toString().includes(cleanQuery)
      )
    : (expenses.length > 0 ? expenses : defaultExpenses).slice(0, 4);

  const matchedInvoices = cleanQuery
    ? (invoices.length > 0 ? invoices : defaultInvoices).filter(i => 
        i.clientName?.toLowerCase().includes(cleanQuery) ||
        i.clientEmail?.toLowerCase().includes(cleanQuery) ||
        i._id?.toLowerCase().includes(cleanQuery) ||
        i.totalAmount?.toString().includes(cleanQuery)
      )
    : (invoices.length > 0 ? invoices : defaultInvoices).slice(0, 3);

  const matchedBudgets = cleanQuery
    ? budgetCategories.filter(b => b.name.toLowerCase().includes(cleanQuery))
    : budgetCategories.slice(0, 3);

  const hasResults = matchedPages.length > 0 || matchedExpenses.length > 0 || matchedInvoices.length > 0 || matchedBudgets.length > 0;

  const handleSelectPage = (path) => {
    navigate(path);
    onClose();
  };

  const handleSelectExpense = (title) => {
    navigate(`/expenses?search=${encodeURIComponent(title)}`);
    onClose();
  };

  const handleSelectInvoice = (clientName) => {
    navigate(`/invoices?search=${encodeURIComponent(clientName)}`);
    onClose();
  };

  const handleSelectBudget = (category) => {
    navigate(`/budget?search=${encodeURIComponent(category)}`);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-gray-900/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.15 }}
          className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-slate-800 overflow-hidden flex flex-col max-h-[80vh]"
        >
          {/* Header Search Box */}
          <div className="relative flex items-center px-4 py-3.5 border-b border-gray-100 dark:border-slate-800">
            <Search className="w-5 h-5 text-indigo-500 mr-3 flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search expenses, invoices, budgets, or navigate pages..."
              className="w-full bg-transparent text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none"
            />
            {query && (
              <button 
                onClick={() => setQuery('')}
                className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 mr-2"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={onClose}
              className="px-2 py-1 rounded-lg text-xs font-mono font-medium text-gray-400 bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700"
            >
              ESC
            </button>
          </div>

          {/* Search Results Content */}
          <div className="overflow-y-auto p-4 space-y-5 flex-1">
            {!hasResults ? (
              <div className="py-12 text-center text-gray-400 text-sm">
                <Search className="w-8 h-8 mx-auto mb-2 opacity-40 text-indigo-500" />
                No matching records or pages found for "<span className="text-gray-600 dark:text-gray-300 font-semibold">{query}</span>"
              </div>
            ) : (
              <>
                {/* 1. Quick Page Navigations */}
                {matchedPages.length > 0 && (
                  <div>
                    <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider px-2 mb-2">
                      Navigation Pages
                    </div>
                    <div className="space-y-1">
                      {matchedPages.map((p) => {
                        const Icon = p.icon;
                        return (
                          <div
                            key={p.path}
                            onClick={() => handleSelectPage(p.path)}
                            className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-indigo-50/80 dark:hover:bg-slate-800/80 group cursor-pointer transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-[#5B5CEB]">
                                <Icon className="w-4 h-4" />
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-gray-900 dark:text-white group-hover:text-[#5B5CEB] transition-colors">
                                  {p.name}
                                </h4>
                                <p className="text-[11px] text-gray-400">{p.desc}</p>
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#5B5CEB] group-hover:translate-x-0.5 transition-all" />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 2. Expenses & Transactions */}
                {matchedExpenses.length > 0 && (
                  <div>
                    <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider px-2 mb-2 flex items-center justify-between">
                      <span>Transactions & Expenses</span>
                      <span className="text-[10px] text-indigo-500 font-normal">{matchedExpenses.length} found</span>
                    </div>
                    <div className="space-y-1">
                      {matchedExpenses.map((ex) => (
                        <div
                          key={ex._id}
                          onClick={() => handleSelectExpense(ex.title)}
                          className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-indigo-50/80 dark:hover:bg-slate-800/80 group cursor-pointer transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                              <Receipt className="w-4 h-4" />
                            </div>
                            <div>
                              <h4 className="text-xs font-bold text-gray-900 dark:text-white group-hover:text-[#5B5CEB] transition-colors">
                                {ex.title}
                              </h4>
                              <p className="text-[11px] text-gray-400">
                                {ex.category} {ex.notes ? `• ${ex.notes}` : ''}
                              </p>
                            </div>
                          </div>
                          <span className="font-mono font-bold text-xs text-gray-900 dark:text-white">
                            ${ex.amount?.toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. Invoices */}
                {matchedInvoices.length > 0 && (
                  <div>
                    <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider px-2 mb-2 flex items-center justify-between">
                      <span>Invoices</span>
                      <span className="text-[10px] text-indigo-500 font-normal">{matchedInvoices.length} found</span>
                    </div>
                    <div className="space-y-1">
                      {matchedInvoices.map((inv) => (
                        <div
                          key={inv._id}
                          onClick={() => handleSelectInvoice(inv.clientName)}
                          className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-indigo-50/80 dark:hover:bg-slate-800/80 group cursor-pointer transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400">
                              <FileText className="w-4 h-4" />
                            </div>
                            <div>
                              <h4 className="text-xs font-bold text-gray-900 dark:text-white group-hover:text-[#5B5CEB] transition-colors">
                                {inv.clientName}
                              </h4>
                              <p className="text-[11px] text-gray-400">{inv.clientEmail} • Status: {inv.status?.toUpperCase()}</p>
                            </div>
                          </div>
                          <span className="font-mono font-bold text-xs text-gray-900 dark:text-white">
                            ${inv.totalAmount?.toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. Budget Categories */}
                {matchedBudgets.length > 0 && (
                  <div>
                    <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider px-2 mb-2 flex items-center justify-between">
                      <span>Budget Categories</span>
                    </div>
                    <div className="space-y-1">
                      {matchedBudgets.map((b) => (
                        <div
                          key={b.name}
                          onClick={() => handleSelectBudget(b.name)}
                          className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-indigo-50/80 dark:hover:bg-slate-800/80 group cursor-pointer transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
                              <PieChart className="w-4 h-4" />
                            </div>
                            <div>
                              <h4 className="text-xs font-bold text-gray-900 dark:text-white group-hover:text-[#5B5CEB] transition-colors">
                                {b.name}
                              </h4>
                              <p className="text-[11px] text-gray-400">Spent: ${b.spent} of ${b.budgeted} cap</p>
                            </div>
                          </div>
                          <span className="text-xs font-bold text-[#5B5CEB]">
                            {Math.round((b.spent / b.budgeted) * 100)}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Footer Shortcuts */}
          <div className="px-4 py-2.5 bg-gray-50 dark:bg-slate-800/60 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-gray-400">
            <div className="flex items-center gap-3">
              <span>Press <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-700 text-gray-600 dark:text-gray-300 shadow-sm border border-gray-200 dark:border-slate-600">Esc</kbd> to exit</span>
              <span>•</span>
              <span>Search across transactions, invoices & pages</span>
            </div>
            <span className="flex items-center gap-1 text-[#5B5CEB] font-semibold">
              <Sparkles className="w-3 h-3" /> SmartXM Search
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CommandPalette;
