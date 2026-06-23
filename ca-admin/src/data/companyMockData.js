// Multi-Company Mock Data for Dashboard Support - Custom CA Client Workspaces

export const companiesList = [
  { id: 'all', name: 'All Companies', type: 'All' },
  { id: 'abc-textiles', name: 'ABC Textiles Pvt Ltd', type: 'Company', theme: 'indigo' },
  { id: 'green-traders', name: 'Green Traders', type: 'Partnership', theme: 'emerald' },
  { id: 'murugan-stores', name: 'Sri Murugan Stores', type: 'Proprietorship', theme: 'rose' },
  { id: 'rk-constructions', name: 'RK Constructions', type: 'LLP', theme: 'slate' }
];

export const overallDashboardData = {
  summary: {
    totalCompanies: 4,
    totalClients: 4,
    activeClients: 4,
    totalRevenue: 450000,
    pendingTasks: 28,
    appointments: 15
  },
  monthlyGrowth: [
    { month: 'Jan', Clients: 2, Companies: 2 },
    { month: 'Feb', Clients: 3, Companies: 3 },
    { month: 'Mar', Clients: 3, Companies: 3 },
    { month: 'Apr', Clients: 4, Companies: 4 },
    { month: 'May', Clients: 4, Companies: 4 },
    { month: 'Jun', Clients: 4, Companies: 4 }
  ],
  revenueOverview: [
    { month: 'Jan', Revenue: 80000 },
    { month: 'Feb', Revenue: 110000 },
    { month: 'Mar', Revenue: 130000 },
    { month: 'Apr', Revenue: 155000 },
    { month: 'May', Revenue: 184000 },
    { month: 'Jun', Revenue: 450000 }
  ],
  clientDistribution: [
    { name: 'ABC Textiles Pvt Ltd', value: 250000, color: '#4f46e5' },
    { name: 'Green Traders', value: 120000, color: '#10b981' },
    { name: 'Sri Murugan Stores', value: 50000, color: '#f43f5e' },
    { name: 'RK Constructions', value: 30000, color: '#64748b' }
  ],
  recentActivities: [
    { id: 1, text: "GSTR-3B approved for ABC Textiles Pvt Ltd", company: "ABC Textiles Pvt Ltd", time: "10 mins ago", type: "success" },
    { id: 2, text: "Tax audit initiated for Green Traders", company: "Green Traders", time: "1 hour ago", type: "info" },
    { id: 3, text: "TDS challan generated for RK Constructions", company: "RK Constructions", time: "3 hours ago", type: "warning" },
    { id: 4, text: "Corporate ITR draft finalized for Sri Murugan Stores", company: "Sri Murugan Stores", time: "Yesterday", type: "success" }
  ],
  latestUpdates: [
    { id: 1, title: "Income Tax Portal Schema Update", content: "New pre-filled ITR forms schema released for corporate filers.", date: "22 Jun 2026" },
    { id: 2, title: "GST Circular 204/2026", content: "Clarification issued regarding input tax credit on corporate services.", date: "18 Jun 2026" },
    { id: 3, title: "TDS Filing Window Extension", content: "Quarterly TDS return submission deadline extended by 15 days.", date: "15 Jun 2026" }
  ],
  notifications: [
    { id: 1, message: "5 pending filings are approaching due date this week.", read: false },
    { id: 2, message: "CA Office System maintenance scheduled on Sunday, 2:00 AM.", read: true }
  ]
};

