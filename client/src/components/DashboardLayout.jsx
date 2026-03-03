import React, { useContext, useState, useRef } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { HomeIcon, CurrencyDollarIcon, DocumentTextIcon, ArrowLeftOnRectangleIcon, CameraIcon } from '@heroicons/react/24/outline';
import { toast } from 'react-toastify';

const DashboardLayout = () => {
  const { user, logout, updateProfileImage } = useContext(AuthContext);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
    { name: 'Expenses', href: '/expenses', icon: CurrencyDollarIcon },
    { name: 'Invoices', href: '/invoices', icon: DocumentTextIcon },
  ];

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) { // 5MB limit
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
      // Reset input so they can upload the exact same file again if they want
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <div className="fixed inset-y-0 flex w-64 flex-col">
        <div className="flex flex-grow flex-col overflow-y-auto bg-gray-800 pt-5 pb-4">
          <div className="flex flex-shrink-0 items-center px-4">
            <span className="text-2xl font-bold text-white tracking-wider">SmartXM</span>
          </div>
          <div className="mt-8 flex flex-1 flex-col">
            <nav className="flex-1 space-y-2 px-2 pb-4">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) => 
                    `group flex items-center rounded-md px-2 py-2 text-sm font-medium transition-all duration-200 border-l-4 ${
                      isActive 
                        ? 'bg-gray-900 text-white border-blue-500 shadow-md'
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white border-transparent'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <item.icon 
                        className={`mr-3 h-6 w-6 flex-shrink-0 transition-colors ${
                          isActive ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-300'
                        }`} 
                        aria-hidden="true" 
                      />
                      {item.name}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
          <div className="flex flex-shrink-0 bg-gray-700 p-4">
            <div className="group block w-full flex-shrink-0">
              <div className="flex items-center">
                <div className="relative group/avatar cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                  {isUploading && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center rounded-full bg-black bg-opacity-50">
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                    </div>
                  )}
                  
                  <input 
                    type="file" 
                    className="hidden" 
                    accept="image/*" 
                    ref={fileInputRef} 
                    onChange={handleImageChange}
                  />

                  {user?.profileImage ? (
                    <>
                      <img
                        className="inline-block h-10 w-10 rounded-full object-cover transition-all group-hover/avatar:opacity-50"
                        src={user.profileImage}
                        alt="User avatar"
                      />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 transition-opacity">
                        <CameraIcon className="h-5 w-5 text-white" />
                      </div>
                    </>
                  ) : (
                    <span className="relative inline-block h-10 w-10 rounded-full overflow-hidden bg-gray-100 flex-shrink-0 group-hover/avatar:bg-gray-200 transition-colors">
                      <svg className="h-full w-full text-gray-300" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 transition-opacity">
                        <CameraIcon className="h-5 w-5 text-gray-600" />
                      </div>
                    </span>
                  )}
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-white">{user?.name}</p>
                  <p className="text-xs font-medium text-gray-300 group-hover:text-gray-200">{user?.role}</p>
                </div>
                <button onClick={logout} className="ml-auto text-gray-400 hover:text-white">
                   <ArrowLeftOnRectangleIcon className="h-6 w-6" title="Logout" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-1 flex-col md:pl-64">
        <main className="flex-1">
          <div className="py-6 sm:px-6 lg:px-8">
            {/* Replace with your content */}
            <Outlet />
            {/* /End replace */}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
