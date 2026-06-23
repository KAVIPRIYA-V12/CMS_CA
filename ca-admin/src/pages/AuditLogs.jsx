import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { 
  auditLogsData, auditKpiData, auditLoginHistoryData, auditApprovalHistoryData, 
  auditDocumentActivityData, auditComplianceActivityData, securityEventsData, 
  systemActivityTimelineData, topActiveUsersData, auditAnalyticsData, auditAlertsData 
} from '../data/mockData';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import { 
  FiList, FiSearch, FiFilter, FiDownload, FiEye, FiActivity, FiUserCheck, 
  FiLock, FiAlertTriangle, FiClock, FiFileText, FiShield, FiPieChart, 
  FiTrendingUp, FiCopy, FiUser, FiCheckCircle, FiXCircle, FiInfo
} from 'react-icons/fi';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from 'recharts';

const AuditLogs = () => {
  const [activeTab, setActiveTab] = useState('All Activities');
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState(null);

  const handleViewDetails = (activity) => {
    setSelectedActivity(activity);
    setIsDetailsModalOpen(true);
  };

  const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6'];

  const kpiCards = [
    { title: 'Total Activities', value: auditKpiData.totalActivities, icon: FiActivity, colorClass: 'text-blue-600 bg-blue-100 border-l-blue-500' },
    { title: 'Today\'s Activities', value: auditKpiData.todayActivities, icon: FiClock, colorClass: 'text-indigo-600 bg-indigo-100 border-l-indigo-500' },
    { title: 'Login Events', value: auditKpiData.loginEvents, icon: FiUserCheck, colorClass: 'text-green-600 bg-green-100 border-l-green-500' },
    { title: 'Failed Logins', value: auditKpiData.failedLogins, icon: FiLock, colorClass: 'text-red-600 bg-red-100 border-l-red-500' },
    { title: 'Data Changes', value: auditKpiData.dataChanges, icon: FiFileText, colorClass: 'text-orange-600 bg-orange-100 border-l-orange-500' },
    { title: 'Approvals', value: auditKpiData.approvals, icon: FiCheckCircle, colorClass: 'text-emerald-600 bg-emerald-100 border-l-emerald-500' },
    { title: 'Document Activities', value: auditKpiData.documentActivities, icon: FiFileText, colorClass: 'text-purple-600 bg-purple-100 border-l-purple-500' },
    { title: 'Compliance Activities', value: auditKpiData.complianceActivities, icon: FiShield, colorClass: 'text-cyan-600 bg-cyan-100 border-l-cyan-500' }
  ];

  const mainColumns = [
    { header: 'Date & Time', accessor: 'dateTime' },
    { header: 'User', render: (row) => (
      <div>
        <p className="font-medium text-primary-600">{row.userName}</p>
        <p className="text-xs text-gray-500 bg-gray-100 px-1 py-0.5 rounded inline-block mt-0.5">{row.role}</p>
      </div>
    )},
    { header: 'Module', render: (row) => <span className="text-xs font-semibold text-gray-700">{row.module}</span> },
    { header: 'Action Type', render: (row) => <span className="font-bold text-gray-800">{row.actionType}</span> },
    { header: 'Client', render: (row) => <span className="text-sm">{row.clientName !== '-' ? row.clientName : <span className="text-gray-400">N/A</span>}</span> },
    { header: 'Description', render: (row) => <span className="text-xs text-gray-600 truncate max-w-xs block" title={row.description}>{row.description}</span> },
    { header: 'IP / Device', render: (row) => (
      <div>
        <p className="font-mono text-xs text-gray-500">{row.ipAddress}</p>
        <p className="text-[10px] text-gray-400">{row.device}</p>
      </div>
    )},
    { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
    { header: 'Actions', render: (row) => (
      <div className="flex space-x-2 text-gray-400">
        <button onClick={() => handleViewDetails(row)} className="hover:text-primary-600 transition-colors" title="View Details"><FiEye className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Activity ID copied to clipboard")} className="hover:text-gray-700 transition-colors" title="Copy Activity ID"><FiCopy className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Activity exported")} className="hover:text-blue-600 transition-colors" title="Export Activity"><FiDownload className="w-4 h-4" /></button>
      </div>
    )}
  ];

  const loginColumns = [
    { header: 'User Name', render: (row) => <span className="font-medium text-gray-800">{row.userName}</span> },
    { header: 'Login Time', accessor: 'loginTime' },
    { header: 'Logout Time', render: (row) => <span className={row.logoutTime === 'Active' ? 'text-green-600 font-semibold text-xs' : 'text-gray-600'}>{row.logoutTime}</span> },
    { header: 'IP Address', render: (row) => <span className="font-mono text-xs text-gray-500">{row.ipAddress}</span> },
    { header: 'Device', accessor: 'device' },
    { header: 'Browser', accessor: 'browser' },
    { header: 'Status', render: (row) => <StatusBadge status={row.status} /> }
  ];

  const approvalColumns = [
    { header: 'User', render: (row) => <span className="font-medium text-gray-800">{row.userName}</span> },
    { header: 'Approval Type', render: (row) => <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-2 py-1 rounded">{row.approvalType}</span> },
    { header: 'Client', render: (row) => <span className="text-sm">{row.clientName !== '-' ? row.clientName : <span className="text-gray-400">N/A</span>}</span> },
    { header: 'Date', accessor: 'date' },
    { header: 'Remarks', accessor: 'remarks' },
    { header: 'Status', render: (row) => <StatusBadge status={row.status} /> }
  ];

  const documentColumns = [
    { header: 'User', render: (row) => <span className="font-medium text-gray-800">{row.userName}</span> },
    { header: 'Client', accessor: 'clientName' },
    { header: 'Document Name', render: (row) => <span className="text-sm font-semibold text-primary-600">{row.documentName}</span> },
    { header: 'Activity', render: (row) => <span className="text-xs uppercase tracking-wider font-bold text-gray-600">{row.activity}</span> },
    { header: 'Date', accessor: 'date' },
    { header: 'Status', render: (row) => <StatusBadge status={row.status} /> }
  ];

  const complianceColumns = [
    { header: 'User', render: (row) => <span className="font-medium text-gray-800">{row.userName}</span> },
    { header: 'Client', accessor: 'clientName' },
    { header: 'Compliance Type', render: (row) => <span className="font-bold text-gray-700">{row.complianceType}</span> },
    { header: 'Activity', accessor: 'activity' },
    { header: 'Filing Period', accessor: 'filingPeriod' },
    { header: 'Date', accessor: 'date' },
    { header: 'Status', render: (row) => <StatusBadge status={row.status} /> }
  ];

  const renderAdvancedFilters = () => (
    <div className="bg-gray-50 border-b border-gray-100 p-4 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">User Name</label>
          <input type="text" placeholder="Search user..." className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-primary-500" />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Role</label>
          <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-primary-500 bg-white">
            <option>All Roles</option><option>Super Admin</option><option>Manager</option><option>Staff Accountant</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Module</label>
          <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-primary-500 bg-white">
            <option>All Modules</option><option>Compliance</option><option>Documents</option><option>Invoices</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Action Type</label>
          <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-primary-500 bg-white">
            <option>All Actions</option><option>Login</option><option>Create</option><option>Update</option><option>Approve</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Client Name</label>
          <input type="text" placeholder="Search client..." className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-primary-500" />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Status</label>
          <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-primary-500 bg-white">
            <option>All Statuses</option><option>Success</option><option>Failed</option><option>Warning</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Date From</label>
          <input type="date" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-primary-500 bg-white" />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Date To</label>
          <input type="date" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-primary-500 bg-white" />
        </div>
      </div>
      <div className="flex justify-end space-x-3 pt-2">
        <button onClick={() => toast.success("Filters reset")} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">Reset Filters</button>
        <button onClick={() => toast.success("Filters applied")} className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm">Apply Filters</button>
      </div>
    </div>
  );

  const tabs = ['All Activities', 'Login History', 'Approvals', 'Documents', 'Compliance', 'Analytics'];

  return (
    <div className="space-y-6 w-full pb-10">
      
      {/* HEADER */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center"><FiList className="mr-3 text-primary-600"/> Audit Logs & Activity Monitoring</h2>
          <p className="text-sm text-gray-500 mt-1">Track all user activities, system events, login history, approvals, document actions, compliance updates, and data modifications across the CA Practice Management System.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={() => toast.success("Exported to PDF")} className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <FiFileText className="mr-2" /> Export PDF
          </button>
          <button onClick={() => toast.success("Exported to Excel")} className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <FiDownload className="mr-2" /> Export Excel
          </button>
        </div>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8 gap-4">
        {kpiCards.map((card, idx) => (
          <div key={idx} className={`bg-white p-3 rounded-xl shadow-sm border border-gray-100 border-l-4 ${card.colorClass.split(' ').pop()}`}>
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-1 line-clamp-1 flex items-center" title={card.title}>
              <card.icon className={`mr-1.5 ${card.colorClass.split(' ')[0]}`} /> {card.title}
            </p>
            <p className="text-lg font-black text-gray-800">{card.value.toLocaleString()}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        
        {/* MAIN TAB AREA */}
        <div className="xl:col-span-3 space-y-6">
          <div className="bg-white p-1 rounded-xl shadow-sm border border-gray-100 flex flex-wrap gap-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors flex-1 text-center whitespace-nowrap ${activeTab === tab ? 'bg-primary-50 text-primary-700 border border-primary-100' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {activeTab === 'All Activities' && (
              <>
                <div className="p-4 border-b border-gray-100 flex justify-between gap-4 bg-gray-50/50">
                  <div className="relative w-full sm:w-96">
                    <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input type="text" placeholder="Search by activity description, user or client..." className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
                  </div>
                </div>
                {renderAdvancedFilters()}
                <DataTable columns={mainColumns} data={auditLogsData} />
              </>
            )}

            {activeTab === 'Login History' && (
              <>
                <div className="p-4 border-b border-gray-100 flex justify-between bg-gray-50/50">
                  <h3 className="font-bold text-gray-700 flex items-center"><FiUserCheck className="mr-2 text-green-500"/> Login Events</h3>
                </div>
                <DataTable columns={loginColumns} data={auditLoginHistoryData} />
              </>
            )}

            {activeTab === 'Approvals' && (
              <>
                <div className="p-4 border-b border-gray-100 flex justify-between bg-gray-50/50">
                  <h3 className="font-bold text-gray-700 flex items-center"><FiCheckCircle className="mr-2 text-blue-500"/> Approval Actions</h3>
                </div>
                <DataTable columns={approvalColumns} data={auditApprovalHistoryData} />
              </>
            )}

            {activeTab === 'Documents' && (
              <>
                 <div className="p-4 border-b border-gray-100 flex justify-between bg-gray-50/50">
                  <h3 className="font-bold text-gray-700 flex items-center"><FiFileText className="mr-2 text-purple-500"/> Document Audit Logs</h3>
                </div>
                <DataTable columns={documentColumns} data={auditDocumentActivityData} />
              </>
            )}

            {activeTab === 'Compliance' && (
              <>
                <div className="p-4 border-b border-gray-100 flex justify-between bg-gray-50/50">
                  <h3 className="font-bold text-gray-700 flex items-center"><FiShield className="mr-2 text-cyan-500"/> Compliance Events</h3>
                </div>
                <DataTable columns={complianceColumns} data={auditComplianceActivityData} />
              </>
            )}

            {activeTab === 'Analytics' && (
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 bg-gray-50/50">
                
                <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                  <h4 className="font-bold text-gray-800 mb-4 text-sm">Activity by Module</h4>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={auditAnalyticsData.activityByModule} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                      <XAxis type="number" />
                      <YAxis dataKey="name" type="category" width={80} textAnchor="end" fontSize={12} />
                      <Tooltip />
                      <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                  <h4 className="font-bold text-gray-800 mb-4 text-sm">Login Activity Trend (7 Days)</h4>
                  <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={auditAnalyticsData.loginTrend}>
                      <defs>
                        <linearGradient id="colorLogins" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" fontSize={12} />
                      <YAxis fontSize={12} />
                      <Tooltip />
                      <Area type="monotone" dataKey="logins" stroke="#10b981" fillOpacity={1} fill="url(#colorLogins)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                  <h4 className="font-bold text-gray-800 mb-4 text-sm">Success vs Failed Activities</h4>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie data={auditAnalyticsData.successVsFailed} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                        {auditAnalyticsData.successVsFailed.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#ef4444'} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                  <h4 className="font-bold text-gray-800 mb-4 text-sm">Compliance Activity Trend</h4>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={auditAnalyticsData.complianceTrend}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" fontSize={12} />
                      <YAxis fontSize={12} />
                      <Tooltip />
                      <Line type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={2} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

              </div>
            )}
          </div>
        </div>

        {/* SIDEBAR WIDGETS */}
        <div className="xl:col-span-1 space-y-6">
          
          {/* Security Events Alert Box */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-red-200">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center pb-2 border-b"><FiAlertTriangle className="mr-2 text-red-500" /> Security Alerts</h3>
            <div className="space-y-3">
              {auditAlertsData.map((alert) => (
                <div key={alert.id} className={`p-3 rounded-lg border flex items-start ${alert.type === 'High Risk' ? 'bg-red-50 border-red-100' : alert.type === 'Lockout' ? 'bg-orange-50 border-orange-100' : 'bg-yellow-50 border-yellow-100'}`}>
                  <FiInfo className={`mt-0.5 mr-2 flex-shrink-0 ${alert.type === 'High Risk' ? 'text-red-500' : alert.type === 'Lockout' ? 'text-orange-500' : 'text-yellow-600'}`} />
                  <div>
                    <p className={`text-xs font-bold ${alert.type === 'High Risk' ? 'text-red-800' : alert.type === 'Lockout' ? 'text-orange-800' : 'text-yellow-800'}`}>{alert.type}</p>
                    <p className="text-[10px] text-gray-700 mt-0.5">{alert.message}</p>
                    <p className="text-[9px] text-gray-400 mt-1">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => toast.success("Security report downloaded")} className="w-full mt-4 py-2 text-red-600 border border-red-200 rounded-lg bg-red-50 hover:bg-red-100 font-medium transition-colors text-xs flex justify-center items-center">Download Security Report</button>
          </div>

          {/* System Timeline Widget */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center pb-2 border-b"><FiClock className="mr-2 text-blue-500" /> System Timeline</h3>
            <div className="relative border-l-2 border-gray-100 ml-3 space-y-6 py-2">
              {systemActivityTimelineData.map((event, idx) => (
                <div key={idx} className="relative pl-6">
                  <div className={`absolute -left-1.5 top-1 w-3 h-3 rounded-full border-2 border-white ${event.type === 'compliance' ? 'bg-purple-500' : event.type === 'user' ? 'bg-green-500' : event.type === 'approval' ? 'bg-blue-500' : 'bg-gray-400'}`}></div>
                  <p className="text-xs font-bold text-gray-500 mb-0.5">{event.time}</p>
                  <p className="text-sm font-semibold text-gray-800">{event.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{event.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Top Active Users Widget */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center pb-2 border-b"><FiActivity className="mr-2 text-green-500" /> Top Active Users</h3>
            <div className="space-y-4">
              {topActiveUsersData.map((user, idx) => (
                <div key={idx} className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-primary-100 flex justify-center items-center text-primary-600 font-bold text-xs uppercase">{user.name.charAt(0)}</div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800 leading-tight">{user.name}</p>
                      <p className="text-[10px] text-gray-500">{user.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-primary-600">{user.totalActivities.toLocaleString()}</p>
                    <p className="text-[9px] text-gray-400">Activities</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ACTIVITY DETAILS MODAL */}
      <Modal isOpen={isDetailsModalOpen} onClose={() => setIsDetailsModalOpen(false)} title="Activity Details">
        {selectedActivity && (
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 flex justify-between items-center">
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Activity ID</p>
                <p className="font-mono text-sm text-gray-800">{selectedActivity.id}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Status</p>
                <StatusBadge status={selectedActivity.status} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 border-b border-gray-100 pb-6">
              <div>
                <h4 className="text-sm font-bold text-gray-800 border-b pb-2 mb-3">Activity Information</h4>
                <div className="space-y-3">
                  <div><p className="text-xs text-gray-500">Date & Time</p><p className="font-medium text-sm text-gray-800">{selectedActivity.dateTime}</p></div>
                  <div><p className="text-xs text-gray-500">User</p><p className="font-medium text-sm text-primary-600">{selectedActivity.userName} <span className="text-gray-400 font-normal">({selectedActivity.role})</span></p></div>
                  <div><p className="text-xs text-gray-500">Module</p><p className="font-medium text-sm text-gray-800">{selectedActivity.module}</p></div>
                  <div><p className="text-xs text-gray-500">Action Type</p><p className="font-bold text-sm text-gray-800">{selectedActivity.actionType}</p></div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-gray-800 border-b pb-2 mb-3">Client Information</h4>
                  <div><p className="text-xs text-gray-500">Client Name</p><p className="font-medium text-sm text-gray-800">{selectedActivity.clientName}</p></div>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-800 border-b pb-2 mb-3">Technical Details</h4>
                  <div className="space-y-3">
                    <div><p className="text-xs text-gray-500">IP Address</p><p className="font-mono text-sm text-gray-800">{selectedActivity.ipAddress}</p></div>
                    <div className="grid grid-cols-2">
                      <div><p className="text-xs text-gray-500">Device</p><p className="font-medium text-sm text-gray-800">{selectedActivity.device}</p></div>
                      <div><p className="text-xs text-gray-500">Browser</p><p className="font-medium text-sm text-gray-800">{selectedActivity.browser}</p></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-b border-gray-100 pb-6">
               <h4 className="text-sm font-bold text-gray-800 mb-3">Change Details</h4>
               <div className="grid grid-cols-2 gap-4">
                 <div className="bg-red-50 border border-red-100 rounded-lg p-3">
                   <p className="text-xs font-bold text-red-500 uppercase tracking-wider mb-1">Old Value</p>
                   <p className="text-sm text-red-900">{selectedActivity.oldValue}</p>
                 </div>
                 <div className="bg-green-50 border border-green-100 rounded-lg p-3">
                   <p className="text-xs font-bold text-green-600 uppercase tracking-wider mb-1">New Value</p>
                   <p className="text-sm text-green-900">{selectedActivity.newValue}</p>
                 </div>
               </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-gray-800 mb-2">Remarks / Description</h4>
              <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg border border-gray-100">{selectedActivity.description}</p>
            </div>

            <div className="flex justify-end pt-2 space-x-3">
              <button onClick={() => setIsDetailsModalOpen(false)} className="px-4 py-2 border rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">Close</button>
              <button onClick={() => toast.success("Log entry downloaded")} className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 flex items-center shadow-sm"><FiDownload className="mr-2"/> Download Log Entry</button>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};

export default AuditLogs;
