import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiHome, FiUsers, FiBook, FiShield, FiFolder, 
  FiCheckSquare, FiFileText, FiDollarSign, FiBriefcase, 
  FiPieChart, FiBell, FiList, FiSettings, FiCalendar, FiUserCheck,
  FiSmartphone, FiX
} from 'react-icons/fi';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: FiHome },
  { name: 'Client Management', path: '/clients', icon: FiUsers },
  { name: 'Client Portal Simulator', path: '/client-portal', icon: FiSmartphone },
  { name: 'Accounting & Bookkeeping', path: '/accounts', icon: FiBook },
  { name: 'Compliance', path: '/compliance', icon: FiShield },
  { name: 'Compliance Calendar', path: '/compliance-calendar', icon: FiCalendar },
  { name: 'Documents', path: '/documents', icon: FiFolder },
  { name: 'Invoices', path: '/invoices', icon: FiFileText },
  { name: 'Payments', path: '/payments', icon: FiDollarSign },
  { name: 'Staff Management', path: '/staff', icon: FiBriefcase },
  { name: 'Reports', path: '/reports', icon: FiPieChart },
  { name: 'User Management', path: '/user-management', icon: FiUserCheck },
  { name: 'Audit Logs', path: '/audit-logs', icon: FiList },
  { name: 'Settings', path: '/settings', icon: FiSettings },
];

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <>
      {/* Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-gray-900 bg-opacity-50 z-20"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      <aside className={`w-64 bg-[#1e1e2d] text-white flex flex-col h-screen fixed left-0 top-0 shadow-[4px_0_24px_rgba(0,0,0,0.1)] z-30 border-r border-[#2b2b40] transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {/* Subtle Pattern Overlay */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        <div className="p-6 border-b border-[#2b2b40] relative z-10 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-wider">CA ADMIN</h1>
            <p className="text-slate-400 text-sm mt-1">Workspace Portal</p>
          </div>
          <button 
            className="text-gray-400 hover:text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <FiX className="w-6 h-6" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.name}>
                  <NavLink
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                        isActive
                          ? 'bg-primary-600 text-white shadow-md'
                          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                      }`
                    }
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.name}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800 p-4 rounded-lg">
            <p className="text-sm font-semibold">Admin Access</p>
            <p className="text-xs text-slate-400 mt-1">Role-Based Access Control Active</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
