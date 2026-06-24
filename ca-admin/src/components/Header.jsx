import React from 'react';
import { FiBell, FiSearch, FiUser, FiChevronDown, FiMenu } from 'react-icons/fi';
import { useLocation } from 'react-router-dom';

const Header = ({ setSidebarOpen }) => {
  const location = useLocation();
  const getPageTitle = () => {
    const path = location.pathname.substring(1);
    if (!path) return 'Dashboard';
    return path
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <header className="h-16 sm:h-20 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-10">
      <div className="flex items-center">
        <button 
          onClick={() => setSidebarOpen(true)}
          className="mr-3 p-2 -ml-2 text-gray-500 hover:text-primary-600 focus:outline-none rounded-md"
        >
          <FiMenu className="w-6 h-6" />
        </button>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800">{getPageTitle()}</h2>
      </div>
      
      <div className="flex items-center space-x-3 sm:space-x-6">
        <div className="relative hidden md:block">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent w-64 transition-all"
          />
        </div>
        
        <button className="relative p-2 text-gray-400 hover:text-primary-600 transition-colors">
          <FiBell className="w-5 h-5 sm:w-6 sm:h-6" />
          <span className="absolute top-1 right-1 w-2 h-2 sm:w-2.5 sm:h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center space-x-2 sm:space-x-3 sm:border-l sm:border-gray-200 sm:pl-6 cursor-pointer group">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 group-hover:bg-primary-200 transition-colors">
            <FiUser className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-700">Admin User</p>
            <p className="text-xs text-gray-500">Super Admin</p>
          </div>
          <FiChevronDown className="text-gray-400 hidden sm:block" />
        </div>
      </div>
    </header>
  );
};

export default Header;
