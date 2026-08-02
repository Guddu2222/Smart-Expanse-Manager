import React, { useContext, useState } from 'react';
import { Outlet } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { ThemeProvider } from '../context/ThemeContext';
import Sidebar from './dashboard/Sidebar';
import Navbar from './dashboard/Navbar';
import AddExpenseModal from './dashboard/AddExpenseModal';
import { toast } from 'react-toastify';

const DashboardLayoutContent = () => {
  const { user, logout, updateProfileImage } = useContext(AuthContext);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      return toast.error("Image size should be less than 5MB");
    }

    try {
      setIsUploading(true);
      const formData = new FormData();
      formData.append('profileImage', file);
      await updateProfileImage(formData);
      toast.success("Profile image updated successfully!");
    } catch (error) {
      console.error("Upload error:", error);
      toast.error(error.message || "Failed to update profile image");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F8FA] dark:bg-[#0B0F17] text-gray-900 dark:text-white transition-colors antialiased">
      {/* Floating Glass Sidebar */}
      <Sidebar
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        user={user}
        onImageUpload={handleImageChange}
        isUploading={isUploading}
      />

      {/* Main Fluid Container */}
      <div className={`flex flex-col flex-1 transition-all duration-300 ${
        isCollapsed ? 'md:pl-24' : 'md:pl-72'
      }`}>
        
        {/* Top Sticky Navbar */}
        <Navbar
          user={user}
          logout={logout}
          setIsMobileOpen={setIsMobileOpen}
          onOpenAddExpense={() => setIsAddExpenseOpen(true)}
        />

        {/* Content View */}
        <main className="flex-1 px-4 sm:px-8 py-6 max-w-[1600px] w-full mx-auto">
          <Outlet context={{ onOpenAddExpense: () => setIsAddExpenseOpen(true) }} />
        </main>
      </div>

      {/* Add Expense Modal */}
      <AddExpenseModal
        isOpen={isAddExpenseOpen}
        onClose={() => setIsAddExpenseOpen(false)}
        onExpenseAdded={() => {
          window.dispatchEvent(new Event('expenseUpdated'));
        }}
      />
    </div>
  );
};

const DashboardLayout = () => {
  return (
    <ThemeProvider>
      <DashboardLayoutContent />
    </ThemeProvider>
  );
};

export default DashboardLayout;
