import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { 
  complianceGstData, complianceItrData, complianceTdsData, complianceAuditData,
  complianceRocData, compliancePfEsiData, complianceProfTaxData, complianceNoticesData,
  complianceAlertsData
} from '../data/mockData';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import { 
  FiDownload, FiSearch, FiFilter, FiFileText, FiEdit2, FiEye, FiPlus, 
  FiUpload, FiCheckCircle, FiTrash2, FiAlertCircle, FiAlertTriangle, FiRefreshCcw
} from 'react-icons/fi';

const Compliance = () => {
  const [activeTab, setActiveTab] = useState('GST');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState('GST');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const tabs = ['GST', 'ITR', 'TDS', 'Audit'];

  const actionButtons = () => (
    <div className="flex space-x-3 text-gray-400">
      <button onClick={() => toast.success("Viewing details")} className="hover:text-primary-600 transition-colors" title="View Details"><FiEye className="w-4 h-4" /></button>
      <button onClick={() => toast.success("Edit entry")} className="hover:text-primary-600 transition-colors" title="Edit"><FiEdit2 className="w-4 h-4" /></button>
      <button onClick={() => toast.success("Upload proof modal opened")} className="hover:text-primary-600 transition-colors" title="Upload Proof"><FiUpload className="w-4 h-4" /></button>
      <button onClick={() => toast.success("Marked as filed")} className="hover:text-green-600 transition-colors" title="Mark as Filed"><FiCheckCircle className="w-4 h-4" /></button>
      <button onClick={() => toast.success("Receipt downloaded")} className="hover:text-primary-600 transition-colors" title="Download Receipt"><FiDownload className="w-4 h-4" /></button>
      <button onClick={() => toast.success("Entry deleted")} className="hover:text-red-600 transition-colors" title="Delete"><FiTrash2 className="w-4 h-4" /></button>
    </div>
  );

  const renderAlerts = () => null;

  const renderFilterPanel = () => {
    if (!isFilterOpen) return null;
    return (
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 mb-6">
        <h3 className="text-sm font-semibold text-gray-800 mb-4 flex items-center">
          <FiFilter className="mr-2" /> Advanced Filters
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Client Name</label>
            <input type="text" placeholder="Search client..." className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Compliance Type</label>
            <select className="w-full border border-gray-300 rounded-lg p-2 text-sm bg-white focus:ring-2 focus:ring-primary-500 outline-none">
              <option>All Types</option>
              {tabs.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Return/Form Type</label>
            <input type="text" placeholder="e.g. GSTR-3B" className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Financial Year</label>
            <select className="w-full border border-gray-300 rounded-lg p-2 text-sm bg-white focus:ring-2 focus:ring-primary-500 outline-none">
              <option>2024-25</option>
              <option>2023-24</option>
              <option>2022-23</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Filing Period</label>
            <input type="text" placeholder="e.g. May 2024" className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Due Date From</label>
            <input type="date" className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Due Date To</label>
            <input type="date" className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Status</label>
            <select className="w-full border border-gray-300 rounded-lg p-2 text-sm bg-white focus:ring-2 focus:ring-primary-500 outline-none">
              <option>All Status</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Filed</option>
              <option>Overdue</option>
              <option>Not Applicable</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Assigned Staff</label>
            <select className="w-full border border-gray-300 rounded-lg p-2 text-sm bg-white focus:ring-2 focus:ring-primary-500 outline-none">
              <option>All Staff</option>
              <option>Priya Sharma</option>
              <option>Arun Kumar</option>
              <option>Meena Devi</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-gray-100">
          <button onClick={() => toast.success("Filters reset")} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">Reset Filters</button>
          <button onClick={() => toast.success("Filters applied")} className="px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-lg shadow-sm transition-colors">Apply Filters</button>
        </div>
      </div>
    );
  };

  const renderTableControls = (searchPlaceholder) => (
    <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-100 shadow-sm mb-6">
      <div className="relative w-64">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="text" placeholder={searchPlaceholder} className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
      </div>
      <button 
        onClick={() => setIsFilterOpen(!isFilterOpen)} 
        className={`flex items-center text-sm font-medium px-4 py-2 border rounded-lg transition-colors ${isFilterOpen ? 'bg-primary-50 text-primary-700 border-primary-200' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'}`}
      >
        <FiFilter className="mr-2" /> Filters
      </button>
    </div>
  );

  const SummaryCards = ({ cards }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
      {cards.map((card, idx) => (
        <div key={idx} className={`bg-white p-4 rounded-xl border border-gray-100 shadow-sm border-l-4 ${card.colorClass}`}>
          <p className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-1">{card.title}</p>
          <p className="text-2xl font-bold text-gray-800">{card.value}</p>
        </div>
      ))}
    </div>
  );

  const renderGST = () => {
    const cards = [
      { title: 'GSTR-1 Pending', value: '45', colorClass: 'border-l-blue-500' },
      { title: 'GSTR-3B Pending', value: '12', colorClass: 'border-l-yellow-500' },
      { title: 'GSTR-9 Pending', value: '3', colorClass: 'border-l-purple-500' },
      { title: 'Filed Returns', value: '128', colorClass: 'border-l-green-500' },
      { title: 'Overdue Returns', value: '5', colorClass: 'border-l-red-500' },
      { title: 'Upcoming Due', value: '15', colorClass: 'border-l-indigo-500' }
    ];
    const columns = [
      { header: 'Client Name', accessor: 'clientName' },
      { header: 'GSTIN', render: (row) => <span className="font-mono text-xs">{row.gstin}</span> },
      { header: 'Return Type', render: (row) => <span className="font-semibold text-gray-700">{row.returnType}</span> },
      { header: 'Filing Period', accessor: 'filingPeriod' },
      { header: 'Due Date', accessor: 'dueDate' },
      { header: 'Filing Date', accessor: 'filingDate' },
      { header: 'Assigned Staff', accessor: 'assignedStaff' },
      { header: 'ARN Number', accessor: 'arnNumber' },
      { header: 'Late Fee', render: (row) => row.lateFee > 0 ? <span className="text-red-600">₹{row.lateFee}</span> : '-' },
      { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
      { header: 'Action', render: actionButtons }
    ];
    return (
      <div className="space-y-4">
        <SummaryCards cards={cards} />
        {renderAlerts()}
        {renderTableControls("Search GST returns...")}
        {renderFilterPanel()}
        <DataTable columns={columns} data={complianceGstData} />
      </div>
    );
  };

  const renderITR = () => {
    const cards = [
      { title: 'ITR Pending', value: '142', colorClass: 'border-l-yellow-500' },
      { title: 'ITR Filed', value: '85', colorClass: 'border-l-green-500' },
      { title: 'ITR Overdue', value: '12', colorClass: 'border-l-red-500' },
      { title: 'Tax Audit Cases', value: '34', colorClass: 'border-l-purple-500' },
      { title: 'Refund Pending', value: '45', colorClass: 'border-l-blue-500' }
    ];
    const columns = [
      { header: 'Client Name', accessor: 'clientName' },
      { header: 'PAN', render: (row) => <span className="font-mono text-xs">{row.pan}</span> },
      { header: 'Assessment Year', accessor: 'assessmentYear' },
      { header: 'ITR Form', render: (row) => <span className="font-semibold text-gray-700">{row.returnType}</span> },
      { header: 'Due Date', accessor: 'dueDate' },
      { header: 'Filing Date', accessor: 'filingDate' },
      { header: 'Acknowledgement No', accessor: 'acknowledgementNo' },
      { header: 'Tax Payable', render: (row) => row.taxPayable > 0 ? <span className="text-red-600">₹{row.taxPayable}</span> : '-' },
      { header: 'Refund Amount', render: (row) => row.refundAmount > 0 ? <span className="text-green-600">₹{row.refundAmount}</span> : '-' },
      { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
      { header: 'Action', render: actionButtons }
    ];
    return (
      <div className="space-y-4">
        <SummaryCards cards={cards} />
        {renderAlerts()}
        {renderTableControls("Search ITR filings...")}
        {renderFilterPanel()}
        <DataTable columns={columns} data={complianceItrData} />
      </div>
    );
  };

  const renderTDS = () => {
    const cards = [
      { title: 'Returns Pending', value: '28', colorClass: 'border-l-yellow-500' },
      { title: 'TDS Paid', value: '45', colorClass: 'border-l-green-500' },
      { title: 'TDS Overdue', value: '4', colorClass: 'border-l-red-500' },
      { title: 'Form 16 Pending', value: '120', colorClass: 'border-l-purple-500' },
      { title: '26Q/24Q Pending', value: '15', colorClass: 'border-l-blue-500' }
    ];
    const columns = [
      { header: 'Client Name', accessor: 'clientName' },
      { header: 'TAN', render: (row) => <span className="font-mono text-xs">{row.tan}</span> },
      { header: 'Quarter', accessor: 'quarter' },
      { header: 'Form Type', render: (row) => <span className="font-semibold text-gray-700">{row.formType}</span> },
      { header: 'Due Date', accessor: 'dueDate' },
      { header: 'Filing Date', accessor: 'filingDate' },
      { header: 'Challan No', accessor: 'challanNumber' },
      { header: 'TDS Amount', render: (row) => `₹${row.tdsAmount}` },
      { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
      { header: 'Action', render: actionButtons }
    ];
    return (
      <div className="space-y-4">
        <SummaryCards cards={cards} />
        {renderAlerts()}
        {renderTableControls("Search TDS returns...")}
        {renderFilterPanel()}
        <DataTable columns={columns} data={complianceTdsData} />
      </div>
    );
  };

  const renderAudit = () => {
    const cards = [
      { title: 'Audit Pending', value: '35', colorClass: 'border-l-yellow-500' },
      { title: 'In Progress', value: '18', colorClass: 'border-l-blue-500' },
      { title: 'Completed', value: '42', colorClass: 'border-l-green-500' },
      { title: 'Reports Pending', value: '12', colorClass: 'border-l-purple-500' },
      { title: 'Overdue Audits', value: '2', colorClass: 'border-l-red-500' }
    ];
    const columns = [
      { header: 'Client Name', accessor: 'clientName' },
      { header: 'Audit Type', accessor: 'auditType' },
      { header: 'Financial Year', accessor: 'financialYear' },
      { header: 'Start Date', accessor: 'auditStartDate' },
      { header: 'Due Date', accessor: 'auditDueDate' },
      { header: 'Completion Date', accessor: 'completionDate' },
      { header: 'Assigned Auditor', accessor: 'auditor' },
      { header: 'Report Status', render: (row) => <span className="text-gray-600 italic">{row.reportStatus}</span> },
      { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
      { header: 'Action', render: actionButtons }
    ];
    return (
      <div className="space-y-4">
        <SummaryCards cards={cards} />
        {renderAlerts()}
        {renderTableControls("Search audits...")}
        {renderFilterPanel()}
        <DataTable columns={columns} data={complianceAuditData} />
      </div>
    );
  };

  const renderROC = () => {
    const columns = [
      { header: 'Company Name', accessor: 'companyName' },
      { header: 'CIN', render: (row) => <span className="font-mono text-xs">{row.cin}</span> },
      { header: 'Form Type', render: (row) => <span className="font-semibold text-gray-700">{row.formType}</span> },
      { header: 'Financial Year', accessor: 'financialYear' },
      { header: 'Due Date', accessor: 'dueDate' },
      { header: 'Filing Date', accessor: 'filingDate' },
      { header: 'SRN Number', accessor: 'srnNumber' },
      { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
      { header: 'Action', render: actionButtons }
    ];
    return (
      <div className="space-y-4">
        {renderAlerts()}
        {renderTableControls("Search ROC filings...")}
        {renderFilterPanel()}
        <DataTable columns={columns} data={complianceRocData} />
      </div>
    );
  };

  const renderNotices = () => {
    const columns = [
      { header: 'Client Name', accessor: 'clientName' },
      { header: 'Notice Type', render: (row) => <span className="font-semibold text-gray-700">{row.noticeType}</span> },
      { header: 'Department', accessor: 'department' },
      { header: 'Notice Date', accessor: 'noticeDate' },
      { header: 'Response Due', accessor: 'responseDueDate' },
      { header: 'Assigned Staff', accessor: 'assignedStaff' },
      { header: 'Priority', render: (row) => (
        <span className={`px-2 py-1 text-xs rounded-full ${row.priority === 'High' ? 'bg-red-100 text-red-700' : row.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
          {row.priority}
        </span>
      )},
      { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
      { header: 'Action', render: actionButtons }
    ];
    return (
      <div className="space-y-4">
        {renderAlerts()}
        {renderTableControls("Search notices...")}
        {renderFilterPanel()}
        <DataTable columns={columns} data={complianceNoticesData} />
      </div>
    );
  };

  const renderPfEsi = () => {
    const columns = [
      { header: 'Client Name', accessor: 'clientName' },
      { header: 'Registration No.', render: (row) => <span className="font-mono text-xs">{row.registrationNumber}</span> },
      { header: 'Period', accessor: 'period' },
      { header: 'Return Type', accessor: 'returnType' },
      { header: 'Due Date', accessor: 'dueDate' },
      { header: 'Amount', render: (row) => `₹${row.amount}` },
      { header: 'Assigned Staff', accessor: 'assignedStaff' },
      { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
      { header: 'Action', render: actionButtons }
    ];
    return (
      <div className="space-y-4">
        {renderAlerts()}
        {renderTableControls("Search PF/ESI...")}
        {renderFilterPanel()}
        <DataTable columns={columns} data={compliancePfEsiData} />
      </div>
    );
  };

  const renderProfTax = () => {
    const columns = [
      { header: 'Client Name', accessor: 'clientName' },
      { header: 'Registration No.', render: (row) => <span className="font-mono text-xs">{row.registrationNumber}</span> },
      { header: 'Period', accessor: 'period' },
      { header: 'Return Type', accessor: 'returnType' },
      { header: 'Due Date', accessor: 'dueDate' },
      { header: 'Amount', render: (row) => `₹${row.amount}` },
      { header: 'Assigned Staff', accessor: 'assignedStaff' },
      { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
      { header: 'Action', render: actionButtons }
    ];
    return (
      <div className="space-y-4">
        {renderAlerts()}
        {renderTableControls("Search Professional Tax...")}
        {renderFilterPanel()}
        <DataTable columns={columns} data={complianceProfTaxData} />
      </div>
    );
  };

  return (
    <div className="space-y-6 w-full pb-10">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center"><FiFileText className="mr-3 text-primary-600"/> Statutory Compliance Management</h2>
          <p className="text-sm text-gray-500 mt-1">Track GST, ITR, TDS, Audit, ROC, PF, and ESI compliance for all clients.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={() => { setModalTab(activeTab); setIsModalOpen(true); }} className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <FiPlus className="mr-2" /> Add Entry
          </button>
          <button onClick={() => toast.success("PDF Exported")} className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-3 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <FiDownload className="mr-2" /> Export PDF
          </button>
          <button onClick={() => toast.success("Excel Exported")} className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-3 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <FiDownload className="mr-2" /> Export Excel
          </button>
          <button onClick={() => toast.success("Report downloaded")} className="bg-primary-50 text-primary-700 border border-primary-200 hover:bg-primary-100 px-3 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <FiDownload className="mr-2" /> Download Report
          </button>
        </div>
      </div>

      <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-100 flex flex-wrap gap-2 border-b">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
              activeTab === tab ? 'bg-primary-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-4">
        {activeTab === 'GST' && renderGST()}
        {activeTab === 'ITR' && renderITR()}
        {activeTab === 'TDS' && renderTDS()}
        {activeTab === 'Audit' && renderAudit()}
        {activeTab === 'ROC' && renderROC()}
        {activeTab === 'Notices' && renderNotices()}
        {activeTab === 'PF / ESI' && renderPfEsi()}
        {activeTab === 'Professional Tax' && renderProfTax()}
      </div>

      {/* Add Compliance Entry Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`Add New Compliance Entry`} fullScreen={true}>
        <div className="flex flex-col h-full">
          <form className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
            
            {/* Basic Information */}
            <div>
              <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Entry Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Client Name <span className="text-red-500">*</span></label>
                  <select className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
                    <option>ABC Textiles Pvt Ltd</option>
                    <option>Green Traders</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Compliance Type <span className="text-red-500">*</span></label>
                  <select value={modalTab} onChange={(e) => setModalTab(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
                    {tabs.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Return/Form Type <span className="text-red-500">*</span></label>
                  <select className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
                    {modalTab === 'GST' && <><option>GSTR-1</option><option>GSTR-3B</option><option>GSTR-9</option></>}
                    {modalTab === 'ITR' && <><option>ITR-1</option><option>ITR-2</option><option>ITR-3</option><option>ITR-4</option><option>ITR-5</option><option>ITR-6</option></>}
                    {modalTab === 'TDS' && <><option>24Q</option><option>26Q</option><option>27Q</option><option>27EQ</option></>}
                    {modalTab === 'Audit' && <><option>Tax Audit</option><option>Statutory Audit</option><option>Internal Audit</option><option>GST Audit</option></>}
                    {modalTab === 'ROC' && <><option>AOC-4</option><option>MGT-7</option><option>DIR-3 KYC</option><option>ADT-1</option></>}
                    {modalTab === 'Notices' && <><option>GST Notice</option><option>Income Tax Notice</option><option>TDS Notice</option><option>ROC Notice</option></>}
                    {modalTab === 'PF / ESI' && <><option>PF Monthly Return</option><option>ESI Monthly Return</option></>}
                    {modalTab === 'Professional Tax' && <><option>Monthly Return</option><option>Half Yearly Return</option></>}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Filing Period/Quarter <span className="text-red-500">*</span></label>
                  <input type="text" placeholder="e.g. May 2024 or Q1" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Financial Year <span className="text-red-500">*</span></label>
                  <select className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
                    <option>2024-25</option>
                    <option>2023-24</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Dates & Financials */}
            <div>
              <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Dates & Financials</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Due Date <span className="text-red-500">*</span></label>
                  <input type="date" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Filing Date</label>
                  <input type="date" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tax Amount / Late Fee</label>
                  <input type="number" placeholder="₹ Amount" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ARN/Ack/SRN Number</label>
                  <input type="text" placeholder="Reference Number" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
              </div>
            </div>

            {/* Assignment & Status */}
            <div>
              <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Assignment, Status & Documents</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Staff <span className="text-red-500">*</span></label>
                  <select className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
                    <option>Priya Sharma</option>
                    <option>Arun Kumar</option>
                    <option>Meena Devi</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Filed</option>
                    <option>Overdue</option>
                    <option>Not Applicable</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Upload Document</label>
                  <div className="flex items-center">
                    <label className="flex-1 cursor-pointer bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-3 py-2 rounded-lg text-sm font-medium flex justify-center items-center transition-colors">
                      <FiUpload className="mr-2" /> Choose File
                      <input type="file" className="hidden" />
                    </label>
                  </div>
                </div>
                <div className="md:col-span-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Remarks</label>
                  <textarea rows="2" placeholder="Add any notes about this entry..." className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500"></textarea>
                </div>
              </div>
            </div>
          </form>
          
          {/* Modal Footer */}
          <div className="pt-4 mt-auto flex justify-end space-x-3 border-t bg-white">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors">Cancel</button>
            <button type="button" onClick={() => { setIsModalOpen(false); toast.success("Compliance entry saved!"); }} className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-sm">Save Entry</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Compliance;