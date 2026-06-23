import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { 
  calendarDeadlinesData, staffComplianceLoadData, complianceCategoryBreakdownData, calendarNotificationsData 
} from '../data/mockData';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import { 
  FiCalendar, FiFilter, FiDownload, FiSearch, FiClock, FiAlertCircle, FiAlertTriangle,
  FiCheckCircle, FiFileText, FiPlus, FiEye, FiEdit2, FiUpload, FiTrash2,
  FiMessageCircle, FiMail, FiSend, FiBell, FiChevronLeft, FiChevronRight
} from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ComplianceCalendar = () => {
  const [viewMode, setViewMode] = useState('list');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Constants
  const currentDate = new Date('2026-06-16');
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  // Handlers
  const handleViewEvent = (event) => {
    setSelectedEvent(event);
    setIsViewModalOpen(true);
  };

  // KPI Cards
  const kpiCards = [
    { title: 'Total Compliance Events', value: '245', colorClass: 'border-l-blue-500' },
    { title: 'Due This Week', value: '18', colorClass: 'border-l-yellow-500' },
    { title: 'Due This Month', value: '42', colorClass: 'border-l-indigo-500' },
    { title: 'Overdue Filings', value: '7', colorClass: 'border-l-red-500' },
    { title: 'Completed Filings', value: '198', colorClass: 'border-l-green-500' },
    { title: 'High Priority Tasks', value: '12', colorClass: 'border-l-orange-500' },
    { title: 'GST Due', value: '25', colorClass: 'border-l-purple-500' },
    { title: 'ITR Due', value: '64', colorClass: 'border-l-pink-500' }
  ];

  // List View Columns
  const listColumns = [
    { header: 'Due Date', render: (row) => <span className="font-medium">{row.dueDate}</span> },
    { header: 'Client Name', accessor: 'clientName' },
    { header: 'Client Type', render: (row) => <span className="text-xs text-gray-500">{row.clientType}</span> },
    { header: 'Compliance Type', render: (row) => <span className="font-semibold text-gray-700">{row.complianceType}</span> },
    { header: 'Filing Type', accessor: 'filingType' },
    { header: 'Financial Year', accessor: 'financialYear' },
    { header: 'Assigned Staff', accessor: 'assignedStaff' },
    { header: 'Days Left', render: (row) => {
        if (row.daysLeft < 0) return <span className="font-bold text-red-600">OVERDUE ({row.daysLeft} Days)</span>;
        if (row.daysLeft <= 3) return <span className="font-bold text-red-500">{row.daysLeft} days</span>;
        if (row.daysLeft <= 7) return <span className="font-bold text-orange-500">{row.daysLeft} days</span>;
        return <span className="font-bold text-green-600">{row.daysLeft} days</span>;
    }},
    { header: 'Priority', render: (row) => <StatusBadge status={row.priority} /> },
    { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
    { header: 'Reminder Status', render: (row) => (
        <span className={`text-xs px-2 py-1 rounded-full border 
          ${row.reminderStatus === 'Reminder Sent' ? 'bg-blue-50 text-blue-700 border-blue-200' :
            row.reminderStatus === 'Client Not Responded' ? 'bg-red-50 text-red-700 border-red-200' :
            row.reminderStatus === 'Documents Received' ? 'bg-green-50 text-green-700 border-green-200' :
            'bg-gray-50 text-gray-700 border-gray-200'}`}>
          {row.reminderStatus}
        </span>
    )},
    { header: 'Action', render: (row) => (
      <div className="flex space-x-2 text-gray-400">
        <button onClick={() => handleViewEvent(row)} className="hover:text-primary-600 transition-colors" title="View"><FiEye className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Edit event")} className="hover:text-primary-600 transition-colors" title="Edit"><FiEdit2 className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Marked as complete")} className="hover:text-green-600 transition-colors" title="Mark Complete"><FiCheckCircle className="w-4 h-4" /></button>
        <button onClick={() => toast.success("WhatsApp reminder sent")} className="hover:text-blue-500 transition-colors" title="WhatsApp Reminder"><FiMessageCircle className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Email reminder sent")} className="hover:text-primary-600 transition-colors" title="Email Reminder"><FiMail className="w-4 h-4" /></button>
      </div>
    )}
  ];

  // Calendar Logic (Static representation for June 2026)
  const renderCalendarGrid = () => {
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    // Generate 30 days for June
    const days = Array.from({length: 30}, (_, i) => i + 1);
    
    // Simple mapping of events to dates
    const getEventsForDate = (day) => {
      const dateStr = `2026-06-${day.toString().padStart(2, '0')}`;
      return calendarDeadlinesData.filter(e => e.date === dateStr);
    };

    const getColorClass = (complianceType, status) => {
      if (status === 'Completed') return 'bg-green-100 text-green-800 border-green-200';
      if (status === 'Overdue') return 'bg-red-100 text-red-800 border-red-200';
      
      switch(complianceType) {
        case 'GST': return 'bg-orange-100 text-orange-800 border-orange-200';
        case 'Audit': return 'bg-blue-100 text-blue-800 border-blue-200';
        case 'ROC': return 'bg-purple-100 text-purple-800 border-purple-200';
        case 'ITR': return 'bg-pink-100 text-pink-800 border-pink-200';
        default: return 'bg-yellow-100 text-yellow-800 border-yellow-200'; // Upcoming default
      }
    };

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <h3 className="font-bold text-gray-800 text-lg">June 2026</h3>
          <div className="flex space-x-2">
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-white bg-gray-50"><FiChevronLeft /></button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm font-medium hover:bg-white bg-gray-50">Today</button>
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-white bg-gray-50"><FiChevronRight /></button>
          </div>
        </div>
        <div className="grid grid-cols-7 border-b">
          {daysOfWeek.map(day => (
            <div key={day} className="p-3 text-center text-sm font-semibold text-gray-600 border-r last:border-r-0">{day}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 grid-rows-5 bg-gray-50 gap-px border-b">
          {/* Pad the first day (June 1 2026 is a Monday) */}
          <div className="bg-white min-h-[120px] p-2 text-gray-300 text-sm border-r border-b">31</div>
          
          {days.map(day => {
            const events = getEventsForDate(day);
            const isToday = day === 16; // mock today
            return (
              <div key={day} className={`bg-white min-h-[120px] p-2 border-r border-b relative hover:bg-gray-50 transition-colors`}>
                <span className={`text-sm font-medium ${isToday ? 'bg-primary-600 text-white w-6 h-6 rounded-full flex items-center justify-center' : 'text-gray-700'}`}>{day}</span>
                <div className="mt-2 space-y-1">
                  {events.map(ev => (
                    <div 
                      key={ev.id} 
                      onClick={() => handleViewEvent(ev)}
                      className={`text-xs p-1 px-2 rounded border truncate cursor-pointer hover:shadow-sm ${getColorClass(ev.complianceType, ev.status)}`}
                      title={`${ev.clientName} - ${ev.filingType}`}
                    >
                      {ev.filingType} - {ev.clientName}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          
          {/* Pad the rest */}
          <div className="bg-white min-h-[120px] p-2 text-gray-300 text-sm border-r border-b">1</div>
          <div className="bg-white min-h-[120px] p-2 text-gray-300 text-sm border-r border-b">2</div>
          <div className="bg-white min-h-[120px] p-2 text-gray-300 text-sm border-r border-b">3</div>
          <div className="bg-white min-h-[120px] p-2 text-gray-300 text-sm border-b">4</div>
        </div>
      </div>
    );
  };

  const renderFilterPanel = () => {
    if (!isFilterOpen) return null;
    return (
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 mb-6">
        <h3 className="text-sm font-semibold text-gray-800 mb-4 flex items-center">
          <FiFilter className="mr-2" /> Advanced Filters
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Client Name</label><input type="text" className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-primary-500 outline-none" /></div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Compliance Type</label>
            <select className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-primary-500 outline-none bg-white">
              <option>All</option><option>GST</option><option>ITR</option><option>TDS</option><option>Audit</option><option>ROC</option><option>PF</option><option>ESI</option><option>Professional Tax</option>
            </select>
          </div>
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Return Type</label><input type="text" className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-primary-500 outline-none" /></div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Financial Year</label>
            <select className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-primary-500 outline-none bg-white"><option>2025-26</option><option>2024-25</option></select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Assigned Staff</label>
            <select className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-primary-500 outline-none bg-white"><option>All</option><option>Priya Sharma</option><option>Arun Kumar</option></select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Priority</label>
            <select className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-primary-500 outline-none bg-white"><option>All</option><option>High</option><option>Medium</option><option>Low</option></select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Status</label>
            <select className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-primary-500 outline-none bg-white"><option>All</option><option>Pending</option><option>Completed</option><option>Overdue</option><option>In Progress</option></select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Due Date Range</label>
            <div className="flex space-x-2"><input type="date" className="w-1/2 border border-gray-300 rounded-lg p-2 text-sm outline-none" /><input type="date" className="w-1/2 border border-gray-300 rounded-lg p-2 text-sm outline-none" /></div>
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-gray-100">
          <button onClick={() => toast.success("Filters reset")} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">Reset Filters</button>
          <button onClick={() => toast.success("Filters applied")} className="px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-lg shadow-sm transition-colors">Apply Filters</button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 w-full pb-10">
      
      {/* HEADER */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center"><FiCalendar className="mr-3 text-primary-600"/> Compliance Calendar</h2>
          <p className="text-sm text-gray-500 mt-1">Track and manage all statutory due dates, filings, audits, notices, and compliance activities for clients.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={() => setIsAddModalOpen(true)} className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <FiPlus className="mr-2" /> Add Compliance Event
          </button>
          <div className="bg-gray-100 p-1 rounded-lg flex space-x-1 border border-gray-200 ml-2">
            <button onClick={() => setViewMode('list')} className={`px-3 py-1.5 rounded-md flex items-center text-sm font-medium transition-colors ${viewMode === 'list' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>List</button>
            <button onClick={() => setViewMode('calendar')} className={`px-3 py-1.5 rounded-md flex items-center text-sm font-medium transition-colors ${viewMode === 'calendar' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>Calendar</button>
          </div>
        </div>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {kpiCards.map((card, idx) => (
          <div key={idx} className={`bg-white p-4 rounded-xl shadow-sm border border-gray-100 border-l-4 ${card.colorClass}`}>
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-1 line-clamp-1" title={card.title}>{card.title}</p>
            <p className="text-xl font-bold text-gray-800">{card.value}</p>
          </div>
        ))}
      </div>

      {/* UPCOMING, OVERDUE & NOTIFICATIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 flex items-center mb-4"><FiClock className="mr-2 text-primary-500" /> Upcoming Compliance Timeline</h3>
          <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-5 h-5 rounded-full border border-white bg-primary-500 text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow"></div>
              <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.25rem)] p-3 rounded border border-gray-100 bg-gray-50 shadow-sm">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-primary-600">18 Jun 2026 (Today)</span>
                </div>
                <p className="text-sm font-semibold text-gray-800">GSTR-3B Filing</p>
                <p className="text-xs text-gray-500">ABC Textiles Pvt Ltd</p>
              </div>
            </div>
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-5 h-5 rounded-full border border-white bg-gray-300 text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow"></div>
              <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.25rem)] p-3 rounded border border-gray-100 bg-gray-50 shadow-sm">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-gray-500">20 Jun 2026 (This Week)</span>
                </div>
                <p className="text-sm font-semibold text-gray-800">TDS Return</p>
                <p className="text-xs text-gray-500">Green Traders</p>
              </div>
            </div>
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-5 h-5 rounded-full border border-white bg-gray-300 text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow"></div>
              <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.25rem)] p-3 rounded border border-gray-100 bg-gray-50 shadow-sm">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-gray-500">31 Jul 2026 (Next Month)</span>
                </div>
                <p className="text-sm font-semibold text-gray-800">ITR Filing</p>
                <p className="text-xs text-gray-500">Sri Murugan Stores</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-red-50 p-5 rounded-xl shadow-sm border border-red-100">
          <h3 className="font-semibold text-red-800 flex items-center mb-4"><FiAlertTriangle className="mr-2" /> Overdue Compliance</h3>
          <div className="space-y-3">
            <div className="bg-white p-3 rounded-lg border border-red-200 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-gray-800 text-sm">GSTR-1 Filing</p>
                  <p className="text-xs text-gray-500">RK Constructions</p>
                </div>
                <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded">5 Days Overdue</span>
              </div>
              <div className="mt-2 text-xs text-gray-500 flex justify-between">
                <span>Due: 11 Jun 2026</span>
                <span>Staff: Priya Sharma</span>
              </div>
            </div>
            <div className="bg-white p-3 rounded-lg border border-red-200 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-gray-800 text-sm">PF Return</p>
                  <p className="text-xs text-gray-500">ABC Textiles Pvt Ltd</p>
                </div>
                <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded">1 Day Overdue</span>
              </div>
              <div className="mt-2 text-xs text-gray-500 flex justify-between">
                <span>Due: 15 Jun 2026</span>
                <span>Staff: Arun Kumar</span>
              </div>
            </div>
          </div>
        </div>

        {/* NOTIFICATION WIDGET MOVED HERE */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 h-full">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center pb-2 border-b"><FiBell className="mr-2 text-primary-500" /> Notification Center</h3>
          <div className="space-y-4">
            {calendarNotificationsData.map(note => (
              <div key={note.id} className={`p-3 rounded-lg border ${note.status === 'unread' ? 'bg-primary-50 border-primary-100' : 'bg-white border-gray-100'}`}>
                <div className="flex justify-between items-start mb-1">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${note.type === 'Overdue' ? 'bg-red-100 text-red-700' : note.type === 'Missing Document' ? 'bg-orange-100 text-orange-700' : note.type === 'Due Tomorrow' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'}`}>{note.type}</span>
                  <span className="text-[10px] text-gray-400">{note.time}</span>
                </div>
                <p className="text-sm text-gray-700 leading-snug">{note.message}</p>
              </div>
            ))}
          </div>
          <button onClick={() => toast.success("Viewing all notifications")} className="w-full mt-4 text-sm font-medium text-primary-600 hover:text-primary-700 text-center">View All Notifications</button>
        </div>
      </div>

      {/* MAIN VIEW */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
        <div className="relative w-72">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search client or compliance..." className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
        </div>
        <div className="flex space-x-2">
          <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="flex items-center text-sm font-medium px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
            <FiFilter className="mr-2" /> Filters
          </button>
          <div className="hidden md:flex space-x-2">
            <button onClick={() => toast.success("PDF Exported")} className="flex items-center text-sm font-medium px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
              <FiDownload className="mr-2" /> PDF
            </button>
            <button onClick={() => toast.success("Excel Exported")} className="flex items-center text-sm font-medium px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
              <FiDownload className="mr-2" /> Excel
            </button>
            <button onClick={() => toast.success("Monthly Calendar PDF Exported")} className="flex items-center text-sm font-medium px-4 py-2 border border-primary-200 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100">
              <FiCalendar className="mr-2" /> Monthly Calendar
            </button>
          </div>
        </div>
      </div>

      {renderFilterPanel()}

      {viewMode === 'list' ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden w-full">
          <DataTable columns={listColumns} data={calendarDeadlinesData} />
        </div>
      ) : (
        renderCalendarGrid()
      )}
      
      {/* CHARTS & WORKLOAD */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4">Compliance Category Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'GST', Pending: 45, Completed: 128 },
                { name: 'ITR', Pending: 142, Completed: 85 },
                { name: 'TDS', Pending: 28, Completed: 45 },
                { name: 'Audit', Pending: 35, Completed: 42 },
                { name: 'ROC', Pending: 15, Completed: 30 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#f3f4f6'}} />
                <Legend />
                <Bar dataKey="Pending" fill="#eab308" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Completed" fill="#22c55e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 overflow-x-auto custom-scrollbar">
          <h3 className="font-semibold text-gray-800 mb-4">Assigned Staff Compliance Load</h3>
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead>
              <tr className="bg-gray-50 text-gray-600 border-y border-gray-100">
                <th className="p-3 font-medium">Staff Name</th>
                <th className="p-3 font-medium">Total Assigned</th>
                <th className="p-3 font-medium">Pending</th>
                <th className="p-3 font-medium">Completed</th>
                <th className="p-3 font-medium">Overdue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {staffComplianceLoadData.map((staff) => (
                <tr key={staff.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-3 font-medium text-gray-800">{staff.staffName}</td>
                  <td className="p-3">{staff.totalAssigned}</td>
                  <td className="p-3"><span className="bg-yellow-100 text-yellow-800 py-0.5 px-2 rounded-full text-xs font-bold">{staff.pending}</span></td>
                  <td className="p-3"><span className="bg-green-100 text-green-800 py-0.5 px-2 rounded-full text-xs font-bold">{staff.completed}</span></td>
                  <td className="p-3">{staff.overdue > 0 ? <span className="bg-red-100 text-red-800 py-0.5 px-2 rounded-full text-xs font-bold">{staff.overdue}</span> : staff.overdue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* EVENT DETAILS MODAL */}
      <Modal isOpen={isViewModalOpen} onClose={() => setIsViewModalOpen(false)} title="Compliance Event Details">
        {selectedEvent && (
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-gray-800 border-b pb-2 mb-3">Basic Information</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-gray-500 text-xs">Client Name</p><p className="font-medium text-gray-800">{selectedEvent.clientName}</p></div>
                <div><p className="text-gray-500 text-xs">Compliance Type</p><p className="font-medium text-gray-800">{selectedEvent.complianceType}</p></div>
                <div><p className="text-gray-500 text-xs">Filing Type</p><p className="font-medium text-gray-800">{selectedEvent.filingType}</p></div>
                <div><p className="text-gray-500 text-xs">Financial Year</p><p className="font-medium text-gray-800">{selectedEvent.financialYear}</p></div>
                <div><p className="text-gray-500 text-xs">Due Date</p><p className="font-medium text-gray-800">{selectedEvent.dueDate}</p></div>
                <div><p className="text-gray-500 text-xs">Assigned Staff</p><p className="font-medium text-gray-800">{selectedEvent.assignedStaff}</p></div>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-800 border-b pb-2 mb-3">Document Status</h4>
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${selectedEvent.documentStatus === 'Received' ? 'bg-green-50 border-green-200 text-green-700' : selectedEvent.documentStatus === 'Missing' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-yellow-50 border-yellow-200 text-yellow-700'}`}>
                  {selectedEvent.documentStatus}
                </span>
                <button onClick={() => toast.success("Document request sent")} className="text-xs text-primary-600 font-medium hover:underline flex items-center"><FiUpload className="mr-1"/> Request Documents</button>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-800 border-b pb-2 mb-3">Compliance Details</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-gray-500 text-xs">GSTIN / PAN / TAN</p><p className="font-medium text-gray-800">22AAAAA0000A1Z5</p></div>
                <div><p className="text-gray-500 text-xs">Filing Reference Number</p><p className="font-medium text-gray-800">-</p></div>
                <div><p className="text-gray-500 text-xs">Filing Status</p><StatusBadge status={selectedEvent.status} /></div>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-800 border-b pb-2 mb-3">Reminder History</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-gray-500 text-xs">Last Reminder Date</p><p className="font-medium text-gray-800">14 Jun 2026</p></div>
                <div><p className="text-gray-500 text-xs">Total Reminders Sent</p><p className="font-medium text-gray-800">2</p></div>
              </div>
              <div className="mt-3 flex space-x-2">
                <button onClick={() => toast.success("WhatsApp reminder sent")} className="px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 rounded text-xs font-medium hover:bg-blue-100 flex items-center"><FiMessageCircle className="mr-1"/> WhatsApp Reminder</button>
                <button onClick={() => toast.success("Email reminder sent")} className="px-3 py-1.5 bg-gray-50 text-gray-700 border border-gray-200 rounded text-xs font-medium hover:bg-gray-100 flex items-center"><FiMail className="mr-1"/> Email Reminder</button>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-800 border-b pb-2 mb-3">Notes</h4>
              <div className="bg-gray-50 p-3 rounded text-sm text-gray-700 italic border border-gray-100">
                "{selectedEvent.notes}"
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* ADD COMPLIANCE EVENT MODAL */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add Compliance Event">
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Client Name <span className="text-red-500">*</span></label>
              <select className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500 outline-none bg-white"><option>Select Client</option><option>ABC Textiles</option></select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Compliance Type <span className="text-red-500">*</span></label>
              <select className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500 outline-none bg-white"><option>GST</option><option>ITR</option></select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Filing Type <span className="text-red-500">*</span></label>
              <input type="text" className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500 outline-none" placeholder="e.g. GSTR-1" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Financial Year <span className="text-red-500">*</span></label>
              <select className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500 outline-none bg-white"><option>2025-26</option></select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Due Date <span className="text-red-500">*</span></label>
              <input type="date" className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
              <select className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500 outline-none bg-white"><option>High</option><option>Medium</option><option>Low</option></select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Staff</label>
              <select className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500 outline-none bg-white"><option>Priya Sharma</option></select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500 outline-none bg-white"><option>Pending</option><option>In Progress</option></select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
              <textarea rows="3" className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500 outline-none" placeholder="Add any internal remarks..."></textarea>
            </div>
          </div>
          <div className="flex justify-end pt-4 border-t space-x-2">
            <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50">Cancel</button>
            <button type="button" onClick={() => { setIsAddModalOpen(false); toast.success("Event saved successfully!"); }} className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 shadow-sm">Save Event</button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

export default ComplianceCalendar;
