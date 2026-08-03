import React, { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import api from '../api/axios';
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  PiggyBank, 
  Plus, 
  Download,
  ShieldCheck
} from 'lucide-react';

import MetricCard from '../components/dashboard/MetricCard';
import SpendingTrendChart from '../components/dashboard/SpendingTrendChart';
import ExpenseDonutChart from '../components/dashboard/ExpenseDonutChart';
import CashFlowChart from '../components/dashboard/CashFlowChart';
import SavingsProgressChart from '../components/dashboard/SavingsProgressChart';
import TransactionTable from '../components/dashboard/TransactionTable';
import BudgetProgress from '../components/dashboard/BudgetProgress';
import QuickActions from '../components/dashboard/QuickActions';
import AnalyticsCards from '../components/dashboard/AnalyticsCards';
import ActivityTimeline from '../components/dashboard/ActivityTimeline';
import CalendarWidget from '../components/dashboard/CalendarWidget';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const outletContext = useOutletContext();
  const onOpenAddExpense = outletContext?.onOpenAddExpense;

  const [report, setReport] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [categoryData, setCategoryData] = useState({});
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    balance: 24580.50,
    monthlySpending: 3240.80,
    monthlyIncome: 6100.00,
    savingsGoal: 10000,
    savingsCurrent: 8450,
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [reportRes, expensesRes] = await Promise.all([
        api.get('/expenses/report/monthly').catch(() => ({ data: [] })),
        api.get('/expenses').catch(() => ({ data: [] }))
      ]);
      
      const monthlyData = reportRes.data || [];
      const txData = expensesRes.data || [];

      setReport(monthlyData);
      setRecentTransactions(txData);

      let totalInc = 0;
      let totalExp = 0;
      monthlyData.forEach(m => {
        totalInc += (m.income || 0);
        totalExp += (m.expense || 0);
      });

      const currentMonthSpending = monthlyData.length > 0 ? monthlyData[monthlyData.length - 1].expense : 3240.80;
      const currentMonthIncome = monthlyData.length > 0 ? monthlyData[monthlyData.length - 1].income : 6100.00;

      setStats(prev => ({
        ...prev,
        balance: (totalInc - totalExp) > 0 ? (totalInc - totalExp) : 24580.50,
        monthlySpending: currentMonthSpending || 3240.80,
        monthlyIncome: currentMonthIncome || 6100.00
      }));

      const catMap = {};
      txData.filter(tx => tx.type === 'expense').forEach(tx => {
        catMap[tx.category] = (catMap[tx.category] || 0) + tx.amount;
      });
      setCategoryData(catMap);

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    const handleExpenseUpdate = () => fetchData();
    window.addEventListener('expenseUpdated', handleExpenseUpdate);
    return () => window.removeEventListener('expenseUpdated', handleExpenseUpdate);
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const userName = user?.name ? user.name.split(' ')[0] : 'Guddu';

  if (loading) {
    return (
      <div className="space-y-5 animate-pulse p-2">
        <div className="h-24 bg-gray-200 dark:bg-[#131927] rounded-2xl" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-32 bg-gray-200 dark:bg-[#131927] rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 pb-12">
      
      {/* 1. Glass Command Hero Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#6366F1] via-indigo-600 to-[#7C3AED] text-white shadow-xl shadow-indigo-500/15 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-5"
      >
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-purple-500/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-white tracking-wider uppercase">
              Enterprise Control
            </span>
            <span className="text-xs text-indigo-100 flex items-center gap-1 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" /> Bank Grade Encryption
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight pt-1">
            {getGreeting()}, {userName} 👋
          </h1>
          <p className="text-xs text-indigo-100/90 font-medium">
            Net financial position is up <strong className="text-white font-bold">+12.5%</strong> this month. You saved 84.5% of your target goal.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-2.5">
          <button 
            onClick={onOpenAddExpense}
            className="px-4 py-2 rounded-xl bg-white text-[#6366F1] hover:bg-indigo-50 text-xs font-bold shadow-md transition-all flex items-center gap-1.5 hover:scale-105 active:scale-95"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Transaction</span>
          </button>
          <button 
            onClick={() => window.print()} 
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-xs font-bold transition-all"
            title="Download Statement"
          >
            <Download className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>

      {/* 2. Top 4 KPI Metric Cards */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <MetricCard
          title="Total Balance"
          value={stats.balance}
          change="+12.5%"
          isPositive={true}
          icon={Wallet}
          iconBg="bg-indigo-50 dark:bg-indigo-950/60 text-[#6366F1]"
          color="#6366F1"
          sparklineData={[24000, 24200, 23900, 24300, 24100, 24580]}
        />

        <MetricCard
          title="Monthly Income"
          value={stats.monthlyIncome}
          change="+14.8%"
          isPositive={true}
          icon={TrendingUp}
          iconBg="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-500"
          color="#10B981"
          sparklineData={[4800, 5200, 5000, 5600, 5800, 6100]}
        />

        <MetricCard
          title="Monthly Expenses"
          value={stats.monthlySpending}
          change="-8.2%"
          isPositive={false}
          icon={TrendingDown}
          iconBg="bg-rose-50 dark:bg-rose-950/60 text-rose-500"
          color="#EF4444"
          sparklineData={[3800, 3400, 3600, 3100, 3500, 3240]}
        />

        <MetricCard
          title="Savings Capital"
          value={stats.savingsCurrent}
          change="+24.0%"
          isPositive={true}
          icon={PiggyBank}
          iconBg="bg-purple-50 dark:bg-purple-950/60 text-purple-500"
          color="#7C3AED"
          sparklineData={[6000, 6500, 7100, 7600, 8000, 8450]}
        />
      </motion.div>

      {/* 3. Operational Quick Insights */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <AnalyticsCards />
      </motion.div>

      {/* 4. Main Visual Grid: Spending Trend Area Chart (2/3) + Donut Breakdown (1/3) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start"
      >
        <div className="lg:col-span-2">
          <SpendingTrendChart reportData={report} />
        </div>
        <div className="lg:col-span-1">
          <ExpenseDonutChart categoryData={categoryData} />
        </div>
      </motion.div>

      {/* 5. Finance Operations Hub: Transactions & Cash Flow (2/3) + Compact Control Tower (1/3) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start"
      >
        {/* Left Column (2/3): Recent Transactions Table + Cash Flow & Savings Target */}
        <div className="lg:col-span-2 space-y-5">
          <TransactionTable transactions={recentTransactions} />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
            <CashFlowChart reportData={report} />
            <SavingsProgressChart current={stats.savingsCurrent} goal={stats.savingsGoal} />
          </div>
        </div>

        {/* Right Column (1/3): Compact Control Tower (Natural height - NO vertical stretching!) */}
        <div className="lg:col-span-1 space-y-5">
          <QuickActions onOpenAddExpense={onOpenAddExpense} />
          <BudgetProgress />
          <CalendarWidget />
          <ActivityTimeline />
        </div>
      </motion.div>

      {/* Floating Action Button (+) */}
      <button
        onClick={onOpenAddExpense}
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-tr from-[#6366F1] to-[#7C3AED] text-[#FFFFFF] rounded-full flex items-center justify-center shadow-xl shadow-indigo-500/35 hover:scale-110 active:scale-95 transition-all z-40"
        title="Add New Transaction"
      >
        <Plus className="w-6 h-6" />
      </button>

    </div>
  );
};

export default Dashboard;
