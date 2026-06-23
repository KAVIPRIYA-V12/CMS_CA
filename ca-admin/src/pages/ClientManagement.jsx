import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { clientsData, kpiData } from '../data/mockData';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import FilterDrawer from '../components/FilterDrawer';
import { FiPlus, FiFilter, FiSearch, FiEdit2, FiEye, FiTrash2, FiUsers, FiUserCheck, FiUserX, FiUserPlus, FiFileText, FiFile, FiDollarSign, FiUpload, FiFilePlus } from 'react-icons/fi';

const ClientManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const navigate = useNavigate();

  // Summary KPIs
  const totalClients = clientsData.length;
  const activeClients = clientsData.filter(c => c.status === 'Active').length;
  const inactiveClients = clientsData.filter(c => c.status === 'Inactive').length;
  const newClients = 2; 

  const columns = [
    { header: 'Client ID', accessor: 'id' },
    { header: 'Business Name', render: (row) => (
        <div>
          <p className="font-medium text-gray-900">{row.businessName}</p>
          <p className="text-xs text-gray-500">{row.name}</p>
        </div>
    )},
    { header: 'Type', accessor: 'businessType' },
    { header: 'PAN', render: (row) => <span className="font-mono text-xs">{row.pan}</span> },
    { header: 'GSTIN', render: (row) => <span className="font-mono text-xs">{row.gstin || 'N/A'}</span> },
    { header: 'Services', render: (row) => (
      <div className="flex flex-wrap gap-1">
        {row.services?.map(s => <span key={s} className="px-2 py-0.5 bg-primary-50 text-primary-600 rounded text-xs">{s}</span>)}
      </div>
    )},
    { header: 'Due Date', render: (row) => {
      const isOverdue = row.dueDate && new Date(row.dueDate.split(': ')[1]) < new Date();
      return <span className={isOverdue ? 'text-red-600 font-medium' : 'text-gray-600'}>{row.dueDate || 'N/A'}</span>;
    }},
    { header: 'Manager', accessor: 'assignedManager' },
    { header: 'Staff', accessor: 'assignedStaff' },
    { header: 'Document Status', render: (row) => <StatusBadge status={row.documentStatus || 'Pending'} /> },
    { header: 'Compliance', render: (row) => <StatusBadge status={row.complianceStatus} /> },
    { header: 'Billing', render: (row) => <StatusBadge status={row.billingStatus} /> },
    { header: 'Outstanding Amount', render: (row) => <span className="font-medium">₹{row.outstandingAmount?.toLocaleString() || 0}</span> },
    { header: 'Client Status', render: (row) => <StatusBadge status={row.status} /> },
    { header: 'Actions', render: (row) => (
      <div className="flex space-x-3 text-gray-400">
        <button onClick={() => navigate(`/clients/${row.id}`)} className="hover:text-primary-600 transition-colors" title="View Profile">
          <FiEye className="w-4 h-4" />
        </button>
        <button onClick={() => toast.success("Edit client form opened")} className="hover:text-primary-600 transition-colors" title="Edit Client">
          <FiEdit2 className="w-4 h-4" />
        </button>
        <button onClick={() => toast.success("Upload document modal opened")} className="hover:text-primary-600 transition-colors" title="Upload Document">
          <FiUpload className="w-4 h-4" />
        </button>
        <button onClick={() => toast.success("Service request created")} className="hover:text-primary-600 transition-colors" title="Create Service Request">
          <FiFilePlus className="w-4 h-4" />
        </button>
        <button onClick={() => toast.success("Invoice generated")} className="hover:text-primary-600 transition-colors" title="Generate Invoice">
          <FiFileText className="w-4 h-4" />
        </button>
        <button onClick={() => toast.success("Client deleted")} className="hover:text-red-600 transition-colors" title="Delete Client">
          <FiTrash2 className="w-4 h-4" />
        </button>
      </div>
    )},
  ];

  return (
    <div className="space-y-6">
      {/* Summary Cards Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center">
          <div className="bg-blue-100 text-blue-600 p-3 rounded-full mr-4"><FiUsers className="w-6 h-6" /></div>
          <div><p className="text-sm text-gray-500 font-medium">Total Clients</p><p className="text-2xl font-bold text-gray-800">{totalClients}</p></div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center">
          <div className="bg-green-100 text-green-600 p-3 rounded-full mr-4"><FiUserCheck className="w-6 h-6" /></div>
          <div><p className="text-sm text-gray-500 font-medium">Active Clients</p><p className="text-2xl font-bold text-gray-800">{activeClients}</p></div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center">
          <div className="bg-red-100 text-red-600 p-3 rounded-full mr-4"><FiUserX className="w-6 h-6" /></div>
          <div><p className="text-sm text-gray-500 font-medium">Inactive Clients</p><p className="text-2xl font-bold text-gray-800">{inactiveClients}</p></div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center">
          <div className="bg-purple-100 text-purple-600 p-3 rounded-full mr-4"><FiUserPlus className="w-6 h-6" /></div>
          <div><p className="text-sm text-gray-500 font-medium">New This Month</p><p className="text-2xl font-bold text-gray-800">{newClients}</p></div>
        </div>
      </div>

      {/* Summary Cards Row 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center">
          <div className="bg-yellow-100 text-yellow-600 p-3 rounded-full mr-4"><FiFileText className="w-6 h-6" /></div>
          <div><p className="text-sm text-gray-500 font-medium">GST Due This Month</p><p className="text-2xl font-bold text-gray-800">{kpiData.gstDueThisMonth}</p></div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center">
          <div className="bg-indigo-100 text-indigo-600 p-3 rounded-full mr-4"><FiFileText className="w-6 h-6" /></div>
          <div><p className="text-sm text-gray-500 font-medium">ITR Due This Month</p><p className="text-2xl font-bold text-gray-800">{kpiData.itrDueThisMonth}</p></div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center">
          <div className="bg-orange-100 text-orange-600 p-3 rounded-full mr-4"><FiFile className="w-6 h-6" /></div>
          <div><p className="text-sm text-gray-500 font-medium">Pending Documents</p><p className="text-2xl font-bold text-gray-800">{kpiData.documentsPending}</p></div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center">
          <div className="bg-red-100 text-red-600 p-3 rounded-full mr-4"><FiDollarSign className="w-6 h-6" /></div>
          <div><p className="text-sm text-gray-500 font-medium">Outstanding Payments</p><p className="text-2xl font-bold text-gray-800">₹{kpiData.outstandingInvoices.toLocaleString()}</p></div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center space-x-4 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search clients..." className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
          </div>
          <button onClick={() => setIsFilterOpen(true)} className="p-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 flex items-center transition-colors">
            <FiFilter className="mr-2" /> Filters
          </button>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium flex items-center transition-colors shadow-sm"
        >
          <FiPlus className="mr-2" /> Add Client
        </button>
      </div>

      <DataTable columns={columns} data={clientsData} />

      {/* Filter Drawer */}
      <FilterDrawer 
        isOpen={isFilterOpen} 
        onClose={() => setIsFilterOpen(false)} 
        onApply={() => setIsFilterOpen(false)}
        onReset={() => setIsFilterOpen(false)}
      />

      {/* Add Client Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Client" fullScreen={true}>
        <div className="flex flex-col h-full">
          <form className="space-y-6 flex-1 overflow-y-auto pr-2">
            
            {/* Basic Information */}
            <div>
              <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Basic Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Client ID</label>
                  <input type="text" value="Auto Generated" disabled className="w-full border border-gray-300 bg-gray-100 rounded-lg p-2 text-gray-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Client Type <span className="text-red-500">*</span></label>
                  <select className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
                    <option>Individual</option>
                    <option>Proprietorship</option>
                    <option>Partnership</option>
                    <option>LLP</option>
                    <option>Company</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Client Name <span className="text-red-500">*</span></label>
                  <input type="text" placeholder="e.g. Ramesh Kumar" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Business Name <span className="text-red-500">*</span></label>
                  <input type="text" placeholder="e.g. ABC Textiles Pvt Ltd" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
              </div>
            </div>

            {/* Tax Information */}
            <div>
              <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Tax Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">PAN Number <span className="text-red-500">*</span></label>
                  <input type="text" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500 uppercase" maxLength="10" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">GSTIN Number</label>
                  <input type="text" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500 uppercase" maxLength="15" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">TAN Number</label>
                  <input type="text" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500 uppercase" maxLength="10" />
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Contact Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number <span className="text-red-500">*</span></label>
                  <input type="tel" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Alternate Mobile</label>
                  <input type="tel" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email <span className="text-red-500">*</span></label>
                  <input type="email" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
              </div>
            </div>

            {/* Address Information */}
            <div>
              <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Address Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address <span className="text-red-500">*</span></label>
                  <textarea rows="2" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500"></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City <span className="text-red-500">*</span></label>
                  <input type="text" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State <span className="text-red-500">*</span></label>
                  <input type="text" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pincode <span className="text-red-500">*</span></label>
                  <input type="text" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
              </div>
            </div>

            {/* Service Details */}
            <div>
              <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Service Details</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                  <span className="text-sm text-gray-700">GST Filing</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                  <span className="text-sm text-gray-700">ITR Filing</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                  <span className="text-sm text-gray-700">TDS Filing</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                  <span className="text-sm text-gray-700">Audit</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                  <span className="text-sm text-gray-700">Bookkeeping</span>
                </label>
              </div>
            </div>
          
            {/* Assignment Information */}
            <div>
              <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Assignment, Billing & Status</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Manager</label>
                  <select className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
                    <option>Ravi Kumar</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Staff</label>
                  <select className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
                    <option>Priya Sharma</option>
                    <option>Arun Kumar</option>
                    <option>Meena Devi</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Billing Status</label>
                  <select className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
                    <option>Paid</option>
                    <option>Pending</option>
                    <option>Partial</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Outstanding Amount</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
                    <input type="number" placeholder="0" className="w-full pl-8 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Client Status</label>
                  <select className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
                    <option>Active</option>
                    <option>Inactive</option>
                    <option>On Hold</option>
                  </select>
                </div>
              </div>
            </div>

          </form>
          
          {/* Modal Footer */}
          <div className="pt-4 mt-auto flex justify-end space-x-3 border-t bg-white">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors">Cancel</button>
            <button type="button" onClick={() => { setIsModalOpen(false); toast.success("Client saved successfully!"); }} className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-sm">Save Client</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ClientManagement;
