import React, { useState, useEffect } from 'react';
import { 
  companiesList, 
  overallDashboardData, 
  companyDashboardData 
} from '../data/companyMockData';
import { kpiData, chartData, calendarDeadlinesData } from '../data/mockData';
import { 
  FiUsers, FiDollarSign, FiFileText, FiClock, 
  FiCheckSquare, FiAlertCircle, FiActivity, FiBriefcase,
  FiCalendar, FiPieChart, FiTrendingUp, FiChevronDown,
  FiLayers, FiHeart, FiShield, FiInfo, FiBell, FiCheck,
  FiChevronRight, FiUser
} from 'react-icons/fi';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, 
  Legend, PieChart, Pie, Cell, LineChart, Line, ResponsiveContainer, AreaChart, Area
} from 'recharts';

// Skeleton UI Components for smooth transitions
const CardSkeleton = () => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm animate-pulse space-y-4">
    <div className="flex justify-between items-center">
      <div className="h-4 bg-slate-200 rounded w-1/3"></div>
      <div className="h-8 w-8 bg-slate-100 rounded-xl"></div>
    </div>
    <div className="space-y-2">
      <div className="h-7 bg-slate-200 rounded w-1/2"></div>
      <div className="h-3 bg-slate-100 rounded w-2/3"></div>
    </div>
  </div>
);

const ChartSkeleton = () => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm animate-pulse space-y-4">
    <div className="h-5 bg-slate-200 rounded w-1/4"></div>
    <div className="h-64 bg-slate-55 rounded-xl w-full flex items-end p-4 gap-3">
      <div className="w-full bg-slate-200/50 rounded h-1/3"></div>
      <div className="w-full bg-slate-200/50 rounded h-1/2"></div>
      <div className="w-full bg-slate-200/50 rounded h-2/3"></div>
      <div className="w-full bg-slate-200/50 rounded h-1/3"></div>
      <div className="w-full bg-slate-200/50 rounded h-3/4"></div>
    </div>
  </div>
);

const PanelSkeleton = () => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm animate-pulse space-y-4">
    <div className="h-5 bg-slate-200 rounded w-1/3"></div>
    <div className="space-y-4">
      {[1, 2, 3].map(i => (
        <div key={i} className="flex justify-between items-center py-2 border-b border-slate-50">
          <div className="space-y-2 flex-1">
            <div className="h-4 bg-slate-200 rounded w-2/3"></div>
            <div className="h-3 bg-slate-100 rounded w-1/2"></div>
          </div>
          <div className="h-5 bg-slate-150 rounded w-12"></div>
        </div>
      ))}
    </div>
  </div>
);

const HeaderSkeleton = () => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm animate-pulse flex items-center gap-4">
    <div className="w-16 h-16 bg-slate-200 rounded-2xl"></div>
    <div className="space-y-2 flex-1">
      <div className="h-6 bg-slate-200 rounded w-1/4"></div>
      <div className="h-4 bg-slate-100 rounded w-1/12"></div>
    </div>
  </div>
);

const recentFilingsMock = [
  { id: 1, client: 'ABC Textiles Pvt Ltd', type: 'GSTR-3B', period: 'May 2026', dueDate: '20 Jun 2026', status: 'Filed', staff: 'Priya Sharma' },
  { id: 2, client: 'Green Traders', type: 'GSTR-1', period: 'May 2026', dueDate: '11 Jun 2026', status: 'Filed', staff: 'Arun Kumar' },
  { id: 3, client: 'Sri Murugan Stores', type: 'GSTR-3B', period: 'May 2026', dueDate: '20 Jun 2026', status: 'In Progress', staff: 'Meena Devi' },
  { id: 4, client: 'RK Constructions', type: 'GSTR-1', period: 'May 2026', dueDate: '11 Jun 2026', status: 'Overdue', staff: 'Priya Sharma' },
  { id: 5, client: 'ABC Textiles Pvt Ltd', type: 'PF Return', period: 'May 2026', dueDate: '15 Jun 2026', status: 'Filed', staff: 'Arun Kumar' }
];

