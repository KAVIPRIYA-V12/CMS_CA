import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { 
  staffData, staffKpiData, staffAnalyticsData, staffPerformanceData, staffTaskData, staffLeaveData 
} from '../data/mockData';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import { 
  FiUserPlus, FiBriefcase, FiEdit2, FiEye, FiTrash2, FiSearch, FiFilter, FiDownload, FiCheckCircle, FiBell, FiShield, FiTrendingUp, FiCheckSquare, FiCalendar, FiUserX, FiStar
} from 'react-icons/fi';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const StaffManagement = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [profileTab, setProfileTab] = useState('Overview');

  // KPI Cards
  const kpiCards = [
    { title: 'Total Staff', value: staffKpiData.totalStaff, color: 'border-l-blue-500' },
    { title: 'Active Staff', value: staffKpiData.activeStaff, color: 'border-l-green-500' },
    { title: 'Active Tasks', value: staffKpiData.activeTasks, color: 'border-l-indigo-500' },
    { title: 'Completed Tasks', value: staffKpiData.completedTasks, color: 'border-l-teal-500' },
    { title: 'High Workload', value: staffKpiData.highWorkloadStaff, color: 'border-l-red-500' },
    { title: 'Pending Tasks', value: staffKpiData.pendingTasks, color: 'border-l-orange-500' },
    { title: 'Clients Assigned', value: staffKpiData.clientsAssigned, color: 'border-l-purple-500' },
    { title: 'Staff on Leave', value: staffKpiData.staffOnLeave, color: 'border-l-yellow-500' },
    { title: 'New Staff (Mth)', value: staffKpiData.newStaffThisMonth, color: 'border-l-cyan-500' },
    { title: 'Avg Productivity', value: `${staffKpiData.avgProductivity}%`, color: 'border-l-emerald-500' }
  ];

  const handleViewProfile = (staff) => {
    setSelectedStaff(staff);
    setProfileTab('Overview');
    setIsProfileModalOpen(true);
  };

  const columns = [
    { header: 'Emp Code', render: (row) => <span className="text-xs font-bold text-gray-500">{row.empCode}</span> },
    { header: 'Name', render: (row) => (
      <div>
        <p className="font-medium text-primary-600 hover:underline cursor-pointer" onClick={() => handleViewProfile(row)}>{row.name}</p>
        <p className="text-xs text-gray-500">{row.email}</p>
      </div>
    )},
    { header: 'Role', render: (row) => <span className="text-xs font-semibold bg-gray-100 px-2 py-1 rounded">{row.role}</span> },
    { header: 'Department', accessor: 'department' },
    { header: 'Mobile', render: (row) => <span className="text-xs">{row.mobile}</span> },
    { header: 'Clients', render: (row) => <span className="font-bold text-gray-700">{row.assignedClients}</span> },
    { header: 'Tasks (A/C)', render: (row) => <span className="text-xs">{row.activeTasks} / {row.completedTasks}</span> },
    { header: 'Workload', render: (row) => (
      <div className="w-full max-w-[80px]">
        <div className="flex justify-between text-[10px] mb-1 font-bold">
          <span>{row.workload}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-1.5">
          <div className={`h-1.5 rounded-full ${row.workload > 80 ? 'bg-red-500' : row.workload > 60 ? 'bg-yellow-500' : 'bg-green-500'}`} style={{ width: `${row.workload}%` }}></div>
        </div>
      </div>
    )},
    { header: 'Attendance', render: (row) => <span className={`font-bold ${row.attendance < 90 ? 'text-red-500' : 'text-green-600'}`}>{row.attendance}%</span> },
    { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
    { header: 'Action', render: (row) => (
      <div className="flex space-x-2 text-gray-400">
        <button onClick={() => handleViewProfile(row)} className="hover:text-primary-600 transition-colors" title="View Profile"><FiEye className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Edit staff profile")} className="hover:text-blue-600 transition-colors" title="Edit"><FiEdit2 className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Staff member disabled")} className="hover:text-orange-500 transition-colors" title="Disable"><FiUserX className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Staff member removed")} className="hover:text-red-600 transition-colors" title="Remove"><FiTrash2 className="w-4 h-4" /></button>
      </div>
    )}
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  const renderFilterPanel = () => {
    if (!isFilterOpen) return null;
    return (
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 mb-6">
        <h3 className="text-sm font-semibold text-gray-800 mb-4 flex items-center">
          <FiFilter className="mr-2" /> Advanced Filters
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Role</label>
            <select className="w-full border border-gray-300 rounded-lg p-2 text-sm outline-none bg-white">
              <option>All Roles</option><option>Manager</option><option>Accountant</option><option>Auditor</option>
            </select>
          </div>
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Department</label>
            <select className="w-full border border-gray-300 rounded-lg p-2 text-sm outline-none bg-white">
              <option>All Depts</option><option>Tax</option><option>Audit</option><option>Accounting</option>
            </select>
          </div>
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Status</label>
            <select className="w-full border border-gray-300 rounded-lg p-2 text-sm outline-none bg-white">
              <option>All Status</option><option>Active</option><option>Inactive</option><option>On Leave</option>
            </select>
          </div>
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Workload Level</label>
            <select className="w-full border border-gray-300 rounded-lg p-2 text-sm outline-none bg-white">
              <option>All</option><option>High (&gt;80%)</option><option>Medium (61-80%)</option><option>Low (&lt;60%)</option>
            </select>
          </div>
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Date Joined From</label>
            <input type="date" className="w-full border border-gray-300 rounded-lg p-2 text-sm outline-none" />
          </div>
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Date Joined To</label>
            <input type="date" className="w-full border border-gray-300 rounded-lg p-2 text-sm outline-none" />
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-gray-100">
          <button onClick={() => toast.success("Filters reset")} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg">Reset</button>
          <button onClick={() => toast.success("Filters applied")} className="px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-lg shadow-sm">Apply Filters</button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 w-full pb-10">
      
      {/* HEADER */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center"><FiBriefcase className="mr-3 text-primary-600"/> Staff Management</h2>
          <p className="text-sm text-gray-500 mt-1">Manage employees, assign clients, monitor workload, track performance, and control role-based access.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={() => setIsAddModalOpen(true)} className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <FiUserPlus className="mr-2" /> Add Staff Member
          </button>
          <button onClick={() => toast.success("Exported to PDF")} className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-3 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <FiDownload className="mr-2" /> Export PDF
          </button>
          <button onClick={() => toast.success("Exported to Excel")} className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-3 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <FiDownload className="mr-2" /> Export Excel
          </button>
        </div>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {kpiCards.map((card, idx) => (
          <div key={idx} className={`bg-white p-4 rounded-xl shadow-sm border border-gray-100 border-l-4 ${card.color}`}>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1 line-clamp-1">{card.title}</p>
            <p className="text-xl font-bold text-gray-800">{card.value}</p>
          </div>
        ))}
      </div>

      {/* THREE COLUMN WIDGET SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center pb-2 border-b"><FiStar className="mr-2 text-yellow-500" /> Performance Dashboard</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-2 bg-yellow-50 rounded border border-yellow-100">
              <span className="text-xs font-bold text-gray-700">Top Performer</span>
              <span className="text-xs font-bold text-yellow-700">{staffPerformanceData.topPerformer}</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-blue-50 rounded border border-blue-100">
              <span className="text-xs font-bold text-gray-700">Highest Client Count</span>
              <span className="text-xs font-bold text-blue-700">{staffPerformanceData.highestClientCount}</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-green-50 rounded border border-green-100">
              <span className="text-xs font-bold text-gray-700">Highest Task Completion</span>
              <span className="text-xs font-bold text-green-700">{staffPerformanceData.highestTaskCompletion}</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-purple-50 rounded border border-purple-100">
              <span className="text-xs font-bold text-gray-700">Lowest Pending Tasks</span>
              <span className="text-xs font-bold text-purple-700">{staffPerformanceData.lowestPendingTasks}</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center pb-2 border-b"><FiShield className="mr-2 text-indigo-500" /> Role Access Matrix</h3>
          <div className="space-y-2 max-h-40 overflow-y-auto pr-2 text-sm">
            <div className="flex justify-between border-b pb-1"><span className="font-semibold">CA Admin</span><span className="text-xs text-gray-500">Full Access</span></div>
            <div className="flex justify-between border-b pb-1"><span className="font-semibold">Manager</span><span className="text-xs text-gray-500">Clients, Compliance, Reports</span></div>
            <div className="flex justify-between border-b pb-1"><span className="font-semibold">Accountant</span><span className="text-xs text-gray-500">Accounting, Invoices, Payments</span></div>
            <div className="flex justify-between border-b pb-1"><span className="font-semibold">Audit Executive</span><span className="text-xs text-gray-500">Audit Module</span></div>
            <div className="flex justify-between pb-1"><span className="font-semibold">GST Executive</span><span className="text-xs text-gray-500">GST Compliance</span></div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center pb-2 border-b"><FiBell className="mr-2 text-red-500" /> HR Notifications</h3>
          <div className="space-y-3">
            <div className="flex items-start">
              <div className="w-2 h-2 mt-1.5 rounded-full bg-red-500 mr-2 flex-shrink-0"></div>
              <p className="text-xs text-gray-700"><span className="font-bold">Ravi Kumar</span> is overloaded (95% workload). Reassign tasks.</p>
            </div>
            <div className="flex items-start">
              <div className="w-2 h-2 mt-1.5 rounded-full bg-yellow-500 mr-2 flex-shrink-0"></div>
              <p className="text-xs text-gray-700"><span className="font-bold">Meena Devi</span> is on Sick Leave until June 12.</p>
            </div>
            <div className="flex items-start">
              <div className="w-2 h-2 mt-1.5 rounded-full bg-green-500 mr-2 flex-shrink-0"></div>
              <p className="text-xs text-gray-700"><span className="font-bold">Sanjay V</span> has resigned. Handover pending.</p>
            </div>
          </div>
        </div>
      </div>

      {/* TABLE SECTION */}
      <div className="space-y-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full md:w-80">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search by Name, Code, Role..." className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
          </div>
          <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="flex items-center text-sm font-medium px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 w-full md:w-auto justify-center">
            <FiFilter className="mr-2" /> Filters
          </button>
        </div>

        {renderFilterPanel()}

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden w-full">
          <DataTable columns={columns} data={staffData} />
        </div>
      </div>

      {/* ANALYTICS CHARTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 text-sm">Staff Workload Analysis (%)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={staffAnalyticsData.workloadAnalysis}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 11}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 11}} />
                <Tooltip cursor={{fill: '#f3f4f6'}} />
                <Bar dataKey="workload" fill="#ef4444" radius={[4, 4, 0, 0]}>
                  {staffAnalyticsData.workloadAnalysis.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.workload > 80 ? '#ef4444' : entry.workload > 60 ? '#f59e0b' : '#10b981'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 text-sm">Task Completion Performance</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={staffAnalyticsData.taskCompletion}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 11}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 11}} />
                <Tooltip cursor={{fill: '#f3f4f6'}} />
                <Bar dataKey="completed" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 text-sm">Monthly Productivity Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={staffAnalyticsData.monthlyProductivity}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 11}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 11}} domain={[0, 100]} />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#8b5cf6" fill="#ede9fe" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 text-sm">Department Wise Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={staffAnalyticsData.deptDistribution} innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value">
                  {staffAnalyticsData.deptDistribution.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 text-sm">Pending vs Completed Tasks</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={staffAnalyticsData.pendingVsCompleted} innerRadius={0} outerRadius={70} paddingAngle={2} dataKey="value">
                  {staffAnalyticsData.pendingVsCompleted.map((entry, index) => <Cell key={`cell-${index}`} fill={['#10b981', '#ef4444', '#f59e0b'][index % 3]} />)}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 text-sm">Client Allocation by Staff</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={staffAnalyticsData.clientAllocation}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{fontSize: 11}} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fontSize: 11}} width={80} />
                <Tooltip cursor={{fill: '#f3f4f6'}} />
                <Bar dataKey="clients" fill="#14b8a6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* ADD STAFF MODAL */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Staff Member" fullScreen={true}>
        <div className="flex flex-col h-full bg-gray-50 -m-6 p-6">
          <form className="flex-1 overflow-y-auto pr-2 pb-20">
            <div className="max-w-5xl mx-auto space-y-6">
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Basic Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Employee ID</label>
                    <input type="text" disabled value="Auto Generated" className="w-full border border-gray-300 bg-gray-100 rounded-lg p-2.5 text-gray-500" />
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Employee Name <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="Full Name" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                    <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 bg-white">
                      <option>Select</option><option>Male</option><option>Female</option><option>Other</option>
                    </select>
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                    <input type="date" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number <span className="text-red-500">*</span></label>
                    <input type="tel" placeholder="+91" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Email <span className="text-red-500">*</span></label>
                    <input type="email" placeholder="email@firm.com" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Professional Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Role <span className="text-red-500">*</span></label>
                    <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 bg-white">
                      <option>Select Role</option><option>CA Admin</option><option>Senior Manager</option><option>Manager</option><option>Accountant</option><option>Audit Executive</option><option>GST Executive</option><option>Tax Consultant</option>
                    </select>
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                    <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 bg-white">
                      <option>Select</option><option>Audit</option><option>Tax</option><option>Compliance</option><option>Accounting</option>
                    </select>
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Designation</label>
                    <input type="text" placeholder="e.g. Lead Auditor" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Reporting Manager</label>
                    <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 bg-white">
                      <option>None</option><option>Ravi Kumar</option>
                    </select>
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Date Joined <span className="text-red-500">*</span></label>
                    <input type="date" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 bg-white">
                      <option>Active</option><option>Inactive</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Assignment Details</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Assigned Services</label>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <label className="flex items-center"><input type="checkbox" className="mr-2" /> GST Filing</label>
                        <label className="flex items-center"><input type="checkbox" className="mr-2" /> ITR Filing</label>
                        <label className="flex items-center"><input type="checkbox" className="mr-2" /> TDS Returns</label>
                        <label className="flex items-center"><input type="checkbox" className="mr-2" /> Audit</label>
                        <label className="flex items-center"><input type="checkbox" className="mr-2" /> Bookkeeping</label>
                        <label className="flex items-center"><input type="checkbox" className="mr-2" /> ROC Compliance</label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Clients</label>
                      <select multiple className="w-full border border-gray-300 rounded-lg p-2 h-32 outline-none">
                        <option>ABC Textiles Pvt Ltd</option><option>Green Traders</option><option>Murugan Stores</option>
                      </select>
                      <p className="text-xs text-gray-500 mt-1">Hold Ctrl (Windows) or Cmd (Mac) to select multiple.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Access Details</h4>
                  <div className="space-y-4">
                    <div><label className="block text-sm font-medium text-gray-700 mb-1">Username (Login ID) <span className="text-red-500">*</span></label>
                      <input type="text" placeholder="Usually Email ID" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                    </div>
                    <div><label className="block text-sm font-medium text-gray-700 mb-1">Password <span className="text-red-500">*</span></label>
                      <input type="password" placeholder="••••••••" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Role Permissions</label>
                      <div className="p-3 bg-gray-50 border rounded-lg text-sm text-gray-600">
                        Permissions will be automatically granted based on the Role selected in the Professional Details section.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </form>
          <div className="absolute bottom-0 left-0 right-0 bg-white border-t p-4 flex justify-end space-x-3 px-10 shadow-lg">
            <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition-colors">Cancel</button>
            <button type="button" onClick={() => { setIsAddModalOpen(false); toast.success("Staff member added successfully!"); }} className="px-6 py-2.5 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-sm">Add Staff Member</button>
          </div>
        </div>
      </Modal>

      {/* STAFF PROFILE VIEW MODAL */}
      <Modal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} title="Staff Profile View" fullScreen={true}>
        {selectedStaff && (
          <div className="flex flex-col h-full bg-gray-100 -m-6">
            <div className="bg-white border-b border-gray-200 px-8 py-4 flex flex-col md:flex-row md:items-end justify-between">
              <div className="flex items-center space-x-4 mb-4 md:mb-0">
                <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-2xl uppercase shadow-inner">
                  {selectedStaff.name.charAt(0)}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedStaff.name}</h2>
                  <p className="text-sm font-medium text-gray-500">{selectedStaff.role} | {selectedStaff.empCode}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                {['Overview', 'Clients', 'Tasks', 'Attendance & Leaves'].map(tab => (
                  <button key={tab} onClick={() => setProfileTab(tab)} className={`px-4 py-2 text-sm font-bold rounded-t-lg border-b-2 transition-colors ${profileTab === tab ? 'border-primary-600 text-primary-600 bg-primary-50' : 'border-transparent text-gray-500 hover:text-gray-800'}`}>
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 pb-20">
              <div className="max-w-6xl mx-auto space-y-6">
                
                {profileTab === 'Overview' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-1 space-y-6">
                      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                        <h4 className="font-bold text-gray-800 border-b pb-2 mb-3">Basic Details</h4>
                        <div className="space-y-3 text-sm">
                          <div><p className="text-gray-500 text-xs uppercase">Department</p><p className="font-medium text-gray-800">{selectedStaff.department}</p></div>
                          <div><p className="text-gray-500 text-xs uppercase">Email</p><p className="font-medium text-gray-800">{selectedStaff.email}</p></div>
                          <div><p className="text-gray-500 text-xs uppercase">Mobile</p><p className="font-medium text-gray-800">{selectedStaff.mobile}</p></div>
                          <div><p className="text-gray-500 text-xs uppercase">Joined Date</p><p className="font-medium text-gray-800">{selectedStaff.joinedDate}</p></div>
                          <div><p className="text-gray-500 text-xs uppercase">Status</p><StatusBadge status={selectedStaff.status} /></div>
                        </div>
                      </div>
                    </div>
                    <div className="md:col-span-2 space-y-6">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center">
                          <p className="text-xs text-gray-500 font-bold uppercase mb-1">Productivity</p>
                          <p className="text-3xl font-black text-primary-600">92%</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center">
                          <p className="text-xs text-gray-500 font-bold uppercase mb-1">Workload</p>
                          <p className={`text-3xl font-black ${selectedStaff.workload > 80 ? 'text-red-500' : 'text-green-500'}`}>{selectedStaff.workload}%</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center">
                          <p className="text-xs text-gray-500 font-bold uppercase mb-1">Clients</p>
                          <p className="text-3xl font-black text-indigo-600">{selectedStaff.assignedClients}</p>
                        </div>
                      </div>
                      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                        <h4 className="font-bold text-gray-800 border-b pb-2 mb-4">Compliance Work Completed</h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-3 bg-gray-50 rounded border"><p className="text-xs text-gray-500 mb-1">GST Returns Filed</p><p className="text-xl font-bold">145</p></div>
                          <div className="p-3 bg-gray-50 rounded border"><p className="text-xs text-gray-500 mb-1">ITR Filed</p><p className="text-xl font-bold">80</p></div>
                          <div className="p-3 bg-gray-50 rounded border"><p className="text-xs text-gray-500 mb-1">TDS Returns</p><p className="text-xl font-bold">42</p></div>
                          <div className="p-3 bg-gray-50 rounded border"><p className="text-xs text-gray-500 mb-1">Audits Completed</p><p className="text-xl font-bold">12</p></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {profileTab === 'Clients' && (
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h4 className="font-bold text-gray-800 border-b pb-2 mb-4">Assigned Clients</h4>
                    <table className="w-full text-left text-sm">
                      <thead className="bg-gray-50 text-gray-600">
                        <tr><th className="p-3">Client Name</th><th className="p-3">Service Type</th><th className="p-3">Assigned Date</th><th className="p-3">Status</th><th className="p-3">Actions</th></tr>
                      </thead>
                      <tbody>
                        <tr className="border-b"><td className="p-3 font-medium">ABC Textiles</td><td className="p-3">Audit, GST</td><td className="p-3">2026-01-15</td><td className="p-3"><StatusBadge status="Active" /></td><td className="p-3"><button onClick={() => toast.success("Reassign initiated")} className="text-primary-600 text-xs font-bold hover:underline">Reassign</button></td></tr>
                        <tr className="border-b"><td className="p-3 font-medium">Green Traders</td><td className="p-3">GST Filing</td><td className="p-3">2026-03-20</td><td className="p-3"><StatusBadge status="Active" /></td><td className="p-3"><button onClick={() => toast.success("Reassign initiated")} className="text-primary-600 text-xs font-bold hover:underline">Reassign</button></td></tr>
                      </tbody>
                    </table>
                  </div>
                )}

                {profileTab === 'Tasks' && (
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h4 className="font-bold text-gray-800 border-b pb-2 mb-4">Task Management</h4>
                    <table className="w-full text-left text-sm">
                      <thead className="bg-gray-50 text-gray-600">
                        <tr><th className="p-3">Task ID</th><th className="p-3">Client Name</th><th className="p-3">Task Type</th><th className="p-3">Due Date</th><th className="p-3">Priority</th><th className="p-3">Status</th></tr>
                      </thead>
                      <tbody>
                        {staffTaskData.map(task => (
                          <tr key={task.id} className="border-b">
                            <td className="p-3">{task.id}</td><td className="p-3 font-medium">{task.clientName}</td><td className="p-3">{task.taskType}</td><td className="p-3">{task.dueDate}</td>
                            <td className="p-3"><span className={`px-2 py-1 text-[10px] font-bold rounded ${task.priority === 'High' ? 'bg-red-100 text-red-800' : task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>{task.priority}</span></td>
                            <td className="p-3"><StatusBadge status={task.status} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {profileTab === 'Attendance & Leaves' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center"><p className="text-xs text-gray-500 font-bold uppercase mb-1">Attendance %</p><p className={`text-3xl font-black ${selectedStaff.attendance < 90 ? 'text-red-500' : 'text-green-500'}`}>{selectedStaff.attendance}%</p></div>
                      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center"><p className="text-xs text-gray-500 font-bold uppercase mb-1">Present Days</p><p className="text-3xl font-black text-gray-800">125</p></div>
                      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center"><p className="text-xs text-gray-500 font-bold uppercase mb-1">Absent Days</p><p className="text-3xl font-black text-gray-800">2</p></div>
                      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center"><p className="text-xs text-gray-500 font-bold uppercase mb-1">Leave Days</p><p className="text-3xl font-black text-gray-800">5</p></div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                      <h4 className="font-bold text-gray-800 border-b pb-2 mb-4">Leave Tracking</h4>
                      <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-600">
                          <tr><th className="p-3">Leave Type</th><th className="p-3">From Date</th><th className="p-3">To Date</th><th className="p-3">Status</th></tr>
                        </thead>
                        <tbody>
                          {staffLeaveData.map(leave => (
                            <tr key={leave.id} className="border-b">
                              <td className="p-3 font-medium">{leave.leaveType}</td><td className="p-3">{leave.fromDate}</td><td className="p-3">{leave.toDate}</td><td className="p-3"><StatusBadge status={leave.status} /></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 bg-white border-t p-4 flex justify-end px-10 shadow-lg">
              <button onClick={() => setIsProfileModalOpen(false)} className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition-colors">Close Profile</button>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};

export default StaffManagement;
