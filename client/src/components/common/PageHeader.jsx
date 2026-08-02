import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Sparkles, Plus, Download, Calendar } from 'lucide-react';

const PageHeader = ({
  title,
  subtitle,
  breadcrumb = ['Dashboard'],
  primaryActionText,
  onPrimaryAction,
  secondaryActionText,
  onSecondaryAction,
  badgeText = 'Live Updates',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-200/60 dark:border-slate-800"
    >
      {/* Title & Breadcrumbs */}
      <div>
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500 font-medium mb-1.5">
          {breadcrumb.map((crumb, idx) => (
            <React.Fragment key={crumb}>
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-gray-300 dark:text-slate-700" />}
              <span className={idx === breadcrumb.length - 1 ? 'text-gray-700 dark:text-gray-300 font-bold' : ''}>
                {crumb}
              </span>
            </React.Fragment>
          ))}
          {badgeText && (
            <span className="ml-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-[#5B5CEB] dark:bg-indigo-950/80 dark:text-indigo-400">
              <Sparkles className="w-3 h-3" />
              {badgeText}
            </span>
          )}
        </div>

        {/* Heading & Subtitle */}
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium mt-1">
            {subtitle}
          </p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2.5 flex-wrap">
        {secondaryActionText && (
          <button
            onClick={onSecondaryAction}
            className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-slate-800 text-xs font-bold shadow-sm transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-gray-400" />
            <span>{secondaryActionText}</span>
          </button>
        )}

        {primaryActionText && (
          <button
            onClick={onPrimaryAction}
            className="px-5 py-2.5 rounded-2xl bg-[#5B5CEB] hover:bg-indigo-600 text-white text-xs font-bold shadow-lg shadow-indigo-500/20 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>{primaryActionText}</span>
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default PageHeader;
