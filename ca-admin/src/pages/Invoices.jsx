import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { 
  invoicesData, invoiceKpiData, invoiceAlertsData, invoiceAnalyticsData 
} from '../data/mockData';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import { 
  FiFileText, FiPlus, FiSearch, FiFilter, FiDownload, FiEye, FiMail, FiCheckCircle,
  FiTrash2, FiEdit, FiAlertCircle, FiX, FiPrinter
} from 'react-icons/fi';
import { BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Invoices = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const formatINR = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  // KPI Cards Configuration
  const kpiCards = [
    { title: 'Total Invoices', value: invoiceKpiData.totalInvoices, colorClass: 'border-l-blue-500' },
    { title: 'Paid Invoices', value: invoiceKpiData.paidInvoices, colorClass: 'border-l-green-500' },
    { title: 'Pending Invoices', value: invoiceKpiData.pendingInvoices, colorClass: 'border-l-yellow-500' },
    { title: 'Partial Payments', value: invoiceKpiData.partialPayments, colorClass: 'border-l-orange-500' },
    { title: 'Overdue Invoices', value: invoiceKpiData.overdueInvoices, colorClass: 'border-l-red-500' },
    { title: 'Total Amount', value: formatINR(invoiceKpiData.totalAmount), colorClass: 'border-l-indigo-500' },
    { title: 'Amount Received', value: formatINR(invoiceKpiData.amountReceived), colorClass: 'border-l-teal-500' },
    { title: 'Outstanding Amount', value: formatINR(invoiceKpiData.outstandingAmount), colorClass: 'border-l-pink-500' },
    { title: 'GST Collected', value: formatINR(invoiceKpiData.gstCollected), colorClass: 'border-l-purple-500' }
  ];

  const handleView = (inv) => {
    setSelectedInvoice(inv);
    setIsViewModalOpen(true);
  };

  // DataTable Columns
  const columns = [
    { header: 'Invoice No', render: (row) => <span className="font-medium text-primary-600 hover:underline cursor-pointer" onClick={() => handleView(row)}>{row.invoiceNo}</span> },
    { header: 'Client Name', accessor: 'clientName' },
    { header: 'Service Type', accessor: 'serviceType' },
    { header: 'Date', render: (row) => <span className="text-xs">{row.invoiceDate}</span> },
    { header: 'Due Date', render: (row) => <span className="text-xs font-medium text-gray-700">{row.dueDate}</span> },
    { header: 'Amount', render: (row) => formatINR(row.amount) },
    { header: 'GST %', render: (row) => `${row.gstPercent}%` },
    { header: 'GST Amt', render: (row) => formatINR(row.gstAmount) },
    { header: 'Discount', render: (row) => formatINR(row.discount) },
    { header: 'Total Amount', render: (row) => <span className="font-bold text-gray-800">{formatINR(row.totalAmount)}</span> },
    { header: 'Paid', render: (row) => <span className="font-semibold text-green-600">{formatINR(row.paidAmount)}</span> },
    { header: 'Balance', render: (row) => <span className="font-semibold text-red-500">{formatINR(row.balanceAmount)}</span> },
    { header: 'Status', render: (row) => <StatusBadge status={row.paymentStatus} /> },
    { header: 'Actions', render: (row) => (
      <div className="flex space-x-2 text-gray-400">
        <button onClick={() => handleView(row)} className="hover:text-primary-600 transition-colors" title="View"><FiEye className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Edit invoice")} className="hover:text-blue-600 transition-colors" title="Edit"><FiEdit className="w-4 h-4" /></button>
        <button onClick={() => toast.success("PDF downloading...")} className="hover:text-gray-800 transition-colors" title="Download PDF"><FiDownload className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Email sent to client")} className="hover:text-yellow-600 transition-colors" title="Send Email"><FiMail className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Invoice marked as paid")} className="hover:text-green-600 transition-colors" title="Mark as Paid"><FiCheckCircle className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Invoice deleted")} className="hover:text-red-500 transition-colors" title="Delete"><FiTrash2 className="w-4 h-4" /></button>
      </div>
    )}
  ];

  const COLORS = ['#22c55e', '#eab308', '#f97316', '#ef4444', '#64748b'];
  const SERVICE_COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b'];

  const renderFilterPanel = () => {
    if (!isFilterOpen) return null;
    return (
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 mb-6">
        <h3 className="text-sm font-semibold text-gray-800 mb-4 flex items-center">
          <FiFilter className="mr-2" /> Advanced Filters
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4">
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Client Name</label>
            <input type="text" className="w-full border border-gray-300 rounded-lg p-2 text-sm outline-none" placeholder="Search Client" />
          </div>
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Service Type</label>
            <select className="w-full border border-gray-300 rounded-lg p-2 text-sm outline-none bg-white">
              <option>All Services</option><option>GST Filing</option><option>ITR Filing</option><option>Audit Service</option>
            </select>
          </div>
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Financial Year</label>
            <select className="w-full border border-gray-300 rounded-lg p-2 text-sm outline-none bg-white">
              <option>2025-26</option><option>2024-25</option>
            </select>
          </div>
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Payment Status</label>
            <select className="w-full border border-gray-300 rounded-lg p-2 text-sm outline-none bg-white">
              <option>All Status</option><option>Paid</option><option>Pending</option><option>Overdue</option>
            </select>
          </div>
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Date From</label>
            <input type="date" className="w-full border border-gray-300 rounded-lg p-2 text-sm outline-none" />
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-gray-100">
          <button onClick={() => toast.success("Filters reset")} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg">Reset Filters</button>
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
          <h2 className="text-2xl font-bold text-gray-800 flex items-center"><FiFileText className="mr-3 text-primary-600"/> Invoices</h2>
          <p className="text-sm text-gray-500 mt-1">Generate, manage, track, and send service invoices for CA firm clients.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={() => setIsCreateModalOpen(true)} className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <FiPlus className="mr-2" /> Create Invoice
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
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9 gap-4">
        {kpiCards.map((card, idx) => (
          <div key={idx} className={`bg-white p-3 rounded-xl shadow-sm border border-gray-100 border-l-4 ${card.colorClass}`}>
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-1 line-clamp-1" title={card.title}>{card.title}</p>
            <p className="text-lg font-bold text-gray-800 line-clamp-1">{card.value}</p>
          </div>
        ))}
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* LEFT COLUMN - TABLE & CHARTS */}
        <div className="lg:col-span-3 space-y-6">
          
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="relative w-full md:w-80">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search by Invoice No, Client Name..." className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
            </div>
            <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="flex items-center text-sm font-medium px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 w-full md:w-auto justify-center">
              <FiFilter className="mr-2" /> Filters
            </button>
          </div>

          {renderFilterPanel()}

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden w-full">
            <DataTable columns={columns} data={invoicesData} />
          </div>

        </div>

        {/* RIGHT COLUMN - WIDGETS */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 sticky top-6">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center pb-2 border-b"><FiAlertCircle className="mr-2 text-orange-500" /> Invoice Alerts</h3>
            <div className="space-y-4">
              {invoiceAlertsData.map(alert => (
                <div key={alert.id} className={`p-3 rounded-lg border ${alert.type === 'Overdue' ? 'bg-red-50 border-red-100' : alert.type === 'Partial' ? 'bg-orange-50 border-orange-100' : alert.type === 'Pending' ? 'bg-yellow-50 border-yellow-100' : 'bg-blue-50 border-blue-100'}`}>
                  <div className="flex justify-between items-start mb-1">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${alert.type === 'Overdue' ? 'bg-red-100 text-red-800' : alert.type === 'Partial' ? 'bg-orange-100 text-orange-800' : alert.type === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>{alert.type}</span>
                    {alert.amount > 0 && <span className="text-xs font-bold text-gray-700">{formatINR(alert.amount)}</span>}
                  </div>
                  <p className="text-sm text-gray-700 mt-2 font-medium">{alert.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ANALYTICS CHARTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 text-sm">Monthly Invoice Amount</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={invoiceAnalyticsData.monthlyAmount}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} tickFormatter={(v) => `₹${v/100000}L`} />
                <Tooltip formatter={(value) => formatINR(value)} />
                <Area type="monotone" dataKey="amount" stroke="#4f46e5" fill="#e0e7ff" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 text-sm">Service-wise Revenue</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={invoiceAnalyticsData.serviceRevenue}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} tickFormatter={(v) => `₹${v/100000}L`} />
                <Tooltip cursor={{fill: '#f3f4f6'}} formatter={(value) => formatINR(value)} />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                  {invoiceAnalyticsData.serviceRevenue.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={SERVICE_COLORS[index % SERVICE_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 text-sm">Outstanding Amount</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={invoiceAnalyticsData.outstandingByClient}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{fontSize: 12}} tickFormatter={(v) => `${v/1000}k`} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fontSize: 11}} width={80} />
                <Tooltip cursor={{fill: '#f3f4f6'}} formatter={(value) => formatINR(value)} />
                <Bar dataKey="amount" fill="#ef4444" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 text-sm">Paid vs Pending</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={invoiceAnalyticsData.paidVsPending} innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value">
                  {invoiceAnalyticsData.paidVsPending.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* CREATE INVOICE MODAL */}
      <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Create New Invoice" fullScreen={true}>
        <div className="flex flex-col h-full bg-gray-50 -m-6 p-6">
          <form className="flex-1 overflow-y-auto pr-2 pb-20">
            <div className="max-w-5xl mx-auto space-y-6">
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Basic Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Invoice Number <span className="text-red-500">*</span></label>
                    <input type="text" value="INV-26-045" disabled className="w-full border border-gray-300 bg-gray-100 rounded-lg p-2.5 text-gray-600 font-medium" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Client Name <span className="text-red-500">*</span></label>
                    <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 bg-white">
                      <option>Select Client</option><option>ABC Textiles Pvt Ltd</option><option>RK Constructions</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Financial Year</label>
                    <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 bg-white">
                      <option>2026-27</option><option>2025-26</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Invoice Date <span className="text-red-500">*</span></label>
                    <input type="date" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Due Date <span className="text-red-500">*</span></label>
                    <input type="date" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4 flex justify-between items-center">
                  Service Details
                  <button type="button" onClick={() => toast.success("Added new line item")} className="text-sm text-primary-600 font-medium hover:underline">+ Add Line Item</button>
                </h4>
                <div className="grid grid-cols-12 gap-4 items-end mb-4">
                  <div className="col-span-12 md:col-span-3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Service Type</label>
                    <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 bg-white">
                      <option>Audit Service</option><option>GST Filing</option><option>ITR Filing</option>
                    </select>
                  </div>
                  <div className="col-span-12 md:col-span-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <input type="text" placeholder="Service description..." className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div className="col-span-6 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Qty</label>
                    <input type="number" defaultValue={1} className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div className="col-span-6 md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Rate (₹)</label>
                    <input type="number" placeholder="0.00" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div className="col-span-12 md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Amount (₹)</label>
                    <input type="text" value="0.00" disabled className="w-full border border-gray-300 bg-gray-50 rounded-lg p-2.5 font-semibold text-gray-800 text-right" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Tax Details</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">GST %</label>
                      <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 bg-white">
                        <option>18%</option><option>0%</option><option>5%</option><option>12%</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">GST Amount (₹)</label>
                      <input type="text" value="0.00" disabled className="w-full border border-gray-300 bg-gray-50 rounded-lg p-2.5 text-right font-medium text-gray-600" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">CGST (₹)</label>
                      <input type="text" value="0.00" disabled className="w-full border border-gray-300 bg-gray-50 rounded-lg p-2.5 text-right font-medium text-gray-600" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">SGST (₹)</label>
                      <input type="text" value="0.00" disabled className="w-full border border-gray-300 bg-gray-50 rounded-lg p-2.5 text-right font-medium text-gray-600" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">IGST (₹)</label>
                      <input type="text" value="0.00" disabled className="w-full border border-gray-300 bg-gray-50 rounded-lg p-2.5 text-right font-medium text-gray-600" />
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Payment Summary</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-medium text-gray-800">₹0.00</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">Total GST</span>
                      <span className="font-medium text-gray-800">₹0.00</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">Discount</span>
                      <input type="number" placeholder="0" className="w-24 border border-gray-300 rounded p-1 text-right focus:ring-1 focus:ring-primary-500" />
                    </div>
                    <div className="border-t pt-2 flex justify-between items-center">
                      <span className="font-bold text-gray-800 text-lg">Grand Total</span>
                      <span className="font-bold text-primary-600 text-xl">₹0.00</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Amount Paid Now (₹)</label>
                        <input type="number" placeholder="0" className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Payment Mode</label>
                        <select className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500 bg-white">
                          <option>Bank Transfer</option><option>Cash</option><option>UPI</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Other Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Notes / Remarks</label>
                    <textarea rows="3" placeholder="Add notes..." className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 outline-none"></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Terms & Conditions</label>
                    <textarea rows="3" defaultValue="1. Payment is due within 15 days.&#10;2. Late fee of 1.5% per month applicable." className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 outline-none"></textarea>
                  </div>
                </div>
              </div>

            </div>
          </form>
          <div className="absolute bottom-0 left-0 right-0 bg-white border-t p-4 flex justify-end space-x-3 px-10 shadow-lg">
            <button type="button" onClick={() => setIsCreateModalOpen(false)} className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition-colors">Cancel</button>
            <button type="button" onClick={() => { setIsCreateModalOpen(false); toast.success("Draft saved"); }} className="px-6 py-2.5 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-900 transition-colors shadow-sm">Save as Draft</button>
            <button type="button" onClick={() => { setIsCreateModalOpen(false); toast.success("Invoice generated and sent"); }} className="px-6 py-2.5 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-sm">Generate & Send Invoice</button>
          </div>
        </div>
      </Modal>

      {/* VIEW INVOICE PREVIEW MODAL */}
      <Modal isOpen={isViewModalOpen} onClose={() => setIsViewModalOpen(false)} title="Invoice Preview" fullScreen={true}>
        {selectedInvoice && (
          <div className="flex flex-col h-full bg-gray-100 -m-6 p-6">
            <div className="flex-1 overflow-y-auto pb-20">
              <div className="max-w-4xl mx-auto bg-white shadow-xl p-10 print:shadow-none print:p-0">
                
                {/* Invoice Header */}
                <div className="flex justify-between items-start border-b-2 border-gray-800 pb-6 mb-8">
                  <div>
                    <h1 className="text-3xl font-black text-gray-900 uppercase tracking-widest">INVOICE</h1>
                    <p className="text-gray-500 mt-1 font-medium">{selectedInvoice.invoiceNo}</p>
                  </div>
                  <div className="text-right">
                    <h2 className="text-xl font-bold text-gray-800">CA & Associates</h2>
                    <p className="text-sm text-gray-600 mt-1">123, Financial Hub, Chennai, TN</p>
                    <p className="text-sm text-gray-600">GSTIN: 33ABCDE1234F1Z5</p>
                    <p className="text-sm text-gray-600">Email: contact@cafirm.com</p>
                  </div>
                </div>

                {/* Client & Dates */}
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Billed To:</p>
                    <h3 className="text-lg font-bold text-gray-800">{selectedInvoice.clientName}</h3>
                    <p className="text-sm text-gray-600 mt-1">GSTIN: 33XYZAB9876C1Z2</p>
                  </div>
                  <div className="text-right">
                    <div className="mb-2">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Invoice Date:</p>
                      <p className="text-sm font-semibold text-gray-800">{selectedInvoice.invoiceDate}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Due Date:</p>
                      <p className="text-sm font-semibold text-gray-800">{selectedInvoice.dueDate}</p>
                    </div>
                  </div>
                </div>

                {/* Service Details Table */}
                <table className="w-full text-left mb-8 border-collapse">
                  <thead>
                    <tr className="bg-gray-800 text-white">
                      <th className="p-3 text-sm font-semibold">Service Description</th>
                      <th className="p-3 text-sm font-semibold text-center">Qty</th>
                      <th className="p-3 text-sm font-semibold text-right">Rate</th>
                      <th className="p-3 text-sm font-semibold text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td className="p-3">
                        <p className="font-semibold text-gray-800">{selectedInvoice.serviceType}</p>
                        <p className="text-xs text-gray-500 mt-1">{selectedInvoice.notes}</p>
                      </td>
                      <td className="p-3 text-center text-gray-700">1</td>
                      <td className="p-3 text-right text-gray-700">{formatINR(selectedInvoice.amount)}</td>
                      <td className="p-3 text-right font-medium text-gray-800">{formatINR(selectedInvoice.amount)}</td>
                    </tr>
                  </tbody>
                </table>

                {/* Totals Calculation */}
                <div className="flex justify-end mb-8">
                  <div className="w-1/2">
                    <div className="flex justify-between py-2 text-sm border-b border-gray-100">
                      <span className="font-medium text-gray-600">Subtotal</span>
                      <span className="font-medium text-gray-800">{formatINR(selectedInvoice.amount)}</span>
                    </div>
                    {selectedInvoice.discount > 0 && (
                      <div className="flex justify-between py-2 text-sm border-b border-gray-100 text-green-600">
                        <span className="font-medium">Discount</span>
                        <span className="font-medium">-{formatINR(selectedInvoice.discount)}</span>
                      </div>
                    )}
                    {selectedInvoice.cgst > 0 && (
                      <div className="flex justify-between py-2 text-sm border-b border-gray-100">
                        <span className="font-medium text-gray-600">CGST ({(selectedInvoice.gstPercent/2)}%)</span>
                        <span className="font-medium text-gray-800">{formatINR(selectedInvoice.cgst)}</span>
                      </div>
                    )}
                    {selectedInvoice.sgst > 0 && (
                      <div className="flex justify-between py-2 text-sm border-b border-gray-100">
                        <span className="font-medium text-gray-600">SGST ({(selectedInvoice.gstPercent/2)}%)</span>
                        <span className="font-medium text-gray-800">{formatINR(selectedInvoice.sgst)}</span>
                      </div>
                    )}
                    {selectedInvoice.igst > 0 && (
                      <div className="flex justify-between py-2 text-sm border-b border-gray-100">
                        <span className="font-medium text-gray-600">IGST ({selectedInvoice.gstPercent}%)</span>
                        <span className="font-medium text-gray-800">{formatINR(selectedInvoice.igst)}</span>
                      </div>
                    )}
                    <div className="flex justify-between py-4 border-t-2 border-gray-800 mt-2">
                      <span className="text-xl font-bold text-gray-900">Grand Total</span>
                      <span className="text-xl font-bold text-gray-900">{formatINR(selectedInvoice.totalAmount)}</span>
                    </div>
                    <div className="flex justify-between py-2 text-sm">
                      <span className="font-medium text-gray-600">Amount Paid</span>
                      <span className="font-medium text-green-600">{formatINR(selectedInvoice.paidAmount)}</span>
                    </div>
                    <div className="flex justify-between py-2 text-md border-t border-gray-200 mt-2">
                      <span className="font-bold text-red-600">Balance Due</span>
                      <span className="font-bold text-red-600">{formatINR(selectedInvoice.balanceAmount)}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Notes & Terms */}
                <div className="border-t border-gray-200 pt-8 mt-12 grid grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Terms & Conditions</h4>
                    <ul className="text-xs text-gray-500 list-disc pl-4 space-y-1">
                      <li>Payment is due within 15 days from the invoice date.</li>
                      <li>Please mention the invoice number in your payment reference.</li>
                      <li>Late payment is subject to 1.5% interest per month.</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Bank Details</h4>
                    <p className="text-xs text-gray-600 font-medium">Bank Name: HDFC Bank Ltd.</p>
                    <p className="text-xs text-gray-600 font-medium">Account Name: CA & Associates</p>
                    <p className="text-xs text-gray-600 font-medium">A/C No: 50200012345678</p>
                    <p className="text-xs text-gray-600 font-medium">IFSC: HDFC0001234</p>
                  </div>
                </div>

              </div>
            </div>
            
            {/* Modal Actions */}
            <div className="absolute bottom-0 left-0 right-0 bg-white border-t p-4 flex justify-end space-x-3 px-10 shadow-lg print:hidden">
              <button type="button" onClick={() => setIsViewModalOpen(false)} className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition-colors">Close</button>
              <button type="button" onClick={() => window.print()} className="px-6 py-2 bg-gray-100 text-gray-800 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center"><FiPrinter className="mr-2" /> Print</button>
              <button type="button" onClick={() => toast.success("PDF downloading...")} className="px-6 py-2 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-900 transition-colors flex items-center"><FiDownload className="mr-2" /> Download PDF</button>
              <button type="button" onClick={() => toast.success("Invoice emailed successfully")} className="px-6 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center"><FiMail className="mr-2" /> Email Invoice</button>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};

export default Invoices;
