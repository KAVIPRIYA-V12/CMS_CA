import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { 
  userKpiData, usersData, rolesData, clientMappingData, loginActivityData, accessAuditData 
} from '../data/mockData';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import { 
  FiUserCheck, FiSearch, FiPlus, FiSave, FiUsers, FiLock, FiShield, FiAlertTriangle, FiEye, FiEdit2, FiTrash2, FiKey, FiFileText, FiRefreshCw, FiCopy, FiLogOut, FiDownload
} from 'react-icons/fi';

const UserManagement = () => {
  const [activeTab, setActiveTab] = useState('Users List');
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleViewProfile = (user) => {
    setSelectedUser(user);
    setIsProfileModalOpen(true);
  };

  const kpiCards = [
    { title: 'Total Users', value: userKpiData.totalUsers, colorClass: 'border-l-blue-500' },
    { title: 'Active Users', value: userKpiData.activeUsers, colorClass: 'border-l-green-500' },
    { title: 'Inactive Users', value: userKpiData.inactiveUsers, colorClass: 'border-l-gray-400' },
    { title: 'Locked Accounts', value: userKpiData.lockedAccounts, colorClass: 'border-l-red-500' },
    { title: 'Managers', value: userKpiData.managers, colorClass: 'border-l-purple-500' },
    { title: 'Staff Users', value: userKpiData.staffUsers, colorClass: 'border-l-indigo-500' },
    { title: 'Client Users', value: userKpiData.clientUsers, colorClass: 'border-l-teal-500' },
    { title: 'New Users (Mth)', value: userKpiData.newUsersThisMonth, colorClass: 'border-l-cyan-500' }
  ];

  const userColumns = [
    { header: 'User ID', render: (row) => <span className="text-xs font-bold text-gray-500">{row.id}</span> },
    { header: 'Emp ID', render: (row) => <span className="text-xs text-gray-500">{row.empId}</span> },
    { header: 'Name', render: (row) => (
      <div>
        <p className="font-medium text-primary-600 hover:underline cursor-pointer" onClick={() => handleViewProfile(row)}>{row.name}</p>
        <p className="text-xs text-gray-500">{row.email}</p>
      </div>
    )},
    { header: 'Mobile', render: (row) => <span className="text-xs">{row.mobile}</span> },
    { header: 'Role', render: (row) => <span className="text-xs font-semibold bg-gray-100 px-2 py-1 rounded">{row.role}</span> },
    { header: 'Department', accessor: 'department' },
    { header: 'Assigned Clients', render: (row) => <span className="font-bold text-gray-700">{row.assignedClients}</span> },
    { header: 'Last Login', render: (row) => <span className="text-xs text-gray-600">{row.lastLogin}</span> },
    { header: 'Logins', render: (row) => <span className="text-xs font-bold">{row.loginCount}</span> },
    { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
    { header: 'Actions', render: (row) => (
      <div className="flex space-x-2 text-gray-400">
        <button onClick={() => handleViewProfile(row)} className="hover:text-primary-600 transition-colors" title="View Profile"><FiEye className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Edit user")} className="hover:text-blue-600 transition-colors" title="Edit"><FiEdit2 className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Password reset link sent")} className="hover:text-orange-500 transition-colors" title="Reset Password"><FiRefreshCw className="w-4 h-4" /></button>
        <button onClick={() => toast.success(row.status === 'Locked' ? 'Account unlocked' : 'Account locked')} className="hover:text-red-500 transition-colors" title={row.status === 'Locked' ? 'Unlock Account' : 'Lock Account'}><FiLock className="w-4 h-4" /></button>
      </div>
    )}
  ];

  const roleColumns = [
    { header: 'Role Name', render: (row) => <span className="font-bold text-gray-800">{row.name}</span> },
    { header: 'Users Count', render: (row) => <span className="font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded">{row.usersCount} Users</span> },
    { header: 'Description', render: (row) => <span className="text-sm text-gray-600">{row.description}</span> },
    { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
    { header: 'Actions', render: () => (
      <div className="flex space-x-2 text-gray-400">
        <button onClick={() => toast.success("Viewing permissions")} className="hover:text-primary-600 transition-colors" title="View Permissions"><FiEye className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Edit role")} className="hover:text-blue-600 transition-colors" title="Edit Role"><FiEdit2 className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Role cloned")} className="hover:text-green-600 transition-colors" title="Clone Role"><FiCopy className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Role deleted")} className="hover:text-red-500 transition-colors" title="Delete Role"><FiTrash2 className="w-4 h-4" /></button>
      </div>
    )}
  ];

  const clientMappingColumns = [
    { header: 'User Name', render: (row) => <span className="font-bold text-gray-800">{row.userName}</span> },
    { header: 'Role', render: (row) => <span className="text-xs font-semibold bg-gray-100 px-2 py-1 rounded">{row.role}</span> },
    { header: 'Assigned Client', accessor: 'assignedClient' },
    { header: 'Assigned Services', accessor: 'assignedServices' },
    { header: 'Access Level', render: (row) => <span className={`text-xs font-bold px-2 py-1 rounded ${row.accessLevel === 'Full Access' ? 'bg-green-100 text-green-800' : row.accessLevel === 'Read Only' ? 'bg-gray-100 text-gray-800' : 'bg-yellow-100 text-yellow-800'}`}>{row.accessLevel}</span> },
    { header: 'Actions', render: () => <button onClick={() => toast.success("Edit mapping")} className="text-primary-600 text-xs font-bold hover:underline">Edit Mapping</button> }
  ];

  const loginActivityColumns = [
    { header: 'User Name', render: (row) => <span className="font-bold text-gray-800">{row.userName}</span> },
    { header: 'Date', accessor: 'date' },
    { header: 'Login Time', accessor: 'loginTime' },
    { header: 'Logout Time', accessor: 'logoutTime' },
    { header: 'IP Address', render: (row) => <span className="font-mono text-xs text-gray-500">{row.ipAddress}</span> },
    { header: 'Device', accessor: 'device' },
    { header: 'Browser', accessor: 'browser' },
    { header: 'Status', render: (row) => <StatusBadge status={row.status} /> }
  ];

  const accessAuditColumns = [
    { header: 'User Name', render: (row) => <span className="font-bold text-gray-800">{row.userName}</span> },
    { header: 'Module', accessor: 'module' },
    { header: 'Action', render: (row) => <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${row.action === 'Delete' ? 'bg-red-100 text-red-800' : row.action === 'Update' ? 'bg-yellow-100 text-yellow-800' : row.action === 'Create' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>{row.action}</span> },
    { header: 'Date', accessor: 'date' },
    { header: 'Time', accessor: 'time' },
    { header: 'Remarks', accessor: 'remarks' }
  ];

  const renderPermissionMatrix = () => {
    const modules = ['Dashboard', 'Client Management', 'Accounting', 'Compliance', 'Compliance Calendar', 'Documents', 'Invoices', 'Payments', 'Staff Management', 'Reports', 'User Management', 'Notifications', 'Audit Logs', 'Settings'];
    const perms = ['View', 'Create', 'Edit', 'Delete', 'Export', 'Approve'];
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center bg-gray-50/50 gap-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full sm:w-auto">
            <label className="font-bold text-gray-700">Select Role to configure:</label>
            <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white w-full sm:w-auto">
              {rolesData.map(r => <option key={r.id}>{r.name}</option>)}
            </select>
          </div>
          <button onClick={() => toast.success("Permissions saved successfully")} className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center shadow-sm transition-colors w-full sm:w-auto justify-center">
            <FiSave className="mr-2" /> Save Permissions
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-gray-100 text-gray-600 text-xs uppercase tracking-wider">
                <th className="p-4 border-b border-r font-bold">Module</th>
                {perms.map(p => <th key={p} className="p-4 border-b text-center font-bold">{p}</th>)}
              </tr>
            </thead>
            <tbody>
              {modules.map((mod, idx) => (
                <tr key={mod} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="p-4 border-b border-r text-gray-800 font-medium">{mod}</td>
                  {perms.map(p => (
                    <td key={p} className="p-4 border-b text-center">
                      <input type="checkbox" className="w-4 h-4 text-primary-600 bg-gray-100 border-gray-300 rounded focus:ring-2 focus:ring-primary-500" defaultChecked={Math.random() > 0.3} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const tabs = ['Users List', 'Roles Management', 'Permission Matrix', 'Client Mapping', 'Login Activity', 'Access Audit'];

  return (
    <div className="space-y-6 w-full pb-10">
      
      {/* HEADER */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center"><FiShield className="mr-3 text-primary-600"/> Identity & Access Management</h2>
          <p className="text-sm text-gray-500 mt-1">Manage users, roles, client assignments, access permissions, and system security.</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setIsAddUserModalOpen(true)} className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <FiPlus className="mr-2" /> Add User
          </button>
        </div>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8 gap-4">
        {kpiCards.map((card, idx) => (
          <div key={idx} className={`bg-white p-3 rounded-xl shadow-sm border border-gray-100 border-l-4 ${card.colorClass}`}>
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-1 line-clamp-1" title={card.title}>{card.title}</p>
            <p className="text-lg font-black text-gray-800">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        
        {/* MAIN TABS AREA */}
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
            {activeTab === 'Users List' && (
              <>
                <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between gap-4 bg-gray-50/50">
                  <div className="relative w-full sm:w-80">
                    <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input type="text" placeholder="Search by name, email, or emp ID..." className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
                    <option>All Roles</option><option>Manager</option><option>Staff</option><option>Client</option>
                  </select>
                </div>
                <DataTable columns={userColumns} data={usersData} />
              </>
            )}
            
            {activeTab === 'Roles Management' && (
              <>
                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                  <h3 className="font-bold text-gray-700">Role Definitions</h3>
                  <button onClick={() => toast.success("Creating custom role")} className="text-primary-600 text-sm font-bold flex items-center hover:underline"><FiPlus className="mr-1"/> Create Custom Role</button>
                </div>
                <DataTable columns={roleColumns} data={rolesData} />
              </>
            )}

            {activeTab === 'Permission Matrix' && renderPermissionMatrix()}

            {activeTab === 'Client Mapping' && (
              <>
                <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between gap-4 bg-gray-50/50">
                  <div className="relative w-full sm:w-80">
                    <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input type="text" placeholder="Search user or client..." className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
                  </div>
                </div>
                <DataTable columns={clientMappingColumns} data={clientMappingData} />
              </>
            )}

            {activeTab === 'Login Activity' && (
              <>
                <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between gap-4 bg-gray-50/50">
                   <div className="relative w-full sm:w-80">
                    <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input type="text" placeholder="Search user..." className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <input type="date" className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none" />
                </div>
                <DataTable columns={loginActivityColumns} data={loginActivityData} />
              </>
            )}

            {activeTab === 'Access Audit' && (
              <>
                <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between gap-4 bg-gray-50/50">
                   <div className="relative w-full sm:w-80">
                    <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input type="text" placeholder="Search module or action..." className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
                  </div>
                </div>
                <DataTable columns={accessAuditColumns} data={accessAuditData} />
              </>
            )}
          </div>
        </div>

        {/* SIDEBAR WIDGETS */}
        <div className="xl:col-span-1 space-y-6">
          
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center pb-2 border-b"><FiLock className="mr-2 text-gray-500" /> Security Settings</h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="font-bold text-gray-700 mb-2">Password Policy</p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center"><span className="text-gray-600">Min Length</span><span className="font-medium">8 Chars</span></div>
                  <div className="flex justify-between items-center"><span className="text-gray-600">Expiry</span><span className="font-medium">90 Days</span></div>
                  <div className="flex justify-between items-center"><span className="text-gray-600">Special Char</span><span className="font-medium text-green-600">Required</span></div>
                </div>
              </div>
              <div className="border-t pt-4">
                <p className="font-bold text-gray-700 mb-2">Account Security</p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center"><span className="text-gray-600">Lockout</span><span className="font-medium text-red-500">5 Fails</span></div>
                  <div className="flex justify-between items-center"><span className="text-gray-600">2FA</span><span className="font-medium text-green-600">Enabled</span></div>
                  <div className="flex justify-between items-center"><span className="text-gray-600">Session Timeout</span><span className="font-medium">30 Mins</span></div>
                </div>
              </div>
              <button onClick={() => toast.success("Editing security policies")} className="w-full mt-2 py-2 text-primary-600 border border-primary-200 rounded-lg bg-primary-50 hover:bg-primary-100 font-medium transition-colors text-xs">Edit Security Policies</button>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 sticky top-6">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center pb-2 border-b"><FiAlertTriangle className="mr-2 text-orange-500" /> User Alerts</h3>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 border border-red-100 rounded-lg flex items-start">
                <FiLock className="text-red-500 mt-0.5 mr-2 flex-shrink-0" />
                <div>
                  <p className="text-xs font-bold text-red-800">Locked Account</p>
                  <p className="text-[10px] text-red-600 mt-0.5">Meena Devi locked after 5 failed attempts.</p>
                </div>
              </div>
              <div className="p-3 bg-yellow-50 border border-yellow-100 rounded-lg flex items-start">
                <FiKey className="text-yellow-600 mt-0.5 mr-2 flex-shrink-0" />
                <div>
                  <p className="text-xs font-bold text-yellow-800">Password Expiry</p>
                  <p className="text-[10px] text-yellow-700 mt-0.5">3 users have passwords expiring in 2 days.</p>
                </div>
              </div>
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg flex items-start">
                <FiUsers className="text-gray-500 mt-0.5 mr-2 flex-shrink-0" />
                <div>
                  <p className="text-xs font-bold text-gray-700">Inactive Users</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">8 users haven't logged in for over 30 days.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center pb-2 border-b"><FiFileText className="mr-2 text-indigo-500" /> Quick Reports</h3>
            <div className="space-y-2">
              <button onClick={() => toast.success("Downloading User Access Report")} className="w-full text-left p-2 hover:bg-gray-50 rounded text-sm text-gray-700 font-medium flex items-center justify-between group">User Access Report <FiDownload className="text-gray-400 group-hover:text-primary-600" /></button>
              <button onClick={() => toast.success("Downloading Role Distribution Report")} className="w-full text-left p-2 hover:bg-gray-50 rounded text-sm text-gray-700 font-medium flex items-center justify-between group">Role Distribution <FiDownload className="text-gray-400 group-hover:text-primary-600" /></button>
              <button onClick={() => toast.success("Downloading Login Activity Report")} className="w-full text-left p-2 hover:bg-gray-50 rounded text-sm text-gray-700 font-medium flex items-center justify-between group">Login Activity (7 Days) <FiDownload className="text-gray-400 group-hover:text-primary-600" /></button>
            </div>
          </div>

        </div>
      </div>

      {/* ADD USER MODAL */}
      <Modal isOpen={isAddUserModalOpen} onClose={() => setIsAddUserModalOpen(false)} title="Provision New User" fullScreen={true}>
        <div className="flex flex-col h-full bg-gray-50 -m-6 p-6">
          <form className="flex-1 overflow-y-auto pr-2 pb-20">
            <div className="max-w-4xl mx-auto space-y-6">
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Basic Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Employee Name <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="Full Name" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Employee ID</label>
                    <input type="text" placeholder="e.g. EMP-101" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Email <span className="text-red-500">*</span></label>
                    <input type="email" placeholder="email@firm.com" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                    <input type="tel" placeholder="+91" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">User Account & Security</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Username <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="Usually Email" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 bg-white">
                      <option>Active</option><option>Inactive</option>
                    </select>
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Password <span className="text-red-500">*</span></label>
                    <input type="password" placeholder="••••••••" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password <span className="text-red-500">*</span></label>
                    <input type="password" placeholder="••••••••" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div className="md:col-span-2 pt-2">
                    <label className="flex items-center text-sm text-gray-700"><input type="checkbox" className="mr-2 w-4 h-4 text-primary-600 rounded" /> Require password change on first login</label>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Role & Department</h4>
                  <div className="space-y-4">
                    <div><label className="block text-sm font-medium text-gray-700 mb-1">Role <span className="text-red-500">*</span></label>
                      <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 bg-white">
                        <option>Select Role</option>
                        {rolesData.map(r => <option key={r.id}>{r.name}</option>)}
                      </select>
                    </div>
                    <div><label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                      <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 bg-white">
                        <option>None</option><option>Audit</option><option>Tax</option><option>Accounting</option><option>Compliance</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Client Assignment</h4>
                  <div className="space-y-4">
                    <div><label className="block text-sm font-medium text-gray-700 mb-1">Assign Scope</label>
                      <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 bg-white">
                        <option>All Clients</option><option>Multiple Clients</option><option>Single Client</option>
                      </select>
                    </div>
                    <div><label className="block text-sm font-medium text-gray-700 mb-1">Select Clients</label>
                      <select multiple className="w-full border border-gray-300 rounded-lg p-2 h-20 outline-none" disabled>
                        <option>Disabled when 'All Clients' selected</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </form>
          <div className="absolute bottom-0 left-0 right-0 bg-white border-t p-4 flex justify-end space-x-3 px-10 shadow-lg">
            <button type="button" onClick={() => setIsAddUserModalOpen(false)} className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition-colors">Cancel</button>
            <button type="button" onClick={() => { setIsAddUserModalOpen(false); toast.success("User added successfully"); }} className="px-6 py-2.5 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-sm">Save User</button>
          </div>
        </div>
      </Modal>

      {/* USER PROFILE VIEW MODAL */}
      <Modal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} title="User Profile">
        {selectedUser && (
          <div className="space-y-6">
            <div className="flex items-center space-x-4 border-b pb-6">
              <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-2xl uppercase shadow-inner">
                {selectedUser.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{selectedUser.name}</h2>
                <p className="text-sm text-gray-500">{selectedUser.role} | {selectedUser.department}</p>
                <div className="mt-2"><StatusBadge status={selectedUser.status} /></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-gray-50 p-3 rounded-lg border border-gray-100"><p className="text-xs text-gray-500 uppercase">Employee ID</p><p className="font-bold text-gray-800">{selectedUser.empId}</p></div>
              <div className="bg-gray-50 p-3 rounded-lg border border-gray-100"><p className="text-xs text-gray-500 uppercase">Mobile</p><p className="font-bold text-gray-800">{selectedUser.mobile}</p></div>
              <div className="bg-gray-50 p-3 rounded-lg border border-gray-100"><p className="text-xs text-gray-500 uppercase">Email</p><p className="font-bold text-gray-800">{selectedUser.email}</p></div>
              <div className="bg-gray-50 p-3 rounded-lg border border-gray-100"><p className="text-xs text-gray-500 uppercase">Assigned Clients</p><p className="font-bold text-gray-800">{selectedUser.assignedClients}</p></div>
            </div>

            <div className="border-t pt-6">
              <h4 className="font-bold text-gray-800 mb-3">Activity Information</h4>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center p-4 bg-blue-50 text-blue-800 rounded-lg border border-blue-100">
                  <p className="text-2xl font-black">{selectedUser.loginCount}</p>
                  <p className="text-xs font-bold uppercase mt-1">Total Logins</p>
                </div>
                <div className="text-center p-4 bg-green-50 text-green-800 rounded-lg border border-green-100 flex flex-col justify-center items-center">
                  <p className="text-xs font-bold uppercase mb-1">Last Login</p>
                  <p className="text-sm font-bold">{selectedUser.lastLogin}</p>
                </div>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                <p className="text-xs font-bold text-gray-700 mb-2">Recent Actions</p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between"><span className="text-gray-600">Updated Invoice INV-005</span><span className="text-gray-400">2 hrs ago</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Viewed Client Document</span><span className="text-gray-400">Yesterday</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Logged In</span><span className="text-gray-400">{selectedUser.lastLogin}</span></div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-4 border-t">
              <button onClick={() => setIsProfileModalOpen(false)} className="px-4 py-2 border rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">Close</button>
              <button onClick={() => { setIsProfileModalOpen(false); toast.success("User logged out"); }} className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 flex items-center"><FiLogOut className="mr-2"/> Force Logout</button>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};

export default UserManagement;
