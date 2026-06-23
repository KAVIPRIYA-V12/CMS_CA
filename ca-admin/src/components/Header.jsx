import React from 'react';
import { FiBell, FiSearch, FiUser, FiChevronDown } from 'react-icons/fi';
import { useLocation } from 'react-router-dom';

const Header = () => {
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
    <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">{getPageTitle()}</h2>
      </div>
      
      <div className="flex items-center space-x-6">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent w-64 transition-all"
          />
        </div>
        
        <button className="relative p-2 text-gray-400 hover:text-primary-600 transition-colors">
          <FiBell className="w-6 h-6" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center space-x-3 border-l border-gray-200 pl-6 cursor-pointer group">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 group-hover:bg-primary-200 transition-colors">
            <FiUser className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-700">Admin User</p>
            <p className="text-xs text-gray-500">Super Admin</p>
          </div>
          <FiChevronDown className="text-gray-400" />
        </div>
      </div>
    </header>
  );
};

export default Header;
