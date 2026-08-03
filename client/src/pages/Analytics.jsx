import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../api/axios';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  RadarChart, 
  Radar, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { 
  Sparkles, 
  Lightbulb, 
  TrendingUp, 
  Calendar, 
  Download, 
  FileSpreadsheet, 
  ShieldCheck, 
  Zap, 
  Target,
  ArrowUpRight,
  RefreshCw,
  CheckCircle2
} from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import MetricCard from '../components/dashboard/MetricCard';
import { toast } from 'react-toastify';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('Month');
  const [aiInsights, setAiInsights] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const fetchAIInsights = async () => {
    try {
      setAiLoading(true);
      const res = await api.get('/ai/insights');
      if (res.data) {
        setAiInsights(res.data);
      }
    } catch (err) {
      console.error('Error fetching AI insights:', err);
    } finally {
      setAiLoading(false);
    }
  };

  useEffect(() => {
    fetchAIInsights();
  }, []);

  // Chart Data Sets
  const barData = [
    { name: 'Week 1', lastMonth: 680, thisMonth: 820 },
    { name: 'Week 2', lastMonth: 720, thisMonth: 750 },
    { name: 'Week 3', lastMonth: 740, thisMonth: 900 },
    { name: 'Week 4', lastMonth: 750, thisMonth: 780 },
  ];

  const radarData = [
    { category: 'Housing', score: 90 },
    { category: 'Food', score: 65 },
    { category: 'Transport', score: 75 },
    { category: 'Entertainment', score: 85 },
    { category: 'Utilities', score: 95 },
    { category: 'Savings', score: 80 },
  ];

  const cashFlowData = [
    { month: 'Jul', income: 5200, expense: 3800, net: 1400 },
    { month: 'Aug', income: 4800, expense: 3100, net: 1700 },
    { month: 'Sep', income: 5500, expense: 3500, net: 2000 },
    { month: 'Oct', income: 5100, expense: 2800, net: 2300 },
    { month: 'Nov', income: 5800, expense: 3400, net: 2400 },
    { month: 'Dec', income: 6100, expense: 3240, net: 2860 },
  ];

  const topCategories = [
    { name: 'Food & Dining', transactions: 12, amount: 486.90, percent: 25, color: '#5B5CEB' },
    { name: 'Transportation', transactions: 8, amount: 492.75, percent: 26, color: '#7C3AED' },
    { name: 'Shopping', transactions: 15, amount: 456.20, percent: 24, color: '#10B981' },
    { name: 'Bills & Utilities', transactions: 6, amount: 354.59, percent: 18, color: '#F59E0B' },
    { name: 'Entertainment', transactions: 9, amount: 180.99, percent: 9, color: '#64748B' },
  ];

  const CustomBarTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-900/95 dark:bg-slate-800/95 text-white p-3 rounded-2xl shadow-xl text-xs space-y-1">
          <p className="font-semibold text-gray-400 mb-1">{label}</p>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5B5CEB]" />
            <span className="text-gray-300">This Month:</span>
            <span className="font-mono font-bold">${payload[1]?.value}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-gray-400" />
            <span className="text-gray-300">Last Month:</span>
            <span className="font-mono font-bold">${payload[0]?.value}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* 1. Page Header */}
      <PageHeader
        title="Analytics & BI Intelligence"
        subtitle="AI-driven spending pattern analysis and executive financial health metrics."
        breadcrumb={['Dashboard', 'Analytics']}
        primaryActionText="Generate BI Report"
        onPrimaryAction={() => toast.success('BI Report generated successfully!')}
        secondaryActionText="Export PDF"
        onSecondaryAction={() => toast.info('Exporting Analytics PDF...')}
        badgeText="AI Powered"
      />

      {/* 2. Hero Section: Financial Health Score + AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* AI Insight Card */}
        <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#5B5CEB] via-indigo-600 to-[#7C3AED] text-white shadow-xl shadow-indigo-500/20 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className={`w-4 h-4 text-amber-300 ${aiLoading ? 'animate-spin' : ''}`} />
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-100">
                  AI Intelligence Alert {aiInsights?.source === 'gemini-ai' ? '• Gemini Powered' : ''}
                </span>
              </div>
              <button 
                onClick={fetchAIInsights}
                disabled={aiLoading}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all flex items-center gap-1"
                title="Recalculate AI Insights"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${aiLoading ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Refresh AI</span>
              </button>
            </div>
            
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight pt-1">
              {aiLoading ? 'Analyzing spending trends with Gemini AI...' : (aiInsights?.title || 'You spent 20% more on dining out this month')}
            </h2>
            <p className="text-xs sm:text-sm text-indigo-100/90 max-w-xl leading-relaxed font-medium">
              {aiLoading 
                ? 'Evaluating recent transaction metrics and category velocity...' 
                : (aiInsights?.description || 'Average meal cost increased from $28 to $34. Switching 2 meals/week to prep could save $180.00/mo.')}
            </p>
          </div>

          <div className="relative z-10 mt-6 flex items-center gap-3">
            <button 
              onClick={() => toast.success(`Recommendation applied! Budget updated to optimize spending.`)}
              className="px-4 py-2.5 rounded-2xl bg-white text-[#5B5CEB] hover:bg-indigo-50 text-xs font-bold shadow-md transition-all hover:scale-105 active:scale-95"
            >
              {aiInsights?.recommendation || 'Apply Recommendations'}
            </button>
            <button 
              onClick={() => toast.info('Alert snoozed for 7 days.')}
              className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all"
            >
              Dismiss
            </button>
          </div>
        </div>

        {/* Financial Health Score Gauge Card */}
        <div className="lg:col-span-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm flex flex-col items-center justify-center text-center">
          <div className="flex items-center gap-1.5 mb-2 text-emerald-500 dark:text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Health Score</span>
          </div>

          <div className="relative w-36 h-36 flex items-center justify-center my-1">
            <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="50" className="text-gray-100 dark:text-slate-800" strokeWidth="10" stroke="currentColor" fill="transparent" />
              <circle 
                cx="60" 
                cy="60" 
                r="50" 
                className="text-emerald-500 transition-all duration-1000" 
                strokeWidth="10" 
                strokeDasharray="314" 
                strokeDashoffset={314 * (1 - (aiInsights?.healthScore || 85) / 100)} 
                strokeLinecap="round" 
                stroke="currentColor" 
                fill="transparent" 
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-extrabold font-mono text-gray-900 dark:text-white">
                {aiInsights?.healthScore || 85}
              </span>
              <span className="text-[10px] text-gray-400 font-bold uppercase">Out of 100</span>
            </div>
          </div>

          <span className="text-xs font-bold text-gray-900 dark:text-white mt-1">
            {(aiInsights?.healthScore || 85) >= 80 ? 'Excellent Financial Stability' : 'Moderate Financial Health'}
          </span>
          <p className="text-[11px] text-gray-400">Calculated in real-time by AI</p>
        </div>

      </div>

      {/* 3. Time Filter Pills */}
      <div className="flex items-center justify-between">
        <div className="flex items-center p-1 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 text-xs font-semibold text-gray-600 dark:text-gray-400">
          {['Week', 'Month', 'Quarter', 'Year'].map(t => (
            <button
              key={t}
              onClick={() => setTimeRange(t)}
              className={`px-5 py-2 rounded-xl transition-all ${
                timeRange === t ? 'bg-[#5B5CEB] text-white shadow-md font-bold' : 'hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <button onClick={() => toast.info('Downloading PDF Report...')} className="px-3.5 py-2 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 flex items-center gap-1.5">
            <Download className="w-3.5 h-3.5 text-gray-400" /> PDF Report
          </button>
          <button onClick={() => toast.info('Exporting CSV data...')} className="px-3.5 py-2 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 flex items-center gap-1.5">
            <FileSpreadsheet className="w-3.5 h-3.5 text-gray-400" /> Export CSV
          </button>
        </div>
      </div>

      {/* 4. BI Charts Grid: Monthly Bar Comparison + Spending Habits Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Monthly Comparison Bar Chart */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Weekly / Monthly Spend Comparison</h3>
              <p className="text-xs text-gray-400">Current month vs Previous month</p>
            </div>
            <span className="text-xs font-bold font-mono text-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-full">
              +12% Efficiency
            </span>
          </div>

          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} barGap={6}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={(v) => `$${v}`} />
                <Tooltip content={<CustomBarTooltip />} />
                <Bar dataKey="lastMonth" fill="#CBD5E1" radius={[6, 6, 0, 0]} maxBarSize={28} />
                <Bar dataKey="thisMonth" fill="#5B5CEB" radius={[6, 6, 0, 0]} maxBarSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Radar Chart: Category Spending Habits */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Spending Discipline Radar</h3>
            <p className="text-xs text-gray-400">Budget compliance scores by category</p>
          </div>

          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="category" tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                <Radar name="Budget Health" dataKey="score" stroke="#5B5CEB" fill="#5B5CEB" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* 5. Top Categories Progress List + Smart Savings AI */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Category Performance */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Category Spend Breakdown</h3>
          <div className="space-y-4">
            {topCategories.map((cat) => (
              <div key={cat.name} className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-gray-900 dark:text-white">{cat.name}</span>
                  <span className="font-mono font-bold text-gray-700 dark:text-gray-300">
                    ${cat.amount.toFixed(2)} ({cat.percent}%)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-gray-100 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${cat.percent}%`, backgroundColor: cat.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Smart Savings Tips Card */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-emerald-500 text-white shadow-xl shadow-emerald-500/20 flex flex-col justify-between space-y-4">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            <h3 className="text-lg font-bold">Smart Savings AI Tips</h3>
          </div>

          <ul className="space-y-2.5 text-xs text-emerald-50 font-medium">
            {aiInsights?.tips?.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-0.5">•</span> {tip}
              </li>
            )) || (
              <>
                <li className="flex items-start gap-2"><span className="mt-0.5">•</span> Switch dining to meal prep: Save ~$180/mo</li>
                <li className="flex items-start gap-2"><span className="mt-0.5">•</span> Cancel unused streaming subscriptions: $45/mo</li>
                <li className="flex items-start gap-2"><span className="mt-0.5">•</span> Auto-transfer 15% salary to high-yield savings</li>
              </>
            )}
          </ul>

          <div className="pt-2 border-t border-emerald-400/40 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-emerald-100">Est. Potential Savings</span>
              <div className="text-2xl font-extrabold font-mono">
                {aiInsights?.estimatedSavings || '$345.00/mo'}
              </div>
            </div>
            <button 
              onClick={() => toast.success('Smart savings automated rules enabled!')}
              className="px-4 py-2 rounded-xl bg-white text-emerald-700 text-xs font-bold hover:bg-emerald-50 transition-all hover:scale-105 active:scale-95"
            >
              Apply All
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Analytics;
