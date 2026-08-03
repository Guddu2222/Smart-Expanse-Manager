import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Receipt, 
  BarChart3, 
  PieChart, 
  FileText, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles,
  Wallet,
  Settings,
  HelpCircle,
  X
} from 'lucide-react';

import Logo, { LogoIcon } from '../common/Logo';

const Sidebar = ({ isCollapsed, setIsCollapsed, isMobileOpen, setIsMobileOpen, user, onImageUpload, isUploading }) => {
  const navigate = useNavigate();
  const fileInputRef = React.useRef(null);

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, badge: null },
    { name: 'Expenses', href: '/expenses', icon: Receipt, badge: 'New' },
    { name: 'Analytics', href: '/analytics', icon: BarChart3, badge: null },
    { name: 'Budget', href: '/budget', icon: PieChart, badge: null },
    { name: 'Invoices', href: '/invoices', icon: FileText, badge: '12' },
  ];

  const secondaryNav = [
    { name: 'Settings', href: '/settings', icon: Settings },
    { name: 'Help & Support', href: '/help', icon: HelpCircle },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between p-4 relative">
      {/* Top Header & Brand */}
      <div>
        <div className="flex items-center justify-between mb-8 px-2 pt-2">
          <div className="flex items-center gap-3">
            {isCollapsed ? (
              <LogoIcon className="w-9 h-9" />
            ) : (
              <Logo showSubtitle={true} />
            )}
          </div>

          {/* Desktop Collapse Toggle */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden md:flex w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-500 dark:text-gray-400 items-center justify-center transition-colors"
            title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>

          {/* Mobile Close Button */}
          {isMobileOpen && (
            <button
              onClick={() => setIsMobileOpen(false)}
              className="md:hidden w-8 h-8 rounded-lg bg-gray-100 dark:bg-slate-800 text-gray-500 flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Main Navigation Links */}
        <div className="space-y-6">
          <div>
            {!isCollapsed && (
              <p className="px-3 text-[11px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">
                Main Menu
              </p>
            )}
            <nav className="space-y-1.5">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    `group relative flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-[#5B5CEB] text-white shadow-md shadow-indigo-500/25'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100/80 dark:hover:bg-slate-800/60 hover:text-gray-900 dark:hover:text-white'
                    } ${isCollapsed ? 'justify-center' : ''}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <item.icon className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                        isActive ? 'text-white' : 'text-gray-500 dark:text-gray-400 group-hover:text-[#5B5CEB]'
                      }`} />
                      
                      {!isCollapsed && (
                        <span className="ml-3 font-medium flex-1 tracking-tight">{item.name}</span>
                      )}

                      {!isCollapsed && item.badge && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/80 dark:text-indigo-400'
                        }`}>
                          {item.badge}
                        </span>
                      )}

                      {/* Tooltip when collapsed */}
                      {isCollapsed && (
                        <div className="absolute left-full ml-3 px-3 py-1.5 bg-gray-900 text-white dark:bg-slate-800 text-xs font-semibold rounded-lg shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
                          {item.name}
                        </div>
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* SmartXM Insights Promo Widget */}
      {!isCollapsed && (
        <div 
          onClick={() => {
            navigate('/analytics');
            if (setIsMobileOpen) setIsMobileOpen(false);
          }}
          className="my-4 p-4 rounded-2xl bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-indigo-600/5 border border-indigo-200/50 dark:border-indigo-800/30 relative overflow-hidden cursor-pointer group hover:border-[#5B5CEB]/50 transition-all"
        >
          <div className="flex items-center gap-2 mb-1.5">
            <Sparkles className="w-4 h-4 text-[#5B5CEB] group-hover:rotate-12 transition-transform" />
            <span className="text-xs font-bold text-gray-900 dark:text-white">SmartXM Insights</span>
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
            Your monthly spending is 8.2% lower than last month. Great job!
          </p>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              navigate('/analytics');
              if (setIsMobileOpen) setIsMobileOpen(false);
            }}
            className="w-full py-2 px-3 rounded-xl bg-[#5B5CEB] hover:bg-indigo-600 text-white text-xs font-semibold shadow-md shadow-indigo-500/20 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-1.5"
          >
            <span>View Analytics</span>
          </button>
        </div>
      )}

      {/* User Profile Card */}
      <div className="pt-3 border-t border-gray-200/80 dark:border-slate-800">
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} p-1.5`}>
          <div className="flex items-center gap-3">
            <div 
              className="relative cursor-pointer group/avatar flex-shrink-0"
              onClick={() => fileInputRef.current?.click()}
              title="Click to change profile picture"
            >
              <input 
                type="file" 
                className="hidden" 
                accept="image/*" 
                ref={fileInputRef} 
                onChange={onImageUpload}
              />
              {isUploading ? (
                <div className="w-10 h-10 rounded-xl bg-gray-200 dark:bg-slate-800 flex items-center justify-center">
                  <div className="w-4 h-4 border-2 border-[#5B5CEB] border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : user?.profileImage ? (
                <img 
                  src={user.profileImage} 
                  alt={user?.name || "User"} 
                  className="w-10 h-10 rounded-xl object-cover ring-2 ring-indigo-500/20 group-hover/avatar:ring-indigo-500 transition-all"
                />
              ) : (
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-slate-800 dark:to-indigo-950 flex items-center justify-center text-[#5B5CEB] font-bold text-base ring-2 ring-indigo-500/20">
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'G'}
                </div>
              )}
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900" />
            </div>

            {!isCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                  {user?.name || "Guddu"}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400 truncate capitalize">
                  {user?.role || "Personal Plan"}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Floating Sidebar */}
      <aside 
        className={`hidden md:block fixed left-4 top-4 bottom-4 z-40 transition-all duration-300 ease-in-out glass-sidebar rounded-3xl shadow-xl ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="md:hidden fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-50"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="md:hidden fixed left-0 top-0 bottom-0 w-72 bg-white dark:bg-slate-900 z-50 shadow-2xl"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
