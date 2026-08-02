import React from 'react';
import { Search, Filter, Calendar, SlidersHorizontal, ArrowUpDown, LayoutGrid, List } from 'lucide-react';

const FilterToolbar = ({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  categories = [],
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  placeholder = 'Search records...',
}) => {
  return (
    <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
      
      {/* Search Input */}
      <div className="relative w-full md:w-80">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-2.5 text-xs rounded-2xl bg-gray-100/80 dark:bg-slate-800/80 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#5B5CEB]/40 transition-all border border-transparent dark:border-slate-700/50"
        />
      </div>

      {/* Filter Controls & Dropdowns */}
      <div className="flex items-center gap-2.5 w-full md:w-auto flex-wrap justify-end">
        
        {/* Category Filter */}
        {setSelectedCategory && (
          <div className="relative flex-1 sm:flex-none">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-2xl bg-gray-100/80 dark:bg-slate-800/80 text-gray-700 dark:text-gray-200 border border-transparent dark:border-slate-700/50 focus:outline-none focus:ring-2 focus:ring-[#5B5CEB]/40 cursor-pointer appearance-none pr-8"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
          </div>
        )}

        {/* Sort Dropdown */}
        {setSortBy && (
          <div className="relative flex-1 sm:flex-none">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-2xl bg-gray-100/80 dark:bg-slate-800/80 text-gray-700 dark:text-gray-200 border border-transparent dark:border-slate-700/50 focus:outline-none focus:ring-2 focus:ring-[#5B5CEB]/40 cursor-pointer appearance-none pr-8"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Amount</option>
              <option value="lowest">Lowest Amount</option>
            </select>
            <ArrowUpDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
          </div>
        )}

        {/* Date Filter Button */}
        <button className="px-3.5 py-2.5 text-xs font-semibold rounded-2xl bg-gray-100/80 dark:bg-slate-800/80 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-gray-400" />
          <span className="hidden sm:inline">This Month</span>
        </button>

        {/* View Mode Toggle (Table / Grid) */}
        {setViewMode && (
          <div className="flex items-center p-1 rounded-2xl bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400">
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-xl transition-all ${
                viewMode === 'table' ? 'bg-white dark:bg-slate-900 text-[#5B5CEB] shadow-sm' : 'hover:text-gray-900 dark:hover:text-white'
              }`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-xl transition-all ${
                viewMode === 'grid' ? 'bg-white dark:bg-slate-900 text-[#5B5CEB] shadow-sm' : 'hover:text-gray-900 dark:hover:text-white'
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>

    </div>
  );
};

export default FilterToolbar;
