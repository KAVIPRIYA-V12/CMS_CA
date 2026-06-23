import React, { useState } from 'react';
import toast from 'react-hot-toast';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import KpiCard from '../components/KpiCard';
import ChartCard from '../components/ChartCard';
import { 
  ledgerData, journalData, trialBalanceData, profitAndLossData, balanceSheetData, 
  expenseTrackingData, incomeTrackingData, cashBookData, bankBookData, dayBookData, 
  bankReconData, gstReconData, tdsReconData, accountsChartData 
} from '../data/mockData';
import { 
  FiDownload, FiSearch, FiPlus, FiBook, FiDollarSign, FiTrendingUp, 
  FiTrendingDown, FiAlertCircle, FiCheckCircle, FiActivity, FiRefreshCcw,
  FiFilter, FiFileText, FiEye, FiEdit2, FiPrinter, FiTrash2, FiFile,
  FiPieChart, FiBarChart2, FiCheckSquare, FiCalendar, FiArrowRight
} from 'react-icons/fi';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, 
  Legend, PieChart, Pie, Cell, LineChart, Line, ResponsiveContainer, AreaChart, Area
} from 'recharts';

const Accounts = () => {
  const [activeTab, setActiveTab] = useState('Financial Reports');
  const [isLedgerModalOpen, setIsLedgerModalOpen] = useState(false);
  const [isJournalModalOpen, setIsJournalModalOpen] = useState(false);

  const tabs = [
    'Financial Reports', 'Ledger Management', 'Journal Entries', 'Trial Balance', 'Profit & Loss', 
    'Balance Sheet', 'Expense Tracking', 'Income Tracking', 'Cash Book', 'Bank Book', 'Day Book', 
    'Monthly Closing'
  ];

  const COLORS = ['#10b981', '#f59e0b', '#3b82f6', '#8b5cf6', '#ef4444'];
  const formatINR = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val || 0);

  const actionButtons = () => (
    <div className="flex space-x-3 text-gray-400">
      <button onClick={() => toast.success("View details")} className="hover:text-primary-600 transition-colors" title="View"><FiEye className="w-4 h-4" /></button>
      <button onClick={() => toast.success("Edit entry")} className="hover:text-primary-600 transition-colors" title="Edit"><FiEdit2 className="w-4 h-4" /></button>
    </div>
  );

  // 4. Ledger Management
  const renderLedger = () => {
    const columns = [
      { header: 'Ledger Name', accessor: 'accountHead' },
      { header: 'Ledger Group', render: () => 'General' },
      { header: 'Opening Balance', render: () => formatINR(10000) },
      { header: 'Debit', render: (row) => <span className="text-green-600">{row.debit > 0 ? formatINR(row.debit) : '-'}</span> },
      { header: 'Credit', render: (row) => <span className="text-red-600">{row.credit > 0 ? formatINR(row.credit) : '-'}</span> },
      { header: 'Closing Balance', render: (row) => <span className="font-bold">{formatINR(row.balance)}</span> },
      { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
      { header: 'Actions', render: actionButtons },
    ];
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
          <div className="relative w-64">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search ledger..." className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
          </div>
          <div className="flex gap-2">
            <button onClick={() => setIsLedgerModalOpen(true)} className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center shadow-sm hover:bg-primary-700 transition-colors">
              <FiPlus className="mr-2"/> Add Ledger
            </button>
            <button onClick={() => toast.success("Viewing list")} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">View</button>
            <button onClick={() => toast.success("Edit mode")} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">Edit</button>
          </div>
        </div>
        <DataTable columns={columns} data={ledgerData} />
      </div>
    );
  };

  // 5. Journal Entries
  const renderJournal = () => {
    const columns = [
      { header: 'Voucher No', accessor: 'journalNo' },
      { header: 'Date', accessor: 'date' },
      { header: 'Debit Account', accessor: 'debitAccount' },
      { header: 'Credit Account', accessor: 'creditAccount' },
      { header: 'Amount', render: (row) => <span className="font-bold">{formatINR(row.amount)}</span> },
      { header: 'Narration', accessor: 'narration' },
      { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
      { header: 'Actions', render: actionButtons },
    ];
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
           <div className="relative w-64">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search journal..." className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
          </div>
          <button onClick={() => setIsJournalModalOpen(true)} className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center shadow-sm hover:bg-primary-700 transition-colors">
            <FiPlus className="mr-2"/> Create Journal Entry
          </button>
        </div>
        <DataTable columns={columns} data={journalData} />
      </div>
    );
  };

  // 6. Trial Balance
  const renderTrialBalance = () => {
    const columns = [
      { header: 'Ledger Name', render: (row) => <span className="font-medium">{row.accountName}</span> },
      { header: 'Debit', render: (row) => row.debit > 0 ? formatINR(row.debit) : '-' },
      { header: 'Credit', render: (row) => row.credit > 0 ? formatINR(row.credit) : '-' },
    ];
    
    const totalDebit = trialBalanceData.reduce((sum, item) => sum + item.debit, 0);
    const totalCredit = trialBalanceData.reduce((sum, item) => sum + item.credit, 0);
    const isBalanced = totalDebit === totalCredit;

    return (
      <div className="space-y-6 animate-fade-in">
        {isBalanced && (
          <div className="bg-green-50 text-green-700 p-4 rounded-xl border border-green-200 flex items-center font-medium shadow-sm">
            <FiCheckCircle className="w-5 h-5 mr-2" /> Debit and Credit totals are balanced
          </div>
        )}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <DataTable columns={columns} data={trialBalanceData} itemsPerPage={20} />
          <div className="flex justify-between p-4 bg-gray-50 border-t border-gray-200 font-bold text-gray-800">
            <span className="w-1/3 text-right pr-6">Total</span>
            <span className="w-1/3 pl-6 text-green-700">{formatINR(totalDebit)}</span>
            <span className="w-1/3 pl-6 text-red-700">{formatINR(totalCredit)}</span>
          </div>
        </div>
      </div>
    );
  };

  // 7. Profit & Loss
  const renderProfitLoss = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KpiCard title="Total Revenue" value={formatINR(profitAndLossData.income.reduce((sum, item) => sum + item.amount, 0))} icon={FiTrendingUp} colorClass="bg-green-100 text-green-600" />
        <KpiCard title="Direct Expenses" value={formatINR(420000)} icon={FiTrendingDown} colorClass="bg-orange-100 text-orange-600" />
        <KpiCard title="Indirect Expenses" value={formatINR(profitAndLossData.expense.reduce((sum, item) => sum + item.amount, 0))} icon={FiActivity} colorClass="bg-red-100 text-red-600" />
        <KpiCard title="Net Profit" value={formatINR(470000)} icon={FiDollarSign} colorClass="bg-blue-100 text-blue-600" />
      </div>
      
      <ChartCard title="Monthly Profit Trend">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={accountsChartData.profitTrend}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis />
            <RechartsTooltip formatter={(value) => formatINR(value)} cursor={{fill: 'transparent'}} />
            <Bar dataKey="profit" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );

  // 8. Balance Sheet
  const renderBalanceSheet = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-primary-50 font-bold text-primary-800 flex items-center">
            <FiActivity className="mr-2"/> Assets
          </div>
          <div className="p-4 space-y-4">
             <div className="flex justify-between items-center border-b pb-2">
                <span className="text-gray-700">Cash</span>
                <span className="font-medium">{formatINR(45000)}</span>
             </div>
             <div className="flex justify-between items-center border-b pb-2">
                <span className="text-gray-700">Bank</span>
                <span className="font-medium">{formatINR(680000)}</span>
             </div>
             <div className="flex justify-between items-center border-b pb-2">
                <span className="text-gray-700">Debtors</span>
                <span className="font-medium">{formatINR(220000)}</span>
             </div>
             <div className="flex justify-between items-center border-b pb-2">
                <span className="text-gray-700">Fixed Assets</span>
                <span className="font-medium">{formatINR(1500000)}</span>
             </div>
          </div>
          <div className="p-4 bg-gray-50 border-t border-gray-200 font-bold flex justify-between text-lg text-gray-800">
            <span>Total Assets</span>
            <span>{formatINR(45000 + 680000 + 220000 + 1500000)}</span>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-red-50 font-bold text-red-800 flex items-center">
            <FiFileText className="mr-2"/> Liabilities
          </div>
          <div className="p-4 space-y-4">
             <div className="flex justify-between items-center border-b pb-2">
                <span className="text-gray-700">Creditors</span>
                <span className="font-medium">{formatINR(115000)}</span>
             </div>
             <div className="flex justify-between items-center border-b pb-2">
                <span className="text-gray-700">Loans</span>
                <span className="font-medium">{formatINR(500000)}</span>
             </div>
             <div className="flex justify-between items-center border-b pb-2">
                <span className="text-gray-700">GST Payable</span>
                <span className="font-medium">{formatINR(85000)}</span>
             </div>
             <div className="flex justify-between items-center border-b pb-2">
                <span className="text-gray-700">TDS Payable</span>
                <span className="font-medium">{formatINR(35000)}</span>
             </div>
          </div>
          <div className="bg-gray-50 p-4 border-t border-gray-200 font-bold flex justify-between text-lg text-gray-800">
            <span>Total Liabilities</span>
            <span>{formatINR(115000 + 500000 + 85000 + 35000)}</span>
          </div>
        </div>
      </div>
    </div>
  );

  // 9. GST Reconciliation
  const renderGstRecon = () => {
    const columns = [
      { header: 'GST Type', accessor: 'gstType' },
      { header: 'Taxable Value', render: (row) => formatINR(row.taxableValue) },
      { header: 'GST Amount', render: (row) => <span className="font-bold">{formatINR(row.gstAmount)}</span> },
      { header: 'Books Value', render: (row) => formatINR(row.taxableValue) },
      { header: 'Portal Value', render: (row) => formatINR(row.taxableValue - 500) },
      { header: 'Difference', render: () => <span className="text-red-500 font-medium">{formatINR(500)}</span> },
      { 
        header: 'Return Status', 
        render: (row) => (
          <StatusBadge status={
            row.returnStatus === 'Filed' ? 'Filed' : 
            row.returnStatus === 'Pending' ? 'Pending' : 'Mismatch'
          } />
        ) 
      },
    ];
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <KpiCard title="GST Collected" value={formatINR(135000)} icon={FiFileText} colorClass="bg-blue-100 text-blue-600" />
          <KpiCard title="GST Paid ITC" value={formatINR(50000)} icon={FiFileText} colorClass="bg-green-100 text-green-600" />
          <KpiCard title="Net GST Liability" value={formatINR(85000)} icon={FiAlertCircle} colorClass="bg-pink-100 text-pink-600" />
          <KpiCard title="ITC Mismatch" value={formatINR(5000)} icon={FiRefreshCcw} colorClass="bg-red-100 text-red-600" />
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <DataTable columns={columns} data={gstReconData} />
        </div>
      </div>
    );
  };

  // 10. Bank Reconciliation
  const renderBankRecon = () => {
    const columns = [
      { header: 'Transaction Date', accessor: 'date' },
      { header: 'Bank Date', render: (row) => row.date },
      { header: 'Description', render: () => 'Bank Transfer' },
      { header: 'Book Amount', render: (row) => formatINR(row.bookAmount) },
      { header: 'Bank Amount', render: (row) => formatINR(row.bankAmount) },
      { header: 'Difference', render: (row) => <span className={row.difference > 0 ? 'text-red-600 font-medium' : 'text-gray-500'}>{formatINR(row.difference)}</span> },
      { 
        header: 'Match Status', 
        render: (row) => {
          let status = row.status === 'Reconciled' ? 'Matched' : row.status === 'Mismatch' ? 'Unmatched' : 'Pending';
          return <StatusBadge status={status} />;
        }
      },
    ];
    return (
      <div className="space-y-6 animate-fade-in">
        <DataTable columns={columns} data={bankReconData} />
      </div>
    );
  };

  // 11. Expense Tracking
  const renderExpenseTracking = () => {
    const columns = [
      { header: 'Expense Date', accessor: 'date' },
      { header: 'Expense Category', accessor: 'category' },
      { header: 'Vendor', accessor: 'vendor' },
      { header: 'Amount', render: (row) => <span className="font-bold">{formatINR(row.amount)}</span> },
      { header: 'GST', render: (row) => formatINR(row.gstAmount) },
      { header: 'Payment Status', render: (row) => <StatusBadge status={row.status} /> },
    ];
    return (
      <div className="space-y-6 animate-fade-in">
        <DataTable columns={columns} data={expenseTrackingData} />
      </div>
    );
  };

  // 12. Income Tracking
  const renderIncomeTracking = () => {
    const columns = [
      { header: 'Client Name', accessor: 'clientName' },
      { header: 'Invoice No', accessor: 'invoiceNo' },
      { header: 'Income Date', render: () => '2024-06-15' },
      { header: 'Amount', render: (row) => <span className="font-bold">{formatINR(row.invoiceAmount)}</span> },
      { header: 'GST', render: (row) => formatINR(row.gst) },
      { header: 'Received Status', render: (row) => <StatusBadge status={row.status} /> },
    ];
    return (
      <div className="space-y-6 animate-fade-in">
        <DataTable columns={columns} data={incomeTrackingData} />
      </div>
    );
  };

  // Cash Book
  const renderCashBook = () => {
    const columns = [
      { header: 'Date', accessor: 'date' },
      { header: 'Voucher Number', accessor: 'voucherNo' },
      { header: 'Particulars', accessor: 'particulars' },
      { header: 'Receipt', render: (row) => <span className="text-green-600">{row.receipt > 0 ? formatINR(row.receipt) : '-'}</span> },
      { header: 'Payment', render: (row) => <span className="text-red-600">{row.payment > 0 ? formatINR(row.payment) : '-'}</span> },
      { header: 'Balance', render: (row) => <span className="font-bold">{formatINR(row.balance)}</span> },
    ];
    return <DataTable columns={columns} data={cashBookData} />;
  };

  // Bank Book
  const renderBankBook = () => {
    const columns = [
      { header: 'Date', accessor: 'date' },
      { header: 'Bank Name', accessor: 'bankName' },
      { header: 'Voucher Number', accessor: 'voucherNo' },
      { header: 'Deposit', render: (row) => <span className="text-green-600">{row.deposit > 0 ? formatINR(row.deposit) : '-'}</span> },
      { header: 'Withdrawal', render: (row) => <span className="text-red-600">{row.withdrawal > 0 ? formatINR(row.withdrawal) : '-'}</span> },
      { header: 'Balance', render: (row) => <span className="font-bold">{formatINR(row.balance)}</span> },
    ];
    return <DataTable columns={columns} data={bankBookData} />;
  };

  // Day Book
  const renderDayBook = () => {
    const columns = [
      { header: 'Date', accessor: 'date' },
      { header: 'Voucher Number', accessor: 'voucherNo' },
      { header: 'Transaction Type', accessor: 'transactionType' },
      { header: 'Debit', render: (row) => <span className="text-green-600">{row.debit > 0 ? formatINR(row.debit) : '-'}</span> },
      { header: 'Credit', render: (row) => <span className="text-red-600">{row.credit > 0 ? formatINR(row.credit) : '-'}</span> },
      { header: 'Narration', accessor: 'narration' },
    ];
    return <DataTable columns={columns} data={dayBookData} />;
  };

  // 13. Monthly Closing
  const renderMonthlyClosing = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { task: 'Bank Reconciliation Completed', status: 'Completed' },
          { task: 'GST Reconciliation Completed', status: 'Completed' },
          { task: 'Journal Entries Posted', status: 'Pending' },
          { task: 'Trial Balance Verified', status: 'Completed' },
          { task: 'P&L Generated', status: 'Pending' },
          { task: 'Balance Sheet Generated', status: 'Pending' }
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="font-medium text-gray-800 pr-4">{item.task}</div>
              {item.status === 'Completed' ? 
                <FiCheckCircle className="text-green-500 w-6 h-6 flex-shrink-0" /> : 
                <FiAlertCircle className="text-orange-400 w-6 h-6 flex-shrink-0" />
              }
            </div>
            <div className="pt-3 border-t border-gray-50 flex justify-between items-center">
              <span className="text-xs text-gray-500">Status</span>
              <StatusBadge status={item.status} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // 14. Financial Reports
  const renderFinancialReports = () => {
    const reports = [
      'Trial Balance Report', 'Profit & Loss Report', 'Balance Sheet Report',
      'GST Report', 'TDS Report', 'Ledger Report', 'Cash Flow Report', 'Client-wise Accounting Report'
    ];
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
        {reports.map((report, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center text-center hover:shadow-md transition-all hover:-translate-y-1">
            <div className="bg-primary-50 p-4 rounded-full mb-4">
              <FiFileText className="w-8 h-8 text-primary-600" />
            </div>
            <h4 className="font-bold text-gray-800 mb-5">{report}</h4>
            <div className="flex gap-2 w-full mt-auto">
              <button onClick={() => toast.success(`Viewing ${report}`)} className="flex-1 py-2 bg-primary-50 hover:bg-primary-100 text-primary-700 rounded-lg text-sm font-semibold transition-colors">View</button>
              <button onClick={() => toast.success(`${report} exported`)} className="flex-1 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg text-sm font-semibold transition-colors border border-gray-200">Export</button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6 w-full pb-10">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center"><FiBook className="mr-3 text-primary-600"/> Accounting & Bookkeeping</h2>
          <p className="text-sm text-gray-500 mt-1">Professional CA firm accounting and financial management dashboard.</p>
        </div>
      </div>

      {/* 1. Top Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <KpiCard title="Bank Balance" value={formatINR(680000)} icon={FiBook} colorClass="bg-blue-100 text-blue-600" />
        <KpiCard title="Cash Balance" value={formatINR(45000)} icon={FiDollarSign} colorClass="bg-emerald-100 text-emerald-600" />
        <KpiCard title="GST Payable" value={formatINR(85000)} icon={FiFileText} colorClass="bg-pink-100 text-pink-600" />
        <KpiCard title="TDS Payable" value={formatINR(35000)} icon={FiFileText} colorClass="bg-purple-100 text-purple-600" />
        <KpiCard title="Accounts Receivable" value={formatINR(220000)} icon={FiTrendingUp} colorClass="bg-indigo-100 text-indigo-600" />
        <KpiCard title="Accounts Payable" value={formatINR(115000)} icon={FiTrendingDown} colorClass="bg-orange-100 text-orange-600" />
        <KpiCard title="Monthly Income" value={formatINR(1250000)} icon={FiActivity} colorClass="bg-green-100 text-green-600" />
        <KpiCard title="Monthly Expenses" value={formatINR(780000)} icon={FiActivity} colorClass="bg-red-100 text-red-600" />
        <KpiCard title="Net Profit" value={formatINR(470000)} icon={FiPieChart} colorClass="bg-teal-100 text-teal-600" />
        <KpiCard title="Pending Reconciliations" value="12" icon={FiRefreshCcw} colorClass="bg-yellow-100 text-yellow-600" />
      </div>

      {/* 2. Global Filters */}
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center mb-4 text-sm font-bold text-gray-800">
          <FiFilter className="mr-2 text-primary-600" /> Global Filters
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div>
             <label className="block text-xs font-medium text-gray-500 mb-1">Client</label>
             <select className="w-full border border-gray-300 rounded-lg p-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500">
               <option>All Clients</option>
               <option>ABC Textiles Pvt Ltd</option>
               <option>Green Traders</option>
             </select>
          </div>
          <div>
             <label className="block text-xs font-medium text-gray-500 mb-1">Financial Year</label>
             <select className="w-full border border-gray-300 rounded-lg p-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500">
               <option>FY 2024-2025</option>
               <option>FY 2023-2024</option>
             </select>
          </div>
          <div>
             <label className="block text-xs font-medium text-gray-500 mb-1">Month</label>
             <select className="w-full border border-gray-300 rounded-lg p-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500">
               <option>All Months</option>
               <option>June</option>
               <option>May</option>
             </select>
          </div>
          <div>
             <label className="block text-xs font-medium text-gray-500 mb-1">Tax Type</label>
             <select className="w-full border border-gray-300 rounded-lg p-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500">
               <option>All Taxes</option>
               <option>GST</option>
               <option>TDS</option>
             </select>
          </div>
          <div>
             <label className="block text-xs font-medium text-gray-500 mb-1">Account Type</label>
             <select className="w-full border border-gray-300 rounded-lg p-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500">
               <option>All Accounts</option>
               <option>Assets</option>
               <option>Liabilities</option>
               <option>Income</option>
               <option>Expenses</option>
             </select>
          </div>
          <div>
             <label className="block text-xs font-medium text-gray-500 mb-1">Status</label>
             <select className="w-full border border-gray-300 rounded-lg p-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500">
               <option>All Status</option>
               <option>Completed</option>
               <option>Pending</option>
             </select>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between mt-5 pt-4 border-t border-gray-100">
          <div className="flex gap-3">
            <button onClick={() => toast.success("Filters applied")} className="bg-primary-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-primary-700 transition-colors shadow-sm">Apply Filters</button>
            <button onClick={() => toast.success("Filters reset")} className="bg-gray-100 text-gray-700 px-5 py-2 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors">Reset</button>
          </div>
          <div className="flex gap-3 mt-3 md:mt-0">
            <button onClick={() => toast.success("Exported to Excel")} className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-semibold flex items-center transition-colors shadow-sm">
              <FiDownload className="mr-2 text-gray-500" /> Export Excel
            </button>
            <button onClick={() => toast.success("Exported to PDF")} className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-semibold flex items-center transition-colors shadow-sm">
              <FiDownload className="mr-2 text-gray-500" /> Export PDF
            </button>
          </div>
        </div>
      </div>

      {/* 3. Accounting Tabs */}
      <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-100 flex flex-wrap gap-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
              activeTab === tab 
              ? 'bg-primary-600 text-white shadow-md transform scale-105' 
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-4 min-h-[400px]">
        {activeTab === 'Ledger Management' && renderLedger()}
        {activeTab === 'Journal Entries' && renderJournal()}
        {activeTab === 'Trial Balance' && renderTrialBalance()}
        {activeTab === 'Profit & Loss' && renderProfitLoss()}
        {activeTab === 'Balance Sheet' && renderBalanceSheet()}
        {activeTab === 'GST Reconciliation' && renderGstRecon()}
        {activeTab === 'Bank Reconciliation' && renderBankRecon()}
        {activeTab === 'Expense Tracking' && renderExpenseTracking()}
        {activeTab === 'Income Tracking' && renderIncomeTracking()}
        {activeTab === 'Cash Book' && renderCashBook()}
        {activeTab === 'Bank Book' && renderBankBook()}
        {activeTab === 'Day Book' && renderDayBook()}
        {activeTab === 'Monthly Closing' && renderMonthlyClosing()}
        {activeTab === 'Financial Reports' && renderFinancialReports()}
      </div>

      {/* Add Ledger Entry Modal */}
      <Modal isOpen={isLedgerModalOpen} onClose={() => setIsLedgerModalOpen(false)} title="Add Ledger Entry" fullScreen={true}>
        <div className="flex flex-col h-full">
          <form className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {/* Form fields simplified for brevity as original, keeping structure */}
            <div>
              <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Entry Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Voucher Number</label><input type="text" defaultValue="VCH-004" disabled className="w-full border border-gray-300 bg-gray-50 rounded-lg p-2" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Entry Date <span className="text-red-500">*</span></label><input type="date" className="w-full border border-gray-300 rounded-lg p-2" /></div>
              </div>
            </div>
          </form>
          <div className="pt-4 mt-auto flex justify-end space-x-3 border-t bg-white">
            <button type="button" onClick={() => setIsLedgerModalOpen(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50">Cancel</button>
            <button type="button" onClick={() => { setIsLedgerModalOpen(false); toast.success("Entry saved successfully!"); }} className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700">Save Entry</button>
          </div>
        </div>
      </Modal>

      {/* Add Journal Entry Modal */}
      <Modal isOpen={isJournalModalOpen} onClose={() => setIsJournalModalOpen(false)} title="Add Journal Entry" fullScreen={true}>
        <div className="flex flex-col h-full">
          <form className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
            <div>
              <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-4">Entry Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Journal Number</label><input type="text" defaultValue="JV-004" disabled className="w-full border border-gray-300 bg-gray-50 rounded-lg p-2" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Entry Date <span className="text-red-500">*</span></label><input type="date" className="w-full border border-gray-300 rounded-lg p-2" /></div>
              </div>
            </div>
          </form>
          <div className="pt-4 mt-auto flex justify-end space-x-3 border-t bg-white">
            <button type="button" onClick={() => setIsJournalModalOpen(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50">Cancel</button>
            <button type="button" onClick={() => { setIsJournalModalOpen(false); toast.success("Journal entry saved!"); }} className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700">Save Entry</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Accounts;
