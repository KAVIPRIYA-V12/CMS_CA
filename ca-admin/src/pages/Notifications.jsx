import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { notificationsData } from '../data/mockData';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { FiBell, FiCheckCircle } from 'react-icons/fi';

const Notifications = () => {
  const [activeTab, setActiveTab] = useState('All');

  const columns = [
    { header: 'Type', render: (row) => <span className="font-semibold text-primary-600">{row.type}</span> },
    { header: 'Client', accessor: 'clientName' },
    { header: 'Message', accessor: 'message' },
    { header: 'Priority', render: (row) => <StatusBadge status={row.priority} /> },
    { header: 'Date', accessor: 'date' },
    { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
    { header: 'Action', render: (row) => (
      row.status === 'Unread' ? (
        <button onClick={() => toast.success("Marked as read")} className="text-green-600 hover:text-green-700 flex items-center text-sm font-medium">
          <FiCheckCircle className="mr-1" /> Mark Read
        </button>
      ) : <span className="text-gray-400 text-sm">Read</span>
    )}
  ];

  return (
    <div className="space-y-6 w-full pb-10">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center"><FiBell className="mr-3 text-primary-600"/> Notifications & Reminders</h2>
          <p className="text-sm text-gray-500 mt-1">Stay updated with approaching deadlines and important alerts.</p>
        </div>
        <button onClick={() => toast.success("All notifications marked as read")} className="bg-gray-100 text-gray-600 hover:bg-gray-200 px-4 py-2 rounded-lg font-medium flex items-center transition-colors">
          <FiCheckCircle className="mr-2" /> Mark All as Read
        </button>
      </div>

      <div className="flex space-x-2 border-b border-gray-200 pb-2">
        {['All', 'Unread', 'Read'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 font-medium rounded-lg ${activeTab === tab ? 'bg-primary-50 text-primary-700' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <DataTable 
          columns={columns} 
          data={activeTab === 'All' ? notificationsData : notificationsData.filter(n => n.status === activeTab)} 
        />
      </div>
    </div>
  );
};

export default Notifications;