const getStatusBadge = (status) => {
  switch (status) {
    case 'Filed':
    case 'Completed':
      return <span className="px-2.5 py-1 text-[10px] font-black uppercase rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">Filed</span>;
    case 'In Progress':
      return <span className="px-2.5 py-1 text-[10px] font-black uppercase rounded-full bg-blue-50 text-blue-700 border border-blue-200">In Progress</span>;
    case 'Pending':
      return <span className="px-2.5 py-1 text-[10px] font-black uppercase rounded-full bg-amber-50 text-amber-700 border border-amber-200">Pending</span>;
    case 'Overdue':
      return <span className="px-2.5 py-1 text-[10px] font-black uppercase rounded-full bg-rose-50 text-rose-700 border border-rose-200 animate-pulse">Overdue</span>;
    default:
      return <span className="px-2.5 py-1 text-[10px] font-black uppercase rounded-full bg-slate-50 text-slate-700 border border-slate-200">{status}</span>;
  }
};

const getRiskBadge = (priority) => {
  switch (priority) {
    case 'High':
      return <span className="px-2 py-0.5 text-[9px] font-extrabold uppercase rounded bg-rose-55 text-rose-700 border border-rose-200">High</span>;
    case 'Medium':
      return <span className="px-2 py-0.5 text-[9px] font-extrabold uppercase rounded bg-amber-55 text-amber-700 border border-amber-200">Medium</span>;
    case 'Low':
      return <span className="px-2 py-0.5 text-[9px] font-extrabold uppercase rounded bg-emerald-55 text-emerald-700 border border-emerald-200">Low</span>;
    default:
      return <span className="px-2 py-0.5 text-[9px] font-extrabold uppercase rounded bg-slate-55 text-slate-700 border border-slate-200">{priority}</span>;
  }
};

const STATUS_COLORS = {
  'Filed': '#10b981',
  'Pending': '#f59e0b',
  'In Progress': '#3b82f6'
};

