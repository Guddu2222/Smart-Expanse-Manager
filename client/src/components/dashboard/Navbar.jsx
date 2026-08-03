import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  Menu, 
  LogOut, 
  User, 
  Sliders, 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CommandPalette from '../common/CommandPalette';

const Navbar = ({ user, logout, setIsMobileOpen, onOpenAddExpense }) => {
  const { isDark, toggleTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const notifications = [
    { id: 1, title: 'Salary Credited', desc: '+$4,500.00 from Acme Corp', time: '10m ago', icon: TrendingUp, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/50' },
    { id: 2, title: 'Budget Warning', desc: 'Dining out reached 85% limit', time: '1h ago', icon: AlertCircle, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/50' },
    { id: 3, title: 'Invoice Paid', desc: 'Invoice #1042 marked paid', time: '3h ago', icon: CheckCircle2, color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/50' },
  ];

  return (
    <header className="sticky top-0 z-30 w-full glass-header transition-colors">
      <div className="flex items-center justify-between px-4 sm:px-8 py-3.5 max-w-7xl mx-auto">
        
        {/* Left Section: Mobile Menu + Global Search */}
        <div className="flex items-center gap-4 flex-1 max-w-md">
          <button
            onClick={() => setIsMobileOpen(true)}
            className="md:hidden p-2 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-600 dark:text-gray-300 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Command Bar / Search Input */}
          <div 
            onClick={() => setIsSearchOpen(true)}
            className="relative w-full cursor-pointer group"
          >
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-hover:text-[#5B5CEB] transition-colors" />
            <input
              type="text"
              readOnly
              placeholder="Search transactions, budgets, invoices... (⌘K)"
              className="w-full pl-10 pr-12 py-2 text-sm rounded-2xl bg-gray-100/80 dark:bg-slate-800/80 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#5B5CEB]/50 transition-all border border-transparent dark:border-slate-700/50 cursor-pointer"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-gray-200/80 dark:bg-slate-700 text-[10px] font-mono text-gray-500 dark:text-gray-400 group-hover:bg-indigo-100 dark:group-hover:bg-slate-600 transition-colors">
              <span>⌘</span>
              <span>K</span>
            </div>
          </div>
        </div>

        {/* Global Command Palette Modal */}
        <CommandPalette 
          isOpen={isSearchOpen} 
          onClose={() => setIsSearchOpen(false)} 
          initialQuery="" 
        />

        {/* Right Section: Actions & Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Quick Add Expense Button */}
          <button
            onClick={onOpenAddExpense}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#5B5CEB] hover:bg-indigo-600 text-white text-xs font-semibold shadow-md shadow-indigo-500/20 transition-all hover:scale-105 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>New Transaction</span>
          </button>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-2xl bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-600 dark:text-gray-300 transition-all hover:scale-105"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>

          {/* Notifications Center */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfileMenu(false);
              }}
              className="relative p-2.5 rounded-2xl bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-600 dark:text-gray-300 transition-all hover:scale-105"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-indigo-600 ring-2 ring-white dark:ring-slate-900 animate-pulse" />
            </button>

            {/* Notifications Dropdown */}
            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-3 w-80 sm:w-96 rounded-3xl bg-white dark:bg-slate-900 shadow-2xl border border-gray-100 dark:border-slate-800 p-4 z-50"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
                    <h4 className="font-bold text-sm text-gray-900 dark:text-white">Notifications</h4>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                      3 New
                    </span>
                  </div>
                  <div className="divide-y divide-gray-100 dark:divide-slate-800/60 my-2">
                    {notifications.map((n) => (
                      <div key={n.id} className="py-3 flex items-start gap-3 hover:bg-gray-50 dark:hover:bg-slate-800/40 rounded-xl px-2 transition-colors">
                        <div className={`p-2 rounded-xl ${n.color}`}>
                          <n.icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-semibold text-gray-900 dark:text-white">{n.title}</span>
                            <span className="text-[10px] text-gray-400">{n.time}</span>
                          </div>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{n.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="w-full py-2 text-center text-xs font-semibold text-[#5B5CEB] hover:text-indigo-700 dark:hover:text-indigo-400">
                    Mark all as read
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Profile Menu */}
          <div className="relative">
            <button
              onClick={() => {
                setShowProfileMenu(!showProfileMenu);
                setShowNotifications(false);
              }}
              className="flex items-center gap-2 p-1.5 rounded-2xl hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            >
              {user?.profileImage ? (
                <img 
                  src={user.profileImage} 
                  alt={user?.name || "User"} 
                  className="w-8 h-8 rounded-xl object-cover ring-2 ring-indigo-500/20"
                />
              ) : (
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#5B5CEB] to-[#7C3AED] flex items-center justify-center text-white font-bold text-xs">
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'G'}
                </div>
              )}
              <span className="hidden lg:block text-xs font-semibold text-gray-900 dark:text-white">
                {user?.name || "Guddu"}
              </span>
            </button>

            {/* Profile Dropdown Menu */}
            <AnimatePresence>
              {showProfileMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-3 w-56 rounded-3xl bg-white dark:bg-slate-900 shadow-2xl border border-gray-100 dark:border-slate-800 p-2 z-50"
                >
                  <div className="p-3 border-b border-gray-100 dark:border-slate-800 mb-1">
                    <p className="text-xs font-bold text-gray-900 dark:text-white">{user?.name || "Guddu"}</p>
                    <p className="text-[11px] text-gray-400 truncate">{user?.email || "guddu@smartxm.io"}</p>
                  </div>
                  <div className="space-y-1">
                    <button className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-xl transition-colors">
                      <User className="w-4 h-4 text-gray-400" />
                      <span>Account Settings</span>
                    </button>
                    <button className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-xl transition-colors">
                      <Sliders className="w-4 h-4 text-gray-400" />
                      <span>Preferences</span>
                    </button>
                    <button 
                      onClick={logout}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition-colors mt-1"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </header>
  );
};

export default Navbar;
