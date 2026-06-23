import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { 
  documentsData, documentKpiData, documentChecklistData, documentFolderData, 
  documentAnalyticsData, documentAlertsData, documentAuditTrailData 
} from '../data/mockData';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import { 
  FiUploadCloud, FiSearch, FiDownload, FiTrash2, FiEye, FiCheckCircle, FiXCircle, 
  FiPlus, FiFilter, FiFolder, FiList, FiAlertTriangle, FiClock, FiFileText, FiRefreshCw,
  FiChevronDown, FiChevronRight, FiShare2
} from 'react-icons/fi';
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Documents = () => {
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'folder'
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen

  ] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [expandedFolders, setExpandedFolders] = useState({});
  const [activeCategory, setActiveCategory] = useState('All');

  const [selectedCompany, setSelectedCompany] = useState('All');

  const currentDate = new Date('2026-06-16');
  

  // KPI Cards Configuration
  const kpiCards = [
    { title: 'Total Documents', value: documentKpiData.total, colorClass: 'border-l-blue-500' },
    { title: 'Pending Verification', value: documentKpiData.pendingVerification, colorClass: 'border-l-yellow-500' },
    { title: 'Approved', value: documentKpiData.approved, colorClass: 'border-l-green-500' },
    { title: 'Rejected', value: documentKpiData.rejected, colorClass: 'border-l-red-500' },
    { title: 'Expired', value: documentKpiData.expired, colorClass: 'border-l-gray-600' },
    { title: 'Expiring Soon', value: documentKpiData.expiringSoon, colorClass: 'border-l-orange-500' },
    { title: 'Missing Documents', value: documentKpiData.missing, colorClass: 'border-l-pink-500' },
    { title: 'Storage Used', value: documentKpiData.storage, colorClass: 'border-l-indigo-500' }
  ];

  // Helper for Expiry Status
  const getExpiryStatus = (expiryDate) => {
    if (!expiryDate || expiryDate === '-') return { status: 'Active', color: 'text-gray-500' };
    const expiry = new Date(expiryDate);
    const diffTime = expiry - currentDate;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return { status: `Expired (${Math.abs(diffDays)}d ago)`, color: 'text-red-600 font-bold bg-red-50 px-2 py-0.5 rounded' };
    if (diffDays <= 7) return { status: `Expiring in ${diffDays}d`, color: 'text-orange-600 font-bold bg-orange-50 px-2 py-0.5 rounded' };
    if (diffDays <= 30) return { status: `Expiring in ${diffDays}d`, color: 'text-yellow-600 font-bold' };
    return { status: expiryDate, color: 'text-gray-700' };
  };

  const handleView = (doc) => {
    setSelectedDocument(doc);
    setIsViewModalOpen(true);
  };

  const toggleFolder = (clientName) => {
    setExpandedFolders(prev => ({ ...prev, [clientName]: !prev[clientName] }));
  };

  // DataTable Columns
  const listColumns = [
    { header: 'Doc ID', accessor: 'id' },
    { header: 'Client', accessor: 'clientName' },
    { header: 'Category', render: (row) => <span className="text-xs font-semibold text-gray-500">{row.documentCategory}</span> },
    { header: 'File Name', render: (row) => (
      <div>
        <p className="font-medium text-primary-600 hover:underline cursor-pointer" onClick={() => handleView(row)}>{row.fileName}</p>
        <p className="text-[10px] text-gray-400">{row.fileSize} • {row.version}</p>
      </div>
    )},
    { header: 'Uploaded By', render: (row) => (
      <div>
        <p className="text-sm">{row.uploadedBy}</p>
        <p className="text-[10px] text-gray-400">{row.uploadedDate}</p>
      </div>
    )},
    { header: 'Expiry Date', render: (row) => {
        const exp = getExpiryStatus(row.expiryDate);
        return <span className={`text-xs ${exp.color}`}>{exp.status}</span>;
    }},
    { header: 'Verification', render: (row) => <StatusBadge status={row.verificationStatus} /> },
    { header: 'Approval', render: (row) => <StatusBadge status={row.approvalStatus} /> },
    { header: 'Actions', render: (row) => (
      <div className="flex space-x-2 text-gray-400">
        <button onClick={() => handleView(row)} className="hover:text-primary-600 transition-colors" title="View"><FiEye className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Document downloaded")} className="hover:text-primary-600 transition-colors" title="Download"><FiDownload className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Document approved/verified")} className="hover:text-green-600 transition-colors" title="Approve/Verify"><FiCheckCircle className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Document rejected")} className="hover:text-red-600 transition-colors" title="Reject"><FiXCircle className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Document deleted")} className="hover:text-red-500 transition-colors" title="Delete"><FiTrash2 className="w-4 h-4" /></button>
      </div>
    )}
  ];

  // Recharts Colors
  const COLORS = ['#0ea5e9', '#22c55e', '#eab308', '#f97316', '#a855f7', '#ef4444'];

  const renderFilterPanel = () => {
    if (!isFilterOpen) return null;
    return (
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 mb-6">
        <h3 className="text-sm font-semibold text-gray-800 mb-4 flex items-center">
          <FiFilter className="mr-2" /> Advanced Filters
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Company</label>
            <select 
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 text-sm outline-none bg-white"
            >
              <option value="All">All Companies</option>
              <option value="ABC Textiles Pvt Ltd">ABC Textiles Pvt Ltd</option>
              <option value="Green Traders">Green Traders</option>
              <option value="Sri Murugan Stores">Sri Murugan Stores</option>
              <option value="RK Constructions">RK Constructions</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-gray-100">
          <button onClick={() => toast.success("Filters reset")} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg">Reset Filters</button>
          <button onClick={() => toast.success("Filters applied")} className="px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-lg shadow-sm">Apply Filters</button>
        </div>
      </div>
    );
  };

  const renderFolderView = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden w-full p-4">
      <h3 className="font-semibold text-gray-800 mb-4 border-b pb-2">Client Document Folders</h3>
      <div className="space-y-2">
        {documentFolderData.map((client, idx) => (
          <div key={idx} className="border border-gray-100 rounded-lg">
            <div 
              className="flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 cursor-pointer rounded-lg transition-colors"
              onClick={() => toggleFolder(client.clientName)}
            >
              <div className="flex items-center font-medium text-gray-800">
                {expandedFolders[client.clientName] ? <FiChevronDown className="mr-2" /> : <FiChevronRight className="mr-2" />}
                <FiFolder className="mr-2 text-yellow-500 fill-yellow-100" />
                {client.clientName}
              </div>
              <span className="text-xs bg-white border px-2 py-1 rounded-full text-gray-500">{client.folders.reduce((acc, curr) => acc + curr.count, 0)} Files</span>
            </div>
            {expandedFolders[client.clientName] && (
              <div className="pl-10 p-3 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 border-t border-gray-100">
                {client.folders.map((folder, fIdx) => (
                  <div key={fIdx} className="p-3 border border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-sm cursor-pointer flex flex-col items-center text-center transition-all">
                    <FiFolder className="w-8 h-8 text-blue-400 fill-blue-50 mb-2" />
                    <span className="text-sm font-medium text-gray-700 line-clamp-1" title={folder.name}>{folder.name}</span>
                    <span className="text-xs text-gray-400 mt-1">{folder.count} files</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const filteredDocuments = documentsData.filter(doc => {
    const categoryMatch = activeCategory === 'All' || doc.documentCategory === activeCategory;
    const companyMatch = selectedCompany === 'All' || doc.clientName === selectedCompany;
    return categoryMatch && companyMatch;
  });

  return (
    <div className="space-y-6 w-full pb-10">
      
      {/* HEADER */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center"><FiUploadCloud className="mr-3 text-primary-600"/> Document Vault</h2>
          <p className="text-sm text-gray-500 mt-1">Securely manage, verify, approve, track, and store all client documents in a centralized repository.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={() => setIsAddModalOpen(true)} className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <FiPlus className="mr-2" /> Upload Document
          </button>
          <button onClick={() => toast.success("PDF Exported")} className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-3 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <FiDownload className="mr-2" /> Export PDF
          </button>
          <button onClick={() => toast.success("Excel Exported")} className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-3 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <FiDownload className="mr-2" /> Export Excel
          </button>
          <button onClick={() => toast.success("Report downloaded")} className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-3 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <FiFileText className="mr-2" /> Report
          </button>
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

      <div className="flex flex-col md:flex-row gap-4 items-center w-full justify-start">
        <div className="relative w-full md:w-96">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
          <input type="text" placeholder="Search documents..." className="bg-white pl-10 pr-4 py-3 w-full border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 outline-none shadow-sm transition-all" />
        </div>
        <div className="relative w-full md:w-72 mt-2 md:mt-0">
          <label className="absolute -top-2 left-3 bg-white px-1 text-[10px] font-bold text-primary-600 uppercase tracking-wider z-10 rounded">Switch Workspace</label>
          <select 
            value={selectedCompany}
            onChange={(e) => setSelectedCompany(e.target.value)}
            className="bg-white w-full border border-gray-200 rounded-xl p-3 text-sm outline-none font-semibold text-gray-800 appearance-none relative z-0 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 cursor-pointer shadow-sm hover:border-gray-300 transition-all"
          >
            <option value="All">All Companies</option>
            <option value="ABC Textiles Pvt Ltd">ABC Textiles Pvt Ltd</option>
            <option value="Green Traders">Green Traders</option>
            <option value="Sri Murugan Stores">Sri Murugan Stores</option>
            <option value="RK Constructions">RK Constructions</option>
          </select>
          <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10" />
        </div>
      </div>

      {/* CATEGORY TABS (MOCK) */}
      <div className="flex space-x-2 overflow-x-auto custom-scrollbar pb-2">
        {['All', 'PAN Documents', 'GST Documents', 'ITR Documents', 'TDS Documents', 'Audit Documents', 'Bank Statements', 'KYC Documents'].map((cat, idx) => (
          <button 
            key={idx} 
            onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium border ${activeCategory === cat ? 'bg-gray-800 text-white border-gray-800 shadow-sm' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}>
            {cat}
          </button>
        ))}
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* LEFT COLUMN - LIST/FOLDER VIEW */}
        <div className="lg:col-span-3 space-y-6">
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden w-full">
            <DataTable columns={listColumns} data={filteredDocuments} />
          </div>

          {/* ANALYTICS CHARTS MOVED HERE TO FILL SPACE */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-800 mb-4">Documents by Category</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={documentAnalyticsData.byCategory} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                      {documentAnalyticsData.byCategory.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-800 mb-4">Monthly Upload Trend</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={documentAnalyticsData.monthlyUploads}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Line type="monotone" dataKey="uploads" stroke="#0ea5e9" strokeWidth={3} dot={{r:4}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-800 mb-4">Verification Status</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={documentAnalyticsData.verificationStatus}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip cursor={{fill: '#f3f4f6'}} />
                    <Bar dataKey="value" fill="#8b5cf6" radius={[4, 4, 0, 0]}>
                      {documentAnalyticsData.verificationStatus.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.name === 'Verified' ? '#22c55e' : entry.name === 'Pending' ? '#eab308' : '#ef4444'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* AUDIT TRAIL */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center"><FiClock className="mr-2 text-gray-400" /> Document Audit Trail</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 border-y border-gray-100">
                    <th className="p-3 font-medium">Log ID</th>
                    <th className="p-3 font-medium">Document Name</th>
                    <th className="p-3 font-medium">Action</th>
                    <th className="p-3 font-medium">User</th>
                    <th className="p-3 font-medium">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {documentAuditTrailData.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50">
                      <td className="p-3 text-gray-500">{log.id}</td>
                      <td className="p-3 font-medium text-gray-800">{log.documentName}</td>
                      <td className="p-3">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${log.action === 'Approved' || log.action === 'Verified' ? 'bg-green-100 text-green-700' : log.action === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>{log.action}</span>
                      </td>
                      <td className="p-3">{log.user}</td>
                      <td className="p-3 text-gray-500">{log.timestamp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN - ALERTS & CHECKLIST */}
        <div className="lg:col-span-1 space-y-6">
          
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center pb-2 border-b"><FiAlertTriangle className="mr-2 text-orange-500" /> Document Alerts</h3>
            <div className="space-y-4">
              {documentAlertsData.map(alert => (
                <div key={alert.id} className="p-3 rounded-lg border bg-orange-50 border-orange-100">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-orange-100 text-orange-800">{alert.type}</span>
                    <span className="text-[10px] text-gray-500">{alert.time}</span>
                  </div>
                  <p className="text-sm text-gray-700 mt-1">{alert.message}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 sticky top-6">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center pb-2 border-b"><FiCheckCircle className="mr-2 text-green-500" /> Client Checklist</h3>
            <div className="mb-4">
              <select className="w-full border border-gray-300 rounded-lg p-2 text-sm outline-none bg-white font-medium text-gray-700">
                <option>ABC Textiles Pvt Ltd</option>
                <option>Green Traders</option>
              </select>
            </div>
            
            {documentChecklistData[0] && (
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700">Completion Status</span>
                  <span className="font-bold text-primary-600">{documentChecklistData[0].completion}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
                  <div className="bg-primary-600 h-2.5 rounded-full" style={{ width: `${documentChecklistData[0].completion}%` }}></div>
                </div>
                <ul className="space-y-2">
                  {documentChecklistData[0].documents.map((doc, idx) => (
                    <li key={idx} className="flex items-center justify-between text-sm p-2 rounded hover:bg-gray-50">
                      <div className="flex items-center">
                        {doc.status === 'Received' ? <FiCheckCircle className="text-green-500 mr-2" /> : <FiXCircle className="text-red-500 mr-2" />}
                        <span className={doc.status === 'Received' ? 'text-gray-700' : 'text-gray-500'}>{doc.name}</span>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${doc.status === 'Received' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{doc.status}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* VIEW MODAL */}
      <Modal isOpen={isViewModalOpen} onClose={() => setIsViewModalOpen(false)} title="Document Details" fullScreen={false}>
        {selectedDocument && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4">
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-semibold text-gray-800 border-b pb-2 mb-3">Basic Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><p className="text-gray-500 text-xs">Client Name</p><p className="font-medium text-gray-800">{selectedDocument.clientName}</p></div>
                  <div><p className="text-gray-500 text-xs">Client Type</p><p className="font-medium text-gray-800">{selectedDocument.clientType}</p></div>
                  <div><p className="text-gray-500 text-xs">Document Category</p><p className="font-medium text-gray-800">{selectedDocument.documentCategory}</p></div>
                  <div><p className="text-gray-500 text-xs">Document Type</p><p className="font-medium text-gray-800">{selectedDocument.documentType}</p></div>
                  <div><p className="text-gray-500 text-xs">Uploaded Date</p><p className="font-medium text-gray-800">{selectedDocument.uploadedDate}</p></div>
                  <div><p className="text-gray-500 text-xs">Uploaded By</p><p className="font-medium text-gray-800">{selectedDocument.uploadedBy}</p></div>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-800 border-b pb-2 mb-3">Document Specifics</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><p className="text-gray-500 text-xs">File Name</p><p className="font-medium text-blue-600 cursor-pointer hover:underline">{selectedDocument.fileName}</p></div>
                  <div><p className="text-gray-500 text-xs">File Size</p><p className="font-medium text-gray-800">{selectedDocument.fileSize}</p></div>
                  <div><p className="text-gray-500 text-xs">Current Version</p><p className="font-medium text-gray-800 bg-gray-100 px-2 py-0.5 rounded inline-block">{selectedDocument.version}</p></div>
                  <div><p className="text-gray-500 text-xs">Expiry Date</p><p className="font-bold text-red-600">{selectedDocument.expiryDate}</p></div>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-800 border-b pb-2 mb-3">Status & Remarks</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><p className="text-gray-500 text-xs mb-1">Verification Status</p><StatusBadge status={selectedDocument.verificationStatus} /></div>
                  <div><p className="text-gray-500 text-xs mb-1">Approval Status</p><StatusBadge status={selectedDocument.approvalStatus} /></div>
                  <div className="col-span-2"><p className="text-gray-500 text-xs">Notes</p><p className="font-medium text-gray-800 italic bg-gray-50 p-2 rounded border mt-1">"{selectedDocument.notes}"</p></div>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-800 border-b pb-2 mb-3">Version History</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm p-2 bg-gray-50 border rounded">
                    <div><span className="font-bold text-gray-700">{selectedDocument.version}</span> <span className="text-gray-500 ml-2">Latest</span></div>
                    <span className="text-gray-400 text-xs">{selectedDocument.lastUpdated}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm p-2 border border-transparent hover:bg-gray-50 rounded cursor-pointer">
                    <div><span className="font-medium text-gray-600">v1.0</span></div>
                    <span className="text-gray-400 text-xs">{selectedDocument.uploadedDate}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 h-96 flex flex-col items-center justify-center relative overflow-hidden">
                <FiFileText className="w-16 h-16 text-gray-300 mb-2" />
                <span className="text-gray-500 font-medium">Document Preview Area</span>
                <span className="text-gray-400 text-xs">PDF / Image Viewer Placeholder</span>
                <div className="absolute top-2 right-2 flex space-x-2">
                  <button onClick={() => toast.success("Downloading document...")} className="p-2 bg-white rounded shadow-sm text-gray-600 hover:text-primary-600" title="Download"><FiDownload /></button>
                  <button onClick={() => toast.success("Share link generated")} className="p-2 bg-white rounded shadow-sm text-gray-600 hover:text-primary-600" title="Share"><FiShare2 /></button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => toast.success("Document approved")} className="py-2 bg-green-50 text-green-700 border border-green-200 rounded font-medium hover:bg-green-100 flex items-center justify-center"><FiCheckCircle className="mr-2"/> Approve</button>
                <button onClick={() => toast.success("Document rejected")} className="py-2 bg-red-50 text-red-700 border border-red-200 rounded font-medium hover:bg-red-100 flex items-center justify-center"><FiXCircle className="mr-2"/> Reject</button>
                <button onClick={() => toast.success("Re-upload requested")} className="col-span-2 py-2 bg-white text-gray-700 border border-gray-300 rounded font-medium hover:bg-gray-50 flex items-center justify-center"><FiRefreshCw className="mr-2"/> Request Re-upload</button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* UPLOAD MODAL */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Upload New Document">
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Client Name <span className="text-red-500">*</span></label>
              <select className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500 outline-none bg-white"><option>Select Client</option><option>ABC Textiles</option></select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Document Category <span className="text-red-500">*</span></label>
              <select className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500 outline-none bg-white">
                <option>PAN</option><option>GST</option><option>ITR</option><option>Bank</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Document Type <span className="text-red-500">*</span></label>
              <input type="text" className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500 outline-none" placeholder="e.g. Bank Statement" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">File Upload <span className="text-red-500">*</span></label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-500 hover:bg-primary-50 transition-colors cursor-pointer">
                <FiUploadCloud className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-800 text-sm font-medium">Drag and drop or click to select</p>
                <p className="text-gray-400 text-xs mt-1">PDF, JPG, PNG (Max 10MB)</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
              <input type="date" className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Staff</label>
              <select className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500 outline-none bg-white"><option>Priya Sharma</option></select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description / Remarks</label>
              <textarea rows="2" className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500 outline-none" placeholder="Add any internal remarks..."></textarea>
            </div>
          </div>
          <div className="flex justify-end pt-4 border-t space-x-2">
            <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50">Cancel</button>
            <button type="button" onClick={() => { setIsAddModalOpen(false); toast.success("Document uploaded successfully!"); }} className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 shadow-sm">Upload Document</button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

export default Documents;
