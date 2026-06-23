import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { 
  clientsData, complianceGstData, complianceItrData, complianceTdsData,
  invoicesData, paymentsData, documentsData, recentActivitiesData
} from '../data/mockData';
import StatusBadge from '../components/StatusBadge';
import DataTable from '../components/DataTable';
import { FiArrowLeft, FiEdit2, FiUploadCloud, FiDownload, FiEye, FiPlus, FiFileText } from 'react-icons/fi';

const ClientProfile = () => {
  const { id } = useParams();
  
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Overview');

  const client = clientsData.find(c => c.id === id);

  if (!client) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <h2 className="text-xl font-bold text-gray-800">Client Not Found</h2>
        <button onClick={() => navigate('/clients')} className="mt-4 text-primary-600 hover:underline">Back to Clients</button>
      </div>
    );
  }

  // Filter related data
  const clientGst = complianceGstData.filter(f => f.clientName === client.businessName);
  const clientItr = complianceItrData.filter(f => f.clientName === client.name || f.clientName === client.businessName);
  const clientTds = complianceTdsData.filter(f => f.clientName === client.businessName);
  const clientInvoices = invoicesData.filter(i => i.clientName === client.businessName);
  const clientPayments = paymentsData.filter(p => p.clientName === client.businessName);
  const clientDocs = documentsData.filter(d => d.clientName === client.businessName);
  const clientActivities = recentActivitiesData.filter(a => a.clientName === client.businessName || a.clientName === client.name);

  const tabs = [
    'Overview', 
    'PAN / GST / TAN Details', 
    'Filing History', 
    'Document Repository', 
    'Compliance Status', 
    'Billing History', 
    'Activity Timeline'
  ];

  const docsColumns = [
    { header: 'Document Type', accessor: 'documentType' },
    { header: 'File Name', render: (row) => <span className="font-medium text-primary-600">{row.fileName}</span> },
    { header: 'Uploaded By', accessor: 'uploadedBy' },
    { header: 'Upload Date', accessor: 'uploadedDate' },
    { header: 'Verification', render: (row) => <StatusBadge status={row.verificationStatus} /> },
    { header: 'Actions', render: () => (
      <div className="flex space-x-3 text-gray-400">
        <button onClick={() => toast.success("Viewing document")} className="hover:text-primary-600"><FiEye className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Document downloaded")} className="hover:text-primary-600"><FiDownload className="w-4 h-4" /></button>
      </div>
    )}
  ];

  const filingsColumns = [
    { header: 'Filing Type', accessor: 'returnType' },
    { header: 'Period/Year', render: (row) => row.filingPeriod || row.assessmentYear || row.quarter },
    { header: 'Due Date', accessor: 'dueDate' },
    { header: 'Filing Date', accessor: 'filingDate' },
    { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
  ];

  const invoicesColumns = [
    { header: 'Invoice Number', accessor: 'invoiceNo' },
    { header: 'Service Type', accessor: 'serviceType' },
    { header: 'Amount', render: (row) => `₹${row.amount}` },
    { header: 'GST', render: (row) => `₹${row.gstAmount}` },
    { header: 'Total Amount', render: (row) => `₹${row.totalAmount}` },
    { header: 'Status', render: (row) => <StatusBadge status={row.paymentStatus} /> },
  ];

  const activitiesColumns = [
    { header: 'Date & Time', accessor: 'dateTime' },
    { header: 'Activity', accessor: 'activity' },
    { header: 'User', accessor: 'user' },
    { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center space-x-4">
          <button onClick={() => navigate('/clients')} className="p-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
            <FiArrowLeft className="w-5 h-5" />
          </button>
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold text-xl">
            {client.businessName.charAt(0)}
          </div>
          <div>
            <div className="flex items-center space-x-3">
              <h1 className="text-2xl font-bold text-gray-800">{client.businessName}</h1>
              <StatusBadge status={client.status} />
            </div>
            <p className="text-sm text-gray-500 mt-1">{client.name} • {client.businessType}</p>
          </div>
        </div>
        <div className="flex space-x-3">
          <button onClick={() => toast.success("Edit profile mode activated")} className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg font-medium flex items-center transition-colors shadow-sm">
            <FiEdit2 className="mr-2" /> Edit Profile
          </button>
          <button onClick={() => toast.success("Add filing form opened")} className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium flex items-center transition-colors shadow-sm">
            <FiFileText className="mr-2" /> Add Filing
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto flex border-b custom-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`whitespace-nowrap px-6 py-4 text-sm font-medium transition-colors ${
              activeTab === tab 
                ? 'border-b-2 border-primary-600 text-primary-600 bg-primary-50/50' 
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {activeTab === 'Overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">Basic Information</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Client ID</span><span className="font-medium text-gray-900">{client.id}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Client Name</span><span className="font-medium text-gray-900">{client.name}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Business Name</span><span className="font-medium text-gray-900">{client.businessName}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Business Type</span><span className="font-medium text-gray-900">{client.businessType}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Mobile</span><span className="font-medium text-gray-900">{client.mobile}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Email</span><span className="font-medium text-gray-900">{client.email}</span></div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">Assignment Info</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Manager</span><span className="font-medium text-gray-900">{client.assignedManager}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Staff</span><span className="font-medium text-gray-900">{client.assignedStaff}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Compliance Status</span><StatusBadge status={client.complianceStatus} /></div>
                <div className="flex justify-between"><span className="text-gray-500">Billing Status</span><StatusBadge status={client.billingStatus} /></div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'PAN / GST / TAN Details' && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 max-w-2xl">
            <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">Tax Registration Details</h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-center"><span className="text-gray-500">PAN Number</span><span className="font-mono text-lg font-bold text-gray-900 uppercase">{client.pan}</span></div>
              <div className="flex justify-between items-center"><span className="text-gray-500">GSTIN</span><span className="font-mono text-lg font-bold text-gray-900 uppercase">{client.gstin || 'Not Registered'}</span></div>
              <div className="flex justify-between items-center"><span className="text-gray-500">TAN Number</span><span className="font-mono text-lg font-bold text-gray-900 uppercase">{client.tan || 'Not Applicable'}</span></div>
            </div>
          </div>
        )}

        {activeTab === 'Filing History' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-0 overflow-hidden">
              <div className="p-4 border-b bg-gray-50"><h3 className="font-bold text-gray-800">GST Filings</h3></div>
              <DataTable columns={filingsColumns} data={clientGst} />
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-0 overflow-hidden">
              <div className="p-4 border-b bg-gray-50"><h3 className="font-bold text-gray-800">ITR Filings</h3></div>
              <DataTable columns={filingsColumns} data={clientItr} />
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-0 overflow-hidden">
              <div className="p-4 border-b bg-gray-50"><h3 className="font-bold text-gray-800">TDS Filings</h3></div>
              <DataTable columns={filingsColumns} data={clientTds} />
            </div>
          </div>
        )}

        {activeTab === 'Document Repository' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800">Client Documents</h3>
              <button onClick={() => toast.success("Upload document modal opened")} className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors">
                <FiUploadCloud className="mr-2" /> Upload Document
              </button>
            </div>
            <DataTable columns={docsColumns} data={clientDocs} />
          </div>
        )}

        {activeTab === 'Compliance Status' && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
            <p className="text-gray-500">Overall Compliance Status: <StatusBadge status={client.complianceStatus} /></p>
            <p className="mt-4 text-sm text-gray-400">Detailed compliance tracking metrics will be shown here.</p>
          </div>
        )}

        {activeTab === 'Billing History' && (
          <div className="space-y-6">
             <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-0 overflow-hidden">
              <div className="p-4 border-b bg-gray-50 flex justify-between">
                <h3 className="font-bold text-gray-800">Invoices</h3>
                <button onClick={() => toast.success("Generate invoice form opened")} className="text-primary-600 text-sm font-medium flex items-center">Generate Invoice</button>
              </div>
              <DataTable columns={invoicesColumns} data={clientInvoices} />
            </div>
          </div>
        )}

        {activeTab === 'Activity Timeline' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-0 overflow-hidden">
             <div className="p-4 border-b bg-gray-50">
              <h3 className="font-bold text-gray-800">Recent Activities</h3>
            </div>
            <DataTable columns={activitiesColumns} data={clientActivities} />
          </div>
        )}
      </div>

    </div>
  );
};

export default ClientProfile;