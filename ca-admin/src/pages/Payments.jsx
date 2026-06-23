import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { 
  paymentsData, paymentKpiData, paymentAlertsData, paymentAnalyticsData 
} from '../data/mockData';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import { 
  FiDollarSign, FiPlus, FiSearch, FiFilter, FiDownload, FiBell, FiEye, FiCheckCircle, FiEdit, FiTrash2, FiAlertCircle, FiPrinter 
} from 'react-icons/fi';
import { BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Payments = () => {
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);

  const formatINR = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  // KPI Cards Configuration
  const kpiCards = [
    { title: 'Total Received', value: formatINR(paymentKpiData.totalReceived), colorClass: 'border-l-green-500' },
    { title: 'Outstanding Amount', value: formatINR(paymentKpiData.outstandingAmount), colorClass: 'border-l-red-500' },
    { title: 'Overdue Payments', value: paymentKpiData.overduePayments, colorClass: 'border-l-orange-500' },
    { title: 'Partially Paid', value: paymentKpiData.partiallyPaid, colorClass: 'border-l-yellow-500' },
    { title: 'Pending Payments', value: paymentKpiData.pendingPayments, colorClass: 'border-l-blue-500' },
    { title: "Today's Collection", value: formatINR(paymentKpiData.todaysCollection), colorClass: 'border-l-teal-500' },
    { title: "This Month Collection", value: formatINR(paymentKpiData.thisMonthCollection), colorClass: 'border-l-indigo-500' },
    { title: 'Failed Payments', value: paymentKpiData.failedPayments, colorClass: 'border-l-pink-500' },
    { title: 'Refunds', value: paymentKpiData.refunds, colorClass: 'border-l-purple-500' },
    { title: 'Advance Payments', value: paymentKpiData.advancePayments, colorClass: 'border-l-cyan-500' }
  ];

  const handleView = (payment) => {
    setSelectedPayment(payment);
    setIsViewModalOpen(true);
  };

  // DataTable Columns
  const columns = [
    { header: 'Payment ID', render: (row) => <span className="text-xs font-medium text-gray-500">{row.id}</span> },
    { header: 'Client Name', accessor: 'clientName' },
    { header: 'Invoice No', render: (row) => <span className="font-medium text-primary-600 hover:underline cursor-pointer">{row.invoiceNo}</span> },
    { header: 'Inv Amount', render: (row) => formatINR(row.invoiceAmount) },
    { header: 'Paid', render: (row) => <span className="font-bold text-green-600">{formatINR(row.amountPaid)}</span> },
    { header: 'Balance', render: (row) => <span className={`font-bold ${row.balanceAmount > 0 ? 'text-red-500' : 'text-gray-500'}`}>{formatINR(row.balanceAmount)}</span> },
    { header: 'Mode', accessor: 'paymentMode' },
    { header: 'Pay Date', render: (row) => <span className="text-xs">{row.paymentDate}</span> },
    { header: 'Due Date', render: (row) => <span className="text-xs text-gray-600">{row.dueDate}</span> },
    { header: 'Receipt No', render: (row) => <span className="text-xs font-medium">{row.receiptNo}</span> },
    { header: 'Txn Ref', render: (row) => <span className="text-[10px] text-gray-500">{row.transactionRef}</span> },
    { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
    { header: 'Actions', render: (row) => (
      <div className="flex space-x-2 text-gray-400">
        <button onClick={() => handleView(row)} className="hover:text-primary-600 transition-colors" title="View Receipt"><FiEye className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Receipt downloaded")} className="hover:text-gray-800 transition-colors" title="Download Receipt"><FiDownload className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Reminder sent")} className="hover:text-yellow-600 transition-colors" title="Send Reminder"><FiBell className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Marked as paid")} className="hover:text-green-600 transition-colors" title="Mark as Paid"><FiCheckCircle className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Edit payment")} className="hover:text-blue-600 transition-colors" title="Edit"><FiEdit className="w-4 h-4" /></button>
        <button onClick={() => toast.success("Payment deleted")} className="hover:text-red-500 transition-colors" title="Delete"><FiTrash2 className="w-4 h-4" /></button>
      </div>
    )}
  ];

  const COLORS = ['#22c55e', '#ef4444'];
  const MODE_COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b'];

  const renderFilterPanel = () => {
    if (!isFilterOpen) return null;
    return (
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 mb-6">
        <h3 className="text-sm font-semibold text-gray-800 mb-4 flex items-center">
          <FiFilter className="mr-2" /> Advanced Filters
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Client Name</label>
            <input type="text" className="w-full border border-gray-300 rounded-lg p-2 text-sm outline-none" placeholder="Search Client" />
          </div>
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Invoice No</label>
            <input type="text" className="w-full border border-gray-300 rounded-lg p-2 text-sm outline-none" placeholder="Search Invoice" />
          </div>
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Payment Status</label>
            <select className="w-full border border-gray-300 rounded-lg p-2 text-sm outline-none bg-white">
              <option>All Status</option><option>Completed</option><option>Pending</option><option>Overdue</option>
            </select>
          </div>
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Payment Mode</label>
            <select className="w-full border border-gray-300 rounded-lg p-2 text-sm outline-none bg-white">
              <option>All Modes</option><option>Bank Transfer</option><option>UPI</option><option>Cheque</option><option>Cash</option>
            </select>
          </div>
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Date From</label>
            <input type="date" className="w-full border border-gray-300 rounded-lg p-2 text-sm outline-none" />
          </div>
          <div><label className="block text-xs font-medium text-gray-500 mb-1">Date To</label>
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
          <h2 className="text-2xl font-bold text-gray-800 flex items-center"><FiDollarSign className="mr-3 text-primary-600"/> Payments & Receipts</h2>
          <p className="text-sm text-gray-500 mt-1">Track invoice payments, issue receipts, manage outstanding dues, and follow up pending collections.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={() => setIsRecordModalOpen(true)} className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <FiPlus className="mr-2" /> Record Payment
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
          <div key={idx} className={`bg-white p-4 rounded-xl shadow-sm border border-gray-100 border-l-4 ${card.colorClass}`}>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1 line-clamp-1" title={card.title}>{card.title}</p>
            <p className="text-xl font-bold text-gray-800 line-clamp-1">{card.value}</p>
          </div>
        ))}
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* LEFT COLUMN - TABLE */}
        <div className="lg:col-span-3 space-y-6">
          
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="relative w-full md:w-80">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search by Payment ID, Client, Invoice..." className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
            </div>
            <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="flex items-center text-sm font-medium px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 w-full md:w-auto justify-center">
              <FiFilter className="mr-2" /> Filters
            </button>
          </div>

          {renderFilterPanel()}

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden w-full">
            <DataTable columns={columns} data={paymentsData} />
          </div>

        </div>

        {/* RIGHT COLUMN - WIDGETS */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 sticky top-6">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center pb-2 border-b"><FiAlertCircle className="mr-2 text-red-500" /> Collection Alerts</h3>
            <div className="space-y-4">
              {paymentAlertsData.map(alert => (
                <div key={alert.id} className="p-3 rounded-lg border bg-gray-50 border-gray-200">
                  <div className="flex justify-between items-start mb-1">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${alert.type === 'Overdue' ? 'bg-red-100 text-red-800' : alert.type === 'Failed' ? 'bg-pink-100 text-pink-800' : alert.type === 'Cheque Pending' ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'}`}>{alert.type}</span>
                    <span className="text-[10px] font-medium text-gray-500">{alert.time}</span>
                  </div>
                  <p className="text-xs text-gray-700 mt-2 font-medium leading-relaxed">{alert.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ANALYTICS CHARTS - PLACED BELOW GRID TO PREVENT GAPS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 text-sm">Monthly Collections</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={paymentAnalyticsData.monthlyCollections}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} tickFormatter={(v) => `₹${v/100000}L`} />
                <Tooltip formatter={(value) => formatINR(value)} />
                <Area type="monotone" dataKey="amount" stroke="#10b981" fill="#d1fae5" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 text-sm">Payment Mode Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={paymentAnalyticsData.paymentModes}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 11}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <Tooltip cursor={{fill: '#f3f4f6'}} />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                  {paymentAnalyticsData.paymentModes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={MODE_COLORS[index % MODE_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 text-sm">Overdue Amount by Client</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={paymentAnalyticsData.overdueByClient}>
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
          <h3 className="font-semibold text-gray-800 mb-4 text-sm">Paid vs Outstanding</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={paymentAnalyticsData.paidVsOutstanding} innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value">
                  {paymentAnalyticsData.paidVsOutstanding.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* RECORD PAYMENT MODAL */}
      <Modal isOpen={isRecordModalOpen} onClose={() => setIsRecordModalOpen(false)} title="Record New Payment" fullScreen={true}>
        <div className="flex flex-col h-full bg-gray-50 -m-6 p-6">
          <form className="flex-1 overflow-y-auto pr-2 pb-20">
            <div className="max-w-4xl mx-auto space-y-6">
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Invoice Linking</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Select Invoice <span className="text-red-500">*</span></label>
                    <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 bg-white">
                      <option>Select an outstanding invoice</option><option>INV-26-045 - RK Constructions</option><option>INV-26-048 - ABC Textiles</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Client Name</label>
                    <input type="text" disabled placeholder="Auto-filled from invoice" className="w-full border border-gray-300 bg-gray-100 rounded-lg p-2.5 text-gray-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Invoice Total Amount</label>
                    <input type="text" disabled placeholder="₹0.00" className="w-full border border-gray-300 bg-gray-100 rounded-lg p-2.5 text-gray-500 font-semibold" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Current Balance Due</label>
                    <input type="text" disabled placeholder="₹0.00" className="w-full border border-gray-300 bg-red-50 text-red-600 rounded-lg p-2.5 font-bold" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Payment Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Amount Paid (₹) <span className="text-red-500">*</span></label>
                    <input type="number" placeholder="Enter amount received" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Payment Date <span className="text-red-500">*</span></label>
                    <input type="date" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Payment Mode <span className="text-red-500">*</span></label>
                    <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 bg-white">
                      <option>Bank Transfer</option><option>UPI</option><option>Cheque</option><option>Cash</option><option>Card</option><option>NEFT/RTGS</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Transaction Ref / Cheque No <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="e.g. UPI-12345678" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Payment Status <span className="text-red-500">*</span></label>
                    <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 bg-white">
                      <option>Completed</option><option>Pending Clearance</option><option>Failed</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Receipt Number</label>
                    <input type="text" disabled value="Auto Generated" className="w-full border border-gray-300 bg-gray-100 rounded-lg p-2.5 text-gray-500" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Notes / Remarks</label>
                    <textarea rows="3" placeholder="Add internal notes about this payment..." className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-primary-500 outline-none"></textarea>
                  </div>
                </div>
              </div>

            </div>
          </form>
          <div className="absolute bottom-0 left-0 right-0 bg-white border-t p-4 flex justify-end space-x-3 px-10 shadow-lg">
            <button type="button" onClick={() => setIsRecordModalOpen(false)} className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition-colors">Cancel</button>
            <button type="button" onClick={() => { setIsRecordModalOpen(false); toast.success("Payment recorded"); }} className="px-6 py-2.5 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-sm">Save Payment</button>
          </div>
        </div>
      </Modal>

      {/* RECEIPT PREVIEW MODAL */}
      <Modal isOpen={isViewModalOpen} onClose={() => setIsViewModalOpen(false)} title="Payment Receipt" fullScreen={true}>
        {selectedPayment && (
          <div className="flex flex-col h-full bg-gray-100 -m-6 p-6">
            <div className="flex-1 overflow-y-auto pb-20">
              <div className="max-w-3xl mx-auto bg-white shadow-xl p-12 print:shadow-none print:p-0 relative border-t-8 border-primary-600">
                
                {/* Header */}
                <div className="flex justify-between items-start border-b border-gray-200 pb-8 mb-8">
                  <div>
                    <h1 className="text-3xl font-black text-gray-900 uppercase tracking-widest">RECEIPT</h1>
                    <p className="text-gray-500 mt-1 font-medium">#{selectedPayment.receiptNo !== '-' ? selectedPayment.receiptNo : 'RCT-PENDING'}</p>
                  </div>
                  <div className="text-right">
                    <h2 className="text-xl font-bold text-gray-800">CA & Associates</h2>
                    <p className="text-sm text-gray-600 mt-1">123, Financial Hub, Chennai, TN</p>
                    <p className="text-sm text-gray-600">GSTIN: 33ABCDE1234F1Z5</p>
                    <p className="text-sm text-gray-600">Phone: +91 98765 43210</p>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-12 mb-10">
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Received From:</p>
                    <h3 className="text-xl font-bold text-gray-800">{selectedPayment.clientName}</h3>
                  </div>
                  <div className="text-right">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="text-gray-500 font-medium text-right">Payment Date:</div>
                      <div className="font-semibold text-gray-800 text-left">{selectedPayment.paymentDate}</div>
                      
                      <div className="text-gray-500 font-medium text-right">Payment Mode:</div>
                      <div className="font-semibold text-gray-800 text-left">{selectedPayment.paymentMode}</div>
                      
                      <div className="text-gray-500 font-medium text-right">Transaction Ref:</div>
                      <div className="font-semibold text-gray-800 text-left">{selectedPayment.transactionRef}</div>
                    </div>
                  </div>
                </div>

                {/* Amount Box */}
                <div className="bg-gray-50 border border-gray-200 p-8 rounded-lg text-center mb-10">
                  <p className="text-sm text-gray-500 font-medium uppercase tracking-wider mb-2">Amount Received</p>
                  <p className="text-5xl font-black text-green-600">{formatINR(selectedPayment.amountPaid)}</p>
                </div>

                {/* Invoice Allocation Table */}
                <div className="mb-16">
                  <h4 className="text-sm font-bold text-gray-800 border-b border-gray-200 pb-2 mb-4">Payment Allocation</h4>
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-gray-100 text-gray-600 text-xs uppercase tracking-wider">
                        <th className="p-3 font-semibold rounded-tl-lg">Invoice Number</th>
                        <th className="p-3 font-semibold text-right">Invoice Amount</th>
                        <th className="p-3 font-semibold text-right">Amount Allocated</th>
                        <th className="p-3 font-semibold text-right rounded-tr-lg">Balance Due</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-100">
                        <td className="p-3 font-medium text-gray-800">{selectedPayment.invoiceNo}</td>
                        <td className="p-3 text-right text-gray-600">{formatINR(selectedPayment.invoiceAmount)}</td>
                        <td className="p-3 text-right font-bold text-gray-800">{formatINR(selectedPayment.amountPaid)}</td>
                        <td className="p-3 text-right font-medium text-red-500">{formatINR(selectedPayment.balanceAmount)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Signatures */}
                <div className="flex justify-between items-end mt-20 pt-8 border-t border-gray-200">
                  <div className="text-xs text-gray-500">
                    <p>This is a computer-generated receipt.</p>
                    <p>Subject to realization of cheque/DD.</p>
                  </div>
                  <div className="text-center w-48">
                    <div className="border-b-2 border-gray-300 border-dashed h-12 mb-2"></div>
                    <p className="text-sm font-bold text-gray-800">Authorized Signatory</p>
                    <p className="text-xs text-gray-500">CA & Associates</p>
                  </div>
                </div>

              </div>
            </div>
            
            {/* Modal Actions */}
            <div className="absolute bottom-0 left-0 right-0 bg-white border-t p-4 flex justify-end space-x-3 px-10 shadow-lg print:hidden">
              <button type="button" onClick={() => setIsViewModalOpen(false)} className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition-colors">Close</button>
              <button type="button" onClick={() => window.print()} className="px-6 py-2 bg-gray-100 text-gray-800 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center"><FiPrinter className="mr-2" /> Print</button>
              <button type="button" onClick={() => toast.success("PDF downloaded")} className="px-6 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center"><FiDownload className="mr-2" /> Download PDF</button>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};

export default Payments;
