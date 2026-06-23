import React, { useState } from 'react';
import { FiSettings, FiSave, FiLock, FiBell, FiShield, FiBriefcase, FiMail, FiGlobe } from 'react-icons/fi';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('Firm Profile');
  const tabs = ['Firm Profile', 'Tax Settings', 'Notifications', 'Security', 'Integrations'];

  return (
    <div className="space-y-6 w-full pb-10">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center"><FiSettings className="mr-3 text-primary-600"/> Settings</h2>
          <p className="text-sm text-gray-500 mt-1">Manage your CA firm profile, tax preferences, and system settings.</p>
        </div>
        <button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium flex items-center transition-colors shadow-sm">
          <FiSave className="mr-2" /> Save Changes
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Settings Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {tabs.map((tab, index) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`w-full text-left px-5 py-4 font-medium transition-colors border-b last:border-b-0 ${
                  activeTab === tab 
                    ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-600' 
                    : 'text-gray-600 hover:bg-gray-50 border-l-4 border-transparent'
                }`}
              >
                <div className="flex items-center">
                  {index === 0 && <FiBriefcase className="mr-3" />}
                  {index === 1 && <FiFileText className="mr-3" />}
                  {index === 2 && <FiBell className="mr-3" />}
                  {index === 3 && <FiShield className="mr-3" />}
                  {index === 4 && <FiGlobe className="mr-3" />}
                  {tab}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          {activeTab === 'Firm Profile' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-5 border-b border-gray-100 bg-gray-50/50">
                <h3 className="font-bold text-gray-800">Firm Profile Details</h3>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Firm Name</label>
                    <input type="text" defaultValue="Ravi Kumar & Associates" className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Firm Registration Number (FRN)</label>
                    <input type="text" defaultValue="123456W" className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">GSTIN</label>
                    <input type="text" defaultValue="27AADCR1234E1Z5" className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500 font-mono" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">PAN</label>
                    <input type="text" defaultValue="AADCR1234E" className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500 font-mono" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <textarea rows="3" defaultValue="101, Business Park, MG Road, Mumbai - 400001" className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500"></textarea>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Tax Settings' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-5 border-b border-gray-100 bg-gray-50/50">
                <h3 className="font-bold text-gray-800">Default Tax Rates & Invoicing</h3>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Default GST Rate (%)</label>
                    <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500">
                      <option>18% (CGST 9% + SGST 9%)</option>
                      <option>18% (IGST)</option>
                      <option>0% (Exempt)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Financial Year</label>
                    <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500">
                      <option>FY 2024-2025</option>
                      <option>FY 2023-2024</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Invoice Prefix</label>
                    <input type="text" defaultValue="INV/24-25/" className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Receipt Prefix</label>
                    <input type="text" defaultValue="REC/24-25/" className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {(activeTab !== 'Firm Profile' && activeTab !== 'Tax Settings') && (
            <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
              <FiSettings className="w-16 h-16 text-gray-300 mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">{activeTab}</h3>
              <p className="text-gray-500 max-w-md">Configuration options for {activeTab.toLowerCase()} will be added here in the upcoming update.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Simple icon replacement since we didn't import FiFileText here to avoid dupes
import { FiFileText } from 'react-icons/fi';

export default Settings;