const Dashboard = () => {
  const [selectedCompanyId, setSelectedCompanyId] = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  
  // Triggers loading skeleton when company changes
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500); // 500ms smooth simulation
    return () => clearTimeout(timer);
  }, [selectedCompanyId]);

  const activeCompany = companiesList.find(c => c.id === selectedCompanyId);
  const companyData = selectedCompanyId !== 'all' ? companyDashboardData[selectedCompanyId] : null;

  // Custom colors for charts
  const THEME_ACCENTS = {
    indigo: '#4f46e5',
    emerald: '#10b981',
    rose: '#f43f5e',
    slate: '#475569'
  };

  const currentThemeColor = selectedCompanyId !== 'all' && companyData && activeCompany
    ? THEME_ACCENTS[activeCompany.theme] || '#4f46e5'
    : '#4f46e5';

  // Domain Badge design helper for CA Client Workspaces
  const getDomainBadge = (type) => {
    switch (type) {
      case 'Company':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-indigo-50 text-indigo-700 border border-indigo-200">
            <FiLayers size={11} /> Private Limited Company
          </span>
        );
      case 'Partnership':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-emerald-50 text-emerald-700 border border-emerald-200">
            <FiUsers size={11} /> Partnership Firm
          </span>
        );
      case 'Proprietorship':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-rose-50 text-rose-700 border border-rose-200">
            <FiUser size={11} /> Sole Proprietorship
          </span>
        );
      case 'LLP':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-slate-50 text-slate-700 border border-slate-200">
            <FiShield size={11} /> Limited Liability Partnership
          </span>
        );
      default:
        return null;
    }
  };

  const getDomainIcon = (type) => {
    switch (type) {
      case 'Company': return <FiLayers size={24} />;
      case 'Partnership': return <FiUsers size={24} />;
      case 'Proprietorship': return <FiUser size={24} />;
      case 'LLP': return <FiShield size={24} />;
      default: return <FiBriefcase size={24} />;
    }
  };

  const getActiveLabel = (type) => {
    switch (type) {
      case 'Company': return 'Active Projects';
      case 'Partnership': return 'Active Audits';
      case 'Proprietorship': return 'Active Returns';
      case 'LLP': return 'Active Filings';
      default: return 'Active Projects';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header & Dropdown Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">System Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">
            {selectedCompanyId === 'all' 
              ? 'Consolidated operational overview across all registered companies.'
              : `Real-time management dashboard for ${companyData?.name || 'selected workspace'}.`
            }
          </p>
        </div>

        {/* Company/Client Selector Dropdown */}
        <div className="relative w-full sm:w-64">
          <label className="absolute -top-2 left-3 bg-white px-1.5 text-[9px] font-black text-slate-400 uppercase tracking-widest z-10">
            Switch Workspace
          </label>
          <div className="relative">
            <select
              value={selectedCompanyId}
              onChange={(e) => setSelectedCompanyId(e.target.value)}
              className="w-full bg-slate-55 border border-slate-200 text-slate-700 font-bold rounded-xl pl-4 pr-10 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all cursor-pointer appearance-none shadow-sm"
            >
              {companiesList.map((company) => (
                <option key={company.id} value={company.id}>
                  {company.name} {company.type !== 'All' ? `(${company.type})` : ''}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
              <FiChevronDown size={16} />
            </div>
          </div>
        </div>
      </div>

      {/* RENDER VIEW: SKELETON OR ACTUAL CONTENT */}
      {isLoading ? (
        <div className="space-y-6">
          {/* Header Skeleton if Company Specific */}
          {selectedCompanyId !== 'all' && <HeaderSkeleton />}

          {/* Cards Grid Skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].slice(0, selectedCompanyId === 'all' ? 8 : 5).map(i => (
              <CardSkeleton key={i} />
            ))}
          </div>

          {/* Charts Row Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8">
              <ChartSkeleton />
            </div>
            <div className="lg:col-span-4">
              <ChartSkeleton />
            </div>
            <div className="lg:col-span-6">
              <ChartSkeleton />
            </div>
            <div className="lg:col-span-6">
              <ChartSkeleton />
            </div>
          </div>

          {/* Panels Row Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <PanelSkeleton />
            <PanelSkeleton />
            <PanelSkeleton />
          </div>
        </div>
      ) : (
        <>
          {/* ========================================================================= */}
          {/* 1. OVERALL VIEW (ALL COMPANIES SELECTED)                                  */}
          {/* ========================================================================= */}
          {selectedCompanyId === 'all' && (
            <div className="space-y-6">
              
              {/* Summary Cards (8 KPI cards in 4x2 grid) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Total Clients */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 border-t-4 border-t-blue-500 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Total Clients</span>
                    <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                      <FiUsers size={14} />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-3xl font-black text-slate-800 leading-none">
                      4
                    </h3>
                  </div>
                </div>

                {/* Revenue This Month */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 border-t-4 border-t-emerald-500 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Revenue This Month</span>
                    <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <FiDollarSign size={14} />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-3xl font-black text-slate-800 leading-none">
                      ₹{(kpiData.revenueThisMonth / 100000).toFixed(1)}L
                    </h3>
                  </div>
                </div>

                {/* Outstanding Invoices */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 border-t-4 border-t-rose-500 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Outstanding Invoices</span>
                    <div className="w-8 h-8 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center">
                      <FiAlertCircle size={14} />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-3xl font-black text-slate-800 leading-none">
                      ₹{(kpiData.outstandingInvoices / 100000).toFixed(2)}L
                    </h3>
                  </div>
                </div>

                {/* Filing Completion % */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 border-t-4 border-t-purple-500 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Filing Completion %</span>
                    <div className="w-8 h-8 rounded-full bg-purple-50 text-purple-650 flex items-center justify-center">
                      <FiClock size={14} />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-3xl font-black text-slate-800 leading-none">
                      {kpiData.filingCompletionPercent}%
                    </h3>
                  </div>
                </div>

                {/* GST Due */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 border-t-4 border-t-amber-500 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">GST Due This Month</span>
                    <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
                      <FiFileText size={14} />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-3xl font-black text-slate-800 leading-none">
                      {kpiData.gstDueThisMonth}
                    </h3>
                  </div>
                </div>

                {/* ITR Due */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 border-t-4 border-t-blue-500 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">ITR Due This Month</span>
                    <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                      <FiFileText size={14} />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-3xl font-black text-slate-800 leading-none">
                      {kpiData.itrDueThisMonth}
                    </h3>
                  </div>
                </div>

                {/* TDS Due */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 border-t-4 border-t-pink-500 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">TDS Due This Month</span>
                    <div className="w-8 h-8 rounded-full bg-pink-50 text-pink-655 flex items-center justify-center">
                      <FiFileText size={14} />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-3xl font-black text-slate-800 leading-none">
                      {kpiData.tdsDueThisMonth}
                    </h3>
                  </div>
                </div>

                {/* Upcoming Deadlines */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 border-t-4 border-t-orange-500 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Upcoming Deadlines</span>
                    <div className="w-8 h-8 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center">
                      <FiCalendar size={14} />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-3xl font-black text-slate-800 leading-none">
                      {kpiData.upcomingDeadlines}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* GST / ITR / TDS Filing Trend (Line Chart) */}
                <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">GST / ITR / TDS Filing Trend</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Filing compliance trajectory per stream over current semester</p>
                  </div>
                  <ResponsiveContainer width="100%" height={260}>
                    <LineChart data={chartData.filingTrend}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                      <YAxis stroke="#94a3b8" fontSize={11} />
                      <RechartsTooltip />
                      <Legend />
                      <Line type="monotone" dataKey="GST" stroke="#4f46e5" strokeWidth={2.5} activeDot={{ r: 6 }} />
                      <Line type="monotone" dataKey="ITR" stroke="#10b981" strokeWidth={2.5} activeDot={{ r: 6 }} />
                      <Line type="monotone" dataKey="TDS" stroke="#f59e0b" strokeWidth={2.5} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Filing Status Distribution (Donut Chart) */}
                <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-1">Filing Status Distribution</h4>
                    <p className="text-xs text-slate-400">Filing returns breakdown by operational status</p>
                  </div>
                  <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-around gap-4 mt-4">
                    <ResponsiveContainer width={150} height={150} className="flex-shrink-0">
                      <PieChart>
                        <Pie
                          data={chartData.filingStatus}
                          cx="50%"
                          cy="50%"
                          innerRadius={45}
                          outerRadius={68}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {chartData.filingStatus.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.name] || '#64748b'} />
                          ))}
                        </Pie>
                        <RechartsTooltip formatter={(v) => `${v} Filings`} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-2 text-left">
                      {chartData.filingStatus.map((entry) => (
                        <div key={entry.name} className="flex items-center gap-2 text-xs">
                          <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: STATUS_COLORS[entry.name] }}></span>
                          <span className="text-slate-650 font-bold">{entry.name}:</span>
                          <span className="text-slate-800 font-black">{entry.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Monthly Revenue Trend (Bar Chart) */}
                <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Monthly Revenue Trend</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Professional billing collection metrics</p>
                  </div>
                  <ResponsiveContainer width="100%" height={240}>
                    <BarChart data={chartData.monthlyRevenue}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                      <YAxis stroke="#94a3b8" fontSize={11} formatter={(v) => `₹${v/1000}k`} />
                      <RechartsTooltip formatter={(v) => `₹${v.toLocaleString()}`} />
                      <Bar dataKey="revenue" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Staff Workload (Horizontal Bar Chart) */}
                <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Staff Workload</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Assigned active client compliance cases (%)</p>
                  </div>
                  <ResponsiveContainer width="100%" height={240}>
                    <BarChart 
                      data={chartData.staffWorkload} 
                      layout="vertical"
                      margin={{ left: 10, right: 10, top: 0, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                      <XAxis type="number" stroke="#94a3b8" fontSize={11} domain={[0, 100]} formatter={(v) => `${v}%`} />
                      <YAxis type="category" dataKey="name" stroke="#94a3b8" fontSize={11} />
                      <RechartsTooltip formatter={(v) => `${v}%`} />
                      <Bar dataKey="workload" fill="#f43f5e" radius={[0, 6, 6, 0]} barSize={16} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Lists / Tables Section */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                
                {/* Recent Filings */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="flex justify-between items-center mb-5 border-b border-slate-50 pb-3">
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                      <FiActivity className="text-indigo-600" />
                      <span>Recent Filings</span>
                    </h4>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 text-slate-400 text-[10px] font-black uppercase tracking-wider">
                          <th className="pb-3 pl-2">Client</th>
                          <th className="pb-3">Type</th>
                          <th className="pb-3">Period</th>
                          <th className="pb-3">Due Date</th>
                          <th className="pb-3">Status</th>
                          <th className="pb-3 pr-2">Staff</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50 text-xs">
                        {recentFilingsMock.map((filing) => (
                          <tr key={filing.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="py-3.5 pl-2 font-bold text-slate-800">{filing.client}</td>
                            <td className="py-3.5"><span className="font-semibold text-slate-650">{filing.type}</span></td>
                            <td className="py-3.5 text-slate-500 font-semibold">{filing.period}</td>
                            <td className="py-3.5 text-slate-500 font-semibold">{filing.dueDate}</td>
                            <td className="py-3.5">{getStatusBadge(filing.status)}</td>
                            <td className="py-3.5 pr-2 font-bold text-slate-600">{filing.staff}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Upcoming Deadlines */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="flex justify-between items-center mb-5 border-b border-slate-50 pb-3">
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                      <FiCalendar className="text-indigo-600" />
                      <span>Upcoming Deadlines</span>
                    </h4>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 text-slate-400 text-[10px] font-black uppercase tracking-wider">
                          <th className="pb-3 pl-2">Client</th>
                          <th className="pb-3">Compliance</th>
                          <th className="pb-3">Due Date</th>
                          <th className="pb-3">Days Left</th>
                          <th className="pb-3">Risk Level</th>
                          <th className="pb-3 pr-2">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50 text-xs">
                        {calendarDeadlinesData.slice(0, 5).map((dl) => {
                          const isOverdue = dl.daysLeft < 0;
                          return (
                            <tr key={dl.id} className="hover:bg-slate-50/50 transition-colors">
                              <td className="py-3.5 pl-2 font-bold text-slate-800">{dl.clientName}</td>
                              <td className="py-3.5">
                                <span className="font-bold text-indigo-600">{dl.complianceType}</span>
                                <span className="text-[10px] text-slate-450 ml-1">({dl.filingType})</span>
                              </td>
                              <td className="py-3.5 text-slate-500 font-semibold">{dl.dueDate}</td>
                              <td className="py-3.5">
                                <span className={`font-black ${isOverdue ? 'text-rose-600' : 'text-slate-600'}`}>
                                  {isOverdue ? `${Math.abs(dl.daysLeft)} Days Overdue` : `${dl.daysLeft} Days Left`}
                                </span>
                              </td>
                              <td className="py-3.5">{getRiskBadge(dl.priority)}</td>
                              <td className="py-3.5 pr-2">{getStatusBadge(dl.status)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ========================================================================= */}
          {/* 2. COMPANY-SPECIFIC VIEW                                                  */}
          {/* ========================================================================= */}
          {selectedCompanyId !== 'all' && companyData && (
            <div className="space-y-6">
              
              {/* Company Header Banner */}
              <div className="bg-white p-6 rounded-2xl border border-slate-150 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center shadow-inner flex-shrink-0 ${companyData?.logoColor || ''}`}>
                    {getDomainIcon(companyData?.type)}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-800 tracking-tight leading-snug">{companyData?.name || ''}</h2>
                    <div className="mt-2">
                      {getDomainBadge(companyData?.type)}
                    </div>
                  </div>
                </div>
                <div className="bg-slate-50 border border-slate-150 px-4 py-2.5 rounded-xl text-xs text-right">
                  <span className="text-slate-400 font-bold block">Filing Agent</span>
                  <span className="font-extrabold text-slate-700 mt-0.5 block">CA Office System Assigned</span>
                </div>
              </div>

              {/* Company Statistics Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                
                {/* Clients */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Clients</span>
                    <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-100 text-slate-600 flex items-center justify-center">
                      <FiUsers size={14} />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-2xl font-black text-slate-855 leading-none">
                      {(companyData?.stats?.totalClients || 0).toLocaleString()}
                    </h3>
                    <p className="text-[10px] text-slate-400 mt-1 font-bold">Registered</p>
                  </div>
                </div>

                {/* Active Projects / Cases */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      {getActiveLabel(companyData?.type)}
                    </span>
                    <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-100 text-slate-600 flex items-center justify-center">
                      <FiActivity size={14} />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-2xl font-black text-slate-855 leading-none">
                      {companyData?.stats?.activeProjects || 0}
                    </h3>
                    <p className="text-[10px] text-emerald-600 font-bold mt-1">▲ In Progress</p>
                  </div>
                </div>

                {/* Revenue Generated */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Revenue</span>
                    <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-100 text-slate-600 flex items-center justify-center">
                      <FiDollarSign size={14} />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-2xl font-black text-slate-855 leading-none">
                      ₹{((companyData?.stats?.revenueGenerated || 0) / 100000).toFixed(1)}L
                    </h3>
                    <p className="text-[10px] text-slate-400 mt-1 font-bold">₹{(companyData?.stats?.revenueGenerated || 0).toLocaleString()}</p>
                  </div>
                </div>

                {/* Pending Tasks */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending Tasks</span>
                    <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-100 text-slate-600 flex items-center justify-center">
                      <FiCheckSquare size={14} />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-2xl font-black text-slate-855 leading-none">
                      {companyData?.stats?.pendingTasks || 0}
                    </h3>
                    <p className="text-[10px] text-rose-500 font-bold mt-1">Assigned</p>
                  </div>
                </div>

                {/* Upcoming Appointments */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Appointments</span>
                    <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-100 text-slate-600 flex items-center justify-center">
                      <FiCalendar size={14} />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-2xl font-black text-slate-855 leading-none">
                      {companyData?.stats?.upcomingAppointments || 0}
                    </h3>
                    <p className="text-[10px] text-slate-400 mt-1 font-bold">Scheduled</p>
                  </div>
                </div>
              </div>

              {/* Monthly Performance Chart (Full-width) */}
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <div className="mb-6">
                  <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Monthly Performance Chart</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Filing & operational efficacy score (%) over current semester</p>
                </div>
                <ResponsiveContainer width="100%" height={260}>
                  <AreaChart data={companyData?.monthlyPerformance || []}>
                    <defs>
                      <linearGradient id="companyPerfGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={currentThemeColor} stopOpacity={0.2}/>
                        <stop offset="95%" stopColor={currentThemeColor} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                    <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 100]} formatter={(v) => `${v}%`} />
                    <RechartsTooltip formatter={(v) => `${v}%`} />
                    <Area type="monotone" dataKey="value" stroke={currentThemeColor} strokeWidth={2.5} fillOpacity={1} fill="url(#companyPerfGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Revenue Trend & Client Growth Charts (Side by Side) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Revenue Trend Chart */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Revenue Trend Chart</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Monthly revenue contribution trajectory</p>
                  </div>
                  <ResponsiveContainer width="100%" height={240}>
                    <BarChart data={companyData?.revenueTrend || []}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                      <YAxis stroke="#94a3b8" fontSize={11} formatter={(v) => `₹${v/1000}k`} />
                      <RechartsTooltip formatter={(v) => `₹${v.toLocaleString()}`} />
                      <Bar dataKey="Revenue" fill={currentThemeColor} radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Client Growth Chart */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Client Growth Chart</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Timeline metric of overall onboarded database</p>
                  </div>
                  <ResponsiveContainer width="100%" height={240}>
                    <LineChart data={companyData?.clientGrowth || []}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                      <YAxis stroke="#94a3b8" fontSize={11} />
                      <RechartsTooltip />
                      <Line 
                        type="monotone" 
                        dataKey={Object.keys(companyData?.clientGrowth?.[0] || {}).find(k => k !== 'name') || 'value'} 
                        stroke={currentThemeColor} 
                        strokeWidth={2.5} 
                        activeDot={{ r: 6 }} 
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Company Activity Panel Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Recent Activities */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
                  <div className="border-b border-slate-50 pb-3 mb-4">
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                      <FiActivity className="text-slate-500 animate-pulse" />
                      <span>Recent Activities</span>
                    </h4>
                  </div>
                  <div className="space-y-4 flex-1">
                    {(companyData?.recentActivities || []).map((act) => (
                      <div key={act.id} className="flex items-start gap-3 text-xs">
                        <span className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0 bg-slate-400" />
                        <div>
                          <p className="font-bold text-slate-700 leading-snug">{act.text}</p>
                          <span className="text-[10px] text-slate-400 mt-1 block font-semibold">
                            {act.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Upcoming Events */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
                  <div className="border-b border-slate-50 pb-3 mb-4">
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                      <FiCalendar className="text-slate-500" />
                      <span>Upcoming Events</span>
                    </h4>
                  </div>
                  <div className="space-y-3.5 flex-1">
                    {(companyData?.upcomingEvents || []).map((evt) => (
                      <div key={evt.id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-xs flex justify-between items-center">
                        <div>
                          <h5 className="font-bold text-slate-800 leading-snug">{evt.title}</h5>
                          <span className="text-[10px] text-slate-400 font-semibold mt-1 block">
                            {evt.date} · {evt.time}
                          </span>
                        </div>
                        <FiChevronRight className="text-slate-400" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Task Summary */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
                  <div className="border-b border-slate-50 pb-3 mb-4">
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                      <FiCheckSquare className="text-slate-500" />
                      <span>Task Summary</span>
                    </h4>
                  </div>
                  <div className="space-y-3 flex-1">
                    {(companyData?.tasks || []).map((task) => (
                      <div key={task.id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-xs flex flex-col gap-2">
                        <div className="flex justify-between items-start">
                          <h5 className="font-bold text-slate-800 leading-snug flex-1 pr-2">{task.title}</h5>
                          <span className={`text-[8.5px] font-black uppercase px-2 py-0.5 rounded ${
                            task.priority === 'High' ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}>
                            {task.priority}
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-[10px] border-t border-slate-200/50 pt-2 font-semibold">
                          <span className="text-slate-400">Status</span>
                          <span className={task.status === 'Completed' ? 'text-emerald-600' : 'text-amber-600'}>
                            {task.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          )}
        </>
      )}

    </div>
  );
};

export default Dashboard;
