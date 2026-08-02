import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

const MetricCard = ({ title, value, change, isPositive, icon: Icon, iconBg, sparklineData, color = "#6366F1" }) => {
  const generateSparklinePath = (data) => {
    if (!data || data.length === 0) return '';
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const width = 120;
    const height = 36;
    
    const points = data.map((val, idx) => {
      const x = (idx / (data.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 8) - 4;
      return `${x},${y}`;
    });

    return `M ${points.join(' L ')}`;
  };

  const sparklinePath = generateSparklinePath(sparklineData || [20, 35, 25, 45, 30, 55, 40]);

  return (
    <motion.div
      whileHover={{ y: -3, transition: { duration: 0.15 } }}
      className="p-5 rounded-2xl bg-white dark:bg-[#131927] border border-gray-200/80 dark:border-[#1F293D] shadow-sm hover:shadow-lg hover:border-[#6366F1]/50 dark:hover:border-[#6366F1]/50 transition-all relative overflow-hidden flex flex-col justify-between"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          {title}
        </span>
        <div className={`p-2 rounded-xl ${iconBg || 'bg-indigo-50 dark:bg-indigo-950/60 text-[#6366F1]'}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>

      {/* Main Metric Value & Sparkline */}
      <div className="mt-3 flex items-baseline justify-between gap-2">
        <div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white font-mono tracking-tight">
            {typeof value === 'number' ? `$${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : value}
          </h3>
          <div className="mt-1.5 flex items-center gap-1.5">
            <span className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[11px] font-bold ${
              isPositive 
                ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/80 dark:text-emerald-400' 
                : 'bg-rose-50 text-rose-600 dark:bg-rose-950/80 dark:text-rose-400'
            }`}>
              {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {change}
            </span>
            <span className="text-[10px] font-medium text-gray-400 dark:text-gray-500">vs last month</span>
          </div>
        </div>

        {/* Mini Sparkline Chart */}
        <div className="w-24 h-9 opacity-85 hover:opacity-100 transition-opacity">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 120 36">
            <defs>
              <linearGradient id={`gradient-${title.replace(/\s+/g, '')}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity="0.3" />
                <stop offset="100%" stopColor={color} stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <path
              d={`${sparklinePath} L 120,36 L 0,36 Z`}
              fill={`url(#gradient-${title.replace(/\s+/g, '')})`}
            />
            <path
              d={sparklinePath}
              fill="none"
              stroke={color}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </motion.div>
  );
};

export default MetricCard;
