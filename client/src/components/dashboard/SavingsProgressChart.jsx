import React from 'react';
import { Target, Sparkles, Trophy } from 'lucide-react';

const SavingsProgressChart = ({ current = 8450, goal = 10000 }) => {
  const percentage = Math.min(Math.round((current / goal) * 100), 100);
  const strokeDashoffset = 440 - (440 * percentage) / 100;

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between h-full">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Savings Goal Progress</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Emergency & Investment Fund</p>
        </div>
        <div className="p-2 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-500">
          <Trophy className="w-5 h-5" />
        </div>
      </div>

      {/* Radial Progress Ring */}
      <div className="relative w-full h-48 my-2 flex items-center justify-center">
        <svg className="w-44 h-44 -rotate-90 transform overflow-visible" viewBox="0 0 160 160">
          <circle
            cx="80"
            cy="80"
            r="70"
            className="text-gray-100 dark:text-slate-800"
            strokeWidth="14"
            stroke="currentColor"
            fill="transparent"
          />
          <circle
            cx="80"
            cy="80"
            r="70"
            className="text-[#5B5CEB] transition-all duration-1000 ease-out"
            strokeWidth="14"
            strokeDasharray="440"
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
          />
        </svg>

        {/* Center Percentage & Amount */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-3xl font-extrabold font-mono text-gray-900 dark:text-white">
            {percentage}%
          </span>
          <span className="text-[11px] font-semibold text-emerald-500 dark:text-emerald-400 mt-0.5 flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> On Track
          </span>
        </div>
      </div>

      {/* Footer Info */}
      <div className="pt-3 border-t border-gray-100 dark:border-slate-800/60 flex items-center justify-between text-xs">
        <div className="flex flex-col">
          <span className="text-gray-400">Current Saved</span>
          <span className="font-bold text-gray-900 dark:text-white font-mono">${current.toLocaleString()}</span>
        </div>
        <div className="flex flex-col text-right">
          <span className="text-gray-400">Target Goal</span>
          <span className="font-bold text-gray-900 dark:text-white font-mono">${goal.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default SavingsProgressChart;