export const companyDashboardData = {
  'abc-textiles': {
    name: 'ABC Textiles Pvt Ltd',
    type: 'Company',
    logoColor: 'text-indigo-600 bg-indigo-50 border-indigo-100',
    stats: {
      totalClients: 1,
      activeProjects: 4, // Active Audits/Filings
      revenueGenerated: 250000,
      pendingTasks: 8,
      upcomingAppointments: 3
    },
    monthlyPerformance: [
      { name: 'Jan', value: 85 },
      { name: 'Feb', value: 88 },
      { name: 'Mar', value: 90 },
      { name: 'Apr', value: 92 },
      { name: 'May', value: 95 },
      { name: 'Jun', value: 98 }
    ],
    revenueTrend: [
      { month: 'Jan', Revenue: 35000 },
      { month: 'Feb', Revenue: 40000 },
      { month: 'Mar', Revenue: 42000 },
      { month: 'Apr', Revenue: 45000 },
      { month: 'May', Revenue: 50000 },
      { month: 'Jun', Revenue: 250000 }
    ],
    clientGrowth: [
      { name: 'Jan', Transactions: 120 },
      { name: 'Feb', Transactions: 135 },
      { name: 'Mar', Transactions: 150 },
      { name: 'Apr', Transactions: 165 },
      { name: 'May', Transactions: 180 },
      { name: 'Jun', Transactions: 200 }
    ],
    recentActivities: [
      { id: 1, text: "GSTR-3B monthly compliance return submitted", time: "2 hours ago" },
      { id: 2, text: "PF & ESI monthly ledger reconciliation completed", time: "4 hours ago" },
      { id: 3, text: "Board meeting resolutions drafted for ROC", time: "1 day ago" }
    ],
    upcomingEvents: [
      { id: 1, title: "Statutory Audit Review Meeting", date: "26 Jun 2026", time: "10:30 AM" },
      { id: 2, title: "Quarterly Financial Overview", date: "30 Jun 2026", time: "02:00 PM" }
    ],
    tasks: [
      { id: 1, title: "Submit Monthly GSTR-1 Return", status: "Completed", priority: "High" },
      { id: 2, title: "File Form AOC-4 with ROC Registrar", status: "Pending", priority: "High" }
    ]
  },
  'green-traders': {
    name: 'Green Traders',
    type: 'Partnership',
    logoColor: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    stats: {
      totalClients: 1,
      activeProjects: 3, // Active Audits/Filings
      revenueGenerated: 120000,
      pendingTasks: 5,
      upcomingAppointments: 2
    },
    monthlyPerformance: [
      { name: 'Jan', value: 75 },
      { name: 'Feb', value: 80 },
      { name: 'Mar', value: 82 },
      { name: 'Apr', value: 85 },
      { name: 'May', value: 88 },
      { name: 'Jun', value: 92 }
    ],
    revenueTrend: [
      { month: 'Jan', Revenue: 15000 },
      { month: 'Feb', Revenue: 18000 },
      { month: 'Mar', Revenue: 20000 },
      { month: 'Apr', Revenue: 22000 },
      { month: 'May', Revenue: 25000 },
      { month: 'Jun', Revenue: 120000 }
    ],
    clientGrowth: [
      { name: 'Jan', Transactions: 80 },
      { name: 'Feb', Transactions: 85 },
      { name: 'Mar', Transactions: 92 },
      { name: 'Apr', Transactions: 98 },
      { name: 'May', Transactions: 105 },
      { name: 'Jun', Transactions: 110 }
    ],
    recentActivities: [
      { id: 1, text: "Partnership tax audit checklist verified", time: "1 hour ago" },
      { id: 2, text: "GST ITC-04 job work statement uploaded", time: "5 hours ago" },
      { id: 3, text: "Advance Tax calculation summary signed", time: "2 days ago" }
    ],
    upcomingEvents: [
      { id: 1, title: "Tax Audit Planning Session", date: "24 Jun 2026", time: "11:00 AM" },
      { id: 2, title: "Partner Capital Account Reconciliation", date: "28 Jun 2026", time: "03:30 PM" }
    ],
    tasks: [
      { id: 1, title: "Upload GSTR-2B ITC Mismatch Report", status: "Pending", priority: "High" },
      { id: 2, title: "Submit Quarterly TDS Form 26Q", status: "In Progress", priority: "Medium" }
    ]
  },
  'murugan-stores': {
    name: 'Sri Murugan Stores',
    type: 'Proprietorship',
    logoColor: 'text-rose-600 bg-rose-50 border-rose-100',
    stats: {
      totalClients: 1,
      activeProjects: 2, // Active Audits/Filings
      revenueGenerated: 50000,
      pendingTasks: 4,
      upcomingAppointments: 1
    },
    monthlyPerformance: [
      { name: 'Jan', value: 70 },
      { name: 'Feb', value: 72 },
      { name: 'Mar', value: 75 },
      { name: 'Apr', value: 78 },
      { name: 'May', value: 80 },
      { name: 'Jun', value: 85 }
    ],
    revenueTrend: [
      { month: 'Jan', Revenue: 8000 },
      { month: 'Feb', Revenue: 9000 },
      { month: 'Mar', Revenue: 9500 },
      { month: 'Apr', Revenue: 10000 },
      { month: 'May', Revenue: 11000 },
      { month: 'Jun', Revenue: 50000 }
    ],
    clientGrowth: [
      { name: 'Jan', Transactions: 40 },
      { name: 'Feb', Transactions: 45 },
      { name: 'Mar', Transactions: 48 },
      { name: 'Apr', Transactions: 52 },
      { name: 'May', Transactions: 55 },
      { name: 'Jun', Transactions: 60 }
    ],
    recentActivities: [
      { id: 1, text: "Shop license renewal compliance completed", time: "Yesterday" },
      { id: 2, text: "Quarterly composition scheme taxes calculated", time: "3 days ago" },
      { id: 3, text: "ITR-3 tax computed for proprietor", time: "4 days ago" }
    ],
    upcomingEvents: [
      { id: 1, title: "Proprietor Tax Advisory Checkup", date: "25 Jun 2026", time: "04:00 PM" },
      { id: 2, title: "GST Composition Tax Review", date: "29 Jun 2026", time: "10:00 AM" }
    ],
    tasks: [
      { id: 1, title: "File CMP-08 Quarterly GST Return", status: "In Progress", priority: "Medium" },
      { id: 2, title: "Verify Annual Purchase Ledgers", status: "Pending", priority: "High" }
    ]
  },
  'rk-constructions': {
    name: 'RK Constructions',
    type: 'LLP',
    logoColor: 'text-slate-700 bg-slate-50 border-slate-100',
    stats: {
      totalClients: 1,
      activeProjects: 3, // Active Audits/Filings
      revenueGenerated: 30000,
      pendingTasks: 6,
      upcomingAppointments: 2
    },
    monthlyPerformance: [
      { name: 'Jan', value: 80 },
      { name: 'Feb', value: 82 },
      { name: 'Mar', value: 85 },
      { name: 'Apr', value: 86 },
      { name: 'May', value: 88 },
      { name: 'Jun', value: 90 }
    ],
    revenueTrend: [
      { month: 'Jan', Revenue: 4000 },
      { month: 'Feb', Revenue: 4500 },
      { month: 'Mar', Revenue: 5000 },
      { month: 'Apr', Revenue: 5200 },
      { month: 'May', Revenue: 5500 },
      { month: 'Jun', Revenue: 30000 }
    ],
    clientGrowth: [
      { name: 'Jan', Transactions: 50 },
      { name: 'Feb', Transactions: 55 },
      { name: 'Mar', Transactions: 60 },
      { name: 'Apr', Transactions: 62 },
      { name: 'May', Transactions: 65 },
      { name: 'Jun', Transactions: 70 }
    ],
    recentActivities: [
      { id: 1, text: "LLP agreement amendments uploaded to MCA portal", time: "10 mins ago" },
      { id: 2, text: "TDS challans reconciled for subcontractor payouts", time: "5 hours ago" },
      { id: 3, text: "Annual Form 11 return drafted", time: "1 day ago" }
    ],
    upcomingEvents: [
      { id: 1, title: "LLP Annual ROC Filing Consultation", date: "27 Jun 2026", time: "11:30 AM" },
      { id: 2, title: "TDS Compliance Audit checkup", date: "02 Jul 2026", time: "09:30 AM" }
    ],
    tasks: [
      { id: 1, title: "Reconcile Subcontractor Ledgers", status: "Completed", priority: "Low" },
      { id: 2, title: "File Form 8 Accounts & Solvency Return", status: "Pending", priority: "High" }
    ]
  }
};
