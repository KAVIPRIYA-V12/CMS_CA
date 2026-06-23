export const kpiData = {
  totalClients: 145,
  revenueThisMonth: 450000,
  pendingFilings: 28,
  documentsPending: 56,
  pendingTasks: 35,
  recentFilings: 12,
  gstDueThisMonth: 15,
  itrDueThisMonth: 45,
  tdsDueThisMonth: 8,
  outstandingInvoices: 130000,
  filingCompletionPercent: 78,
  upcomingDeadlines: 24
};

export const clientsData = [
  { id: 'C-001', name: 'Ramesh Kumar', businessName: 'ABC Textiles Pvt Ltd', businessType: 'Company', pan: 'ABCDE1234F', gstin: '33ABCDE1234F1Z5', tan: 'CHEA12345B', mobile: '9876543210', email: 'ramesh@abctextiles.com', address: '12, Anna Salai', city: 'Chennai', state: 'Tamil Nadu', pincode: '600002', assignedManager: 'Ravi Kumar', assignedStaff: 'Priya Sharma', complianceStatus: 'Pending', billingStatus: 'Paid', status: 'Active', services: ['GST', 'ITR'], dueDate: 'GST: 20 Jun 2026', documentStatus: 'Received', outstandingAmount: 0 },
  { id: 'C-002', name: 'Suresh Raina', businessName: 'Green Traders', businessType: 'Partnership', pan: 'FGHIJ5678K', gstin: '33FGHIJ5678K1Z2', tan: 'CHEG56789H', mobile: '9876543211', email: 'suresh@greentraders.in', address: '45, Mount Road', city: 'Chennai', state: 'Tamil Nadu', pincode: '600004', assignedManager: 'Ravi Kumar', assignedStaff: 'Arun Kumar', complianceStatus: 'Filed', billingStatus: 'Pending', status: 'Active', services: ['GST', 'Audit'], dueDate: 'GST: 11 Jun 2026', documentStatus: 'Pending', outstandingAmount: 5000 },
  { id: 'C-003', name: 'Murugan M', businessName: 'Sri Murugan Stores', businessType: 'Proprietorship', pan: 'KLMNO9012P', gstin: '33KLMNO9012P1Z9', tan: 'CHEM90123N', mobile: '9876543212', email: 'murugan@srimurugan.com', address: '8, T Nagar', city: 'Chennai', state: 'Tamil Nadu', pincode: '600017', assignedManager: 'Ravi Kumar', assignedStaff: 'Meena Devi', complianceStatus: 'Overdue', billingStatus: 'Partial', status: 'Inactive', services: ['ITR', 'TDS'], dueDate: 'ITR: 31 Jul 2026', documentStatus: 'Missing', outstandingAmount: 12500 },
  { id: 'C-004', name: 'Karthik R', businessName: 'RK Constructions', businessType: 'LLP', pan: 'QRSTU3456V', gstin: '33QRSTU3456V1Z4', tan: 'CHER34567S', mobile: '9876543213', email: 'karthik@rkconstructions.in', address: '22, Adyar', city: 'Chennai', state: 'Tamil Nadu', pincode: '600020', assignedManager: 'Ravi Kumar', assignedStaff: 'Priya Sharma', complianceStatus: 'Filed', billingStatus: 'Paid', status: 'Active', services: ['Bookkeeping', 'TDS'], dueDate: 'TDS: 07 Jul 2026', documentStatus: 'Received', outstandingAmount: 25000 }
];

export const complianceGstData = [
  { id: 'GST-001', clientName: 'ABC Textiles Pvt Ltd', gstin: '33ABCDE1234F1Z5', returnType: 'GSTR-3B', filingPeriod: 'May 2024', dueDate: '2024-06-20', filingDate: '-', assignedStaff: 'Priya Sharma', arnNumber: '-', lateFee: 0, status: 'Pending' },
  { id: 'GST-002', clientName: 'Green Traders', gstin: '33FGHIJ5678K1Z2', returnType: 'GSTR-1', filingPeriod: 'May 2024', dueDate: '2024-06-11', filingDate: '2024-06-10', assignedStaff: 'Arun Kumar', arnNumber: 'AA123456789', lateFee: 0, status: 'Filed' },
  { id: 'GST-003', clientName: 'RK Constructions', gstin: '33QRSTU3456V1Z4', returnType: 'GSTR-9', filingPeriod: 'FY 2023-24', dueDate: '2024-12-31', filingDate: '-', assignedStaff: 'Meena Devi', arnNumber: '-', lateFee: 0, status: 'In Progress' }
];

export const complianceItrData = [
  { id: 'ITR-001', clientName: 'Suresh Raina', pan: 'FGHIJ5678K', assessmentYear: '2024-25', returnType: 'ITR-3', dueDate: '2024-07-31', filingDate: '-', acknowledgementNo: '-', taxPayable: 15000, refundAmount: 0, status: 'In Progress', assignedStaff: 'Arun Kumar' },
  { id: 'ITR-002', clientName: 'RK Constructions', pan: 'QRSTU3456V', assessmentYear: '2024-25', returnType: 'ITR-5', dueDate: '2024-10-31', filingDate: '-', acknowledgementNo: '-', taxPayable: 50000, refundAmount: 0, status: 'Pending', assignedStaff: 'Priya Sharma' },
  { id: 'ITR-003', clientName: 'Green Traders', pan: 'FGHIJ5678K', assessmentYear: '2023-24', returnType: 'ITR-2', dueDate: '2023-07-31', filingDate: '2023-07-15', acknowledgementNo: 'ACK987654321', taxPayable: 0, refundAmount: 12500, status: 'Filed', assignedStaff: 'Ravi Kumar' }
];

export const complianceTdsData = [
  { id: 'TDS-001', clientName: 'ABC Textiles Pvt Ltd', tan: 'CHEA12345B', quarter: 'Q1', formType: '26Q', dueDate: '2024-07-31', filingDate: '-', challanNumber: '-', tdsAmount: 45000, status: 'Pending', assignedStaff: 'Priya Sharma' },
  { id: 'TDS-002', clientName: 'Sri Murugan Stores', tan: 'CHEM90123N', quarter: 'Q4', formType: '24Q', dueDate: '2024-05-31', filingDate: '2024-05-25', challanNumber: 'CHL98765', tdsAmount: 12000, status: 'Filed', assignedStaff: 'Meena Devi' },
  { id: 'TDS-003', clientName: 'Green Traders', tan: 'CHEG56789H', quarter: 'Q1', formType: '27Q', dueDate: '2024-07-31', filingDate: '-', challanNumber: '-', tdsAmount: 5000, status: 'Overdue', assignedStaff: 'Arun Kumar' }
];

export const complianceAuditData = [
  { id: 'AUD-001', clientName: 'ABC Textiles Pvt Ltd', auditType: 'Statutory Audit', financialYear: '2023-24', auditStartDate: '2024-05-01', auditDueDate: '2024-09-30', completionDate: '-', auditor: 'Meena Devi', reportStatus: 'Drafting', status: 'In Progress' },
  { id: 'AUD-002', clientName: 'Green Traders', auditType: 'Tax Audit', financialYear: '2023-24', auditStartDate: '2024-06-15', auditDueDate: '2024-10-31', completionDate: '-', auditor: 'Ravi Kumar', reportStatus: 'Pending', status: 'Pending' },
  { id: 'AUD-003', clientName: 'RK Constructions', auditType: 'GST Audit', financialYear: '2022-23', auditStartDate: '2023-11-01', auditDueDate: '2023-12-31', completionDate: '2023-12-15', auditor: 'Priya Sharma', reportStatus: 'Signed', status: 'Completed' }
];

export const complianceRocData = [
  { id: 'ROC-001', companyName: 'ABC Textiles Pvt Ltd', cin: 'U17120TN2015PTC123456', formType: 'AOC-4', financialYear: '2023-24', dueDate: '2024-10-30', filingDate: '-', srnNumber: '-', status: 'Pending', assignedStaff: 'Arun Kumar' },
  { id: 'ROC-002', companyName: 'Green Traders', cin: 'L51909TN2010PLC098765', formType: 'MGT-7', financialYear: '2023-24', dueDate: '2024-11-29', filingDate: '-', srnNumber: '-', status: 'Pending', assignedStaff: 'Meena Devi' },
  { id: 'ROC-003', companyName: 'RK Constructions', cin: 'U45200TN2018PTC234567', formType: 'DIR-3 KYC', financialYear: '2023-24', dueDate: '2024-09-30', filingDate: '2024-06-05', srnNumber: 'SRN1234567', status: 'Filed', assignedStaff: 'Priya Sharma' }
];

export const complianceNoticesData = [
  { id: 'NOT-001', clientName: 'Sri Murugan Stores', noticeType: 'Income Tax Notice', department: 'Income Tax', noticeDate: '2024-06-01', responseDueDate: '2024-06-15', assignedStaff: 'Ravi Kumar', priority: 'High', status: 'Pending' },
  { id: 'NOT-002', clientName: 'Green Traders', noticeType: 'GST Notice', department: 'State GST', noticeDate: '2024-05-20', responseDueDate: '2024-06-05', assignedStaff: 'Arun Kumar', priority: 'Medium', status: 'Overdue' },
  { id: 'NOT-003', clientName: 'ABC Textiles Pvt Ltd', noticeType: 'TDS Notice', department: 'CPC TDS', noticeDate: '2024-06-10', responseDueDate: '2024-06-25', assignedStaff: 'Meena Devi', priority: 'Low', status: 'In Progress' }
];

export const compliancePfEsiData = [
  { id: 'PFE-001', clientName: 'ABC Textiles Pvt Ltd', registrationNumber: 'TN/MAS/1234567/000', period: 'May 2024', returnType: 'PF Monthly Return', dueDate: '2024-06-15', amount: 45000, status: 'Pending', assignedStaff: 'Priya Sharma' },
  { id: 'PFE-002', clientName: 'Green Traders', registrationNumber: '51001234560001001', period: 'May 2024', returnType: 'ESI Monthly Return', dueDate: '2024-06-15', amount: 12500, status: 'Filed', assignedStaff: 'Arun Kumar' }
];

export const complianceProfTaxData = [
  { id: 'PT-001', clientName: 'ABC Textiles Pvt Ltd', registrationNumber: 'PT123456789', period: 'H1 (Apr-Sep)', returnType: 'Half Yearly Return', dueDate: '2024-10-15', amount: 15000, status: 'Pending', assignedStaff: 'Meena Devi' },
  { id: 'PT-002', clientName: 'RK Constructions', registrationNumber: 'PT987654321', period: 'H2 (Oct-Mar)', returnType: 'Half Yearly Return', dueDate: '2024-04-15', amount: 8000, status: 'Filed', assignedStaff: 'Priya Sharma' }
];

export const complianceAlertsData = [
  { id: 'ALT-001', text: 'GSTR-1 Due for ABC Textiles in 4 Days', type: 'warning' },
  { id: 'ALT-002', text: 'Income Tax Notice Response Overdue for Green Traders', type: 'danger' },
  { id: 'ALT-003', text: 'Missing Bank Statements for ITR Filing (Sri Murugan Stores)', type: 'warning' },
  { id: 'ALT-004', text: 'High Priority Notice received for RK Constructions', type: 'danger' }
];

export const calendarDeadlinesData = [
  { id: 'DL-001', date: '2026-06-18', clientName: 'ABC Textiles Pvt Ltd', clientType: 'Corporate', complianceType: 'GST', filingType: 'GSTR-3B', financialYear: '2025-26', dueDate: '2026-06-18', daysLeft: 2, priority: 'High', status: 'Pending', assignedStaff: 'Priya Sharma', reminderStatus: 'Reminder Sent', documentStatus: 'Pending', notes: 'Waiting for sales data' },
  { id: 'DL-002', date: '2026-06-20', clientName: 'Green Traders', clientType: 'Partnership', complianceType: 'TDS', filingType: '24Q', financialYear: '2025-26', dueDate: '2026-06-20', daysLeft: 4, priority: 'Medium', status: 'In Progress', assignedStaff: 'Arun Kumar', reminderStatus: 'Reminder Pending', documentStatus: 'Received', notes: 'Processing challans' },
  { id: 'DL-003', date: '2026-07-31', clientName: 'Sri Murugan Stores', clientType: 'Individual', complianceType: 'ITR', filingType: 'ITR-3', financialYear: '2025-26', dueDate: '2026-07-31', daysLeft: 45, priority: 'Medium', status: 'Pending', assignedStaff: 'Meena Devi', reminderStatus: 'Client Not Responded', documentStatus: 'Missing', notes: 'Need bank statements' },
  { id: 'DL-004', date: '2026-06-11', clientName: 'RK Constructions', clientType: 'LLP', complianceType: 'GST', filingType: 'GSTR-1', financialYear: '2025-26', dueDate: '2026-06-11', daysLeft: -5, priority: 'High', status: 'Overdue', assignedStaff: 'Priya Sharma', reminderStatus: 'Reminder Sent', documentStatus: 'Pending', notes: 'Client missing in action' },
  { id: 'DL-005', date: '2026-06-15', clientName: 'ABC Textiles Pvt Ltd', clientType: 'Corporate', complianceType: 'PF', filingType: 'PF Return', financialYear: '2025-26', dueDate: '2026-06-15', daysLeft: -1, priority: 'High', status: 'Overdue', assignedStaff: 'Arun Kumar', reminderStatus: 'Reminder Sent', documentStatus: 'Received', notes: 'Filing today' },
  { id: 'DL-006', date: '2026-06-30', clientName: 'Green Traders', clientType: 'Partnership', complianceType: 'ROC', filingType: 'DIR-3 KYC', financialYear: '2025-26', dueDate: '2026-06-30', daysLeft: 14, priority: 'Low', status: 'Completed', assignedStaff: 'Meena Devi', reminderStatus: 'Documents Received', documentStatus: 'Received', notes: 'Filed successfully' }
];

export const staffComplianceLoadData = [
  { id: 'SCL-001', staffName: 'Priya Sharma', totalAssigned: 45, pending: 12, completed: 30, overdue: 3 },
  { id: 'SCL-002', staffName: 'Arun Kumar', totalAssigned: 38, pending: 8, completed: 28, overdue: 2 },
  { id: 'SCL-003', staffName: 'Meena Devi', totalAssigned: 52, pending: 15, completed: 32, overdue: 5 },
  { id: 'SCL-004', staffName: 'Ravi Kumar', totalAssigned: 20, pending: 5, completed: 15, overdue: 0 }
];

export const complianceCategoryBreakdownData = {
  gst: [ { name: 'Pending', value: 45 }, { name: 'Completed', value: 128 } ],
  itr: [ { name: 'Pending', value: 142 }, { name: 'Completed', value: 85 } ],
  tds: [ { name: 'Pending', value: 28 }, { name: 'Completed', value: 45 } ],
  audit: [ { name: 'Pending', value: 35 }, { name: 'Completed', value: 42 } ],
  roc: [ { name: 'Pending', value: 15 }, { name: 'Completed', value: 30 } ]
};

export const calendarNotificationsData = [
  { id: 'CN-001', type: 'Due Tomorrow', message: 'GSTR-3B for ABC Textiles', time: '10:00 AM', status: 'unread' },
  { id: 'CN-002', type: 'Overdue', message: 'GSTR-1 for RK Constructions is overdue by 5 days', time: 'Yesterday', status: 'unread' },
  { id: 'CN-003', type: 'Missing Document', message: 'Bank statements missing for Sri Murugan Stores', time: '2 Days Ago', status: 'read' },
  { id: 'CN-004', type: 'Follow-up', message: 'Call Green Traders for TDS Challans', time: 'Just Now', status: 'unread' }
];

export const tasksData = [
  { id: 'T-001', title: 'File GSTR-1 for May', clientName: 'ABC Textiles Pvt Ltd', complianceType: 'GST', assignedManager: 'Ravi Kumar', assignedStaff: 'Priya Sharma', dueDate: '2024-06-11', priority: 'High', status: 'In Progress', completion: 60 },
  { id: 'T-002', title: 'Prepare Balance Sheet', clientName: 'Green Traders', complianceType: 'Accounting', assignedManager: 'Ravi Kumar', assignedStaff: 'Arun Kumar', dueDate: '2024-06-15', priority: 'Medium', status: 'Pending', completion: 0 },
  { id: 'T-003', title: 'Verify TDS Challans', clientName: 'Sri Murugan Stores', complianceType: 'TDS', assignedManager: 'Ravi Kumar', assignedStaff: 'Meena Devi', dueDate: '2024-06-10', priority: 'Low', status: 'Review', completion: 90 }
];

export const invoiceKpiData = {
  totalInvoices: 450,
  paidInvoices: 380,
  pendingInvoices: 45,
  partialPayments: 15,
  overdueInvoices: 10,
  totalAmount: 12500000,
  amountReceived: 10500000,
  outstandingAmount: 2000000,
  gstCollected: 1890000
};

export const invoiceAlertsData = [
  { id: 'IA-001', type: 'Overdue', message: 'INV-24-005 for RK Constructions overdue by 15 days', amount: 50000 },
  { id: 'IA-002', type: 'Partial', message: 'Follow up with Green Traders for balance payment', amount: 12500 },
  { id: 'IA-003', type: 'Pending', message: '5 invoices pending payment for >30 days', amount: 150000 },
  { id: 'IA-004', type: 'GST', message: 'Total GST collected this month: ₹1.5L', amount: 0 }
];

export const invoiceAnalyticsData = {
  monthlyAmount: [
    { name: 'Jan', amount: 1500000 },
    { name: 'Feb', amount: 1800000 },
    { name: 'Mar', amount: 2500000 },
    { name: 'Apr', amount: 1200000 },
    { name: 'May', amount: 2100000 },
    { name: 'Jun', amount: 1850000 }
  ],
  paidVsPending: [
    { name: 'Paid', value: 85 },
    { name: 'Pending', value: 10 },
    { name: 'Partial', value: 3 },
    { name: 'Overdue', value: 2 },
    { name: 'Cancelled', value: 1 }
  ],
  serviceRevenue: [
    { name: 'Audit', value: 4500000 },
    { name: 'GST', value: 3200000 },
    { name: 'ITR', value: 2100000 },
    { name: 'Book', value: 1800000 },
    { name: 'Other', value: 900000 }
  ],
  outstandingByClient: [
    { name: 'ABC Textiles', amount: 450000 },
    { name: 'RK Const.', amount: 320000 },
    { name: 'Green Traders', amount: 210000 },
    { name: 'Murugan', amount: 150000 }
  ]
};

export const invoicesData = [
  { id: 'INV-001', invoiceNo: 'INV-24-001', clientName: 'ABC Textiles Pvt Ltd', serviceType: 'Audit Service', invoiceDate: '2026-05-01', dueDate: '2026-05-15', amount: 50000, gstPercent: 18, cgst: 4500, sgst: 4500, igst: 0, gstAmount: 9000, discount: 0, totalAmount: 59000, paidAmount: 59000, balanceAmount: 0, paymentStatus: 'Paid', notes: 'Statutory Audit FY 25-26' },
  { id: 'INV-002', invoiceNo: 'INV-24-002', clientName: 'Green Traders', serviceType: 'GST Filing', invoiceDate: '2026-06-01', dueDate: '2026-06-15', amount: 10000, gstPercent: 18, cgst: 900, sgst: 900, igst: 0, gstAmount: 1800, discount: 500, totalAmount: 11300, paidAmount: 0, balanceAmount: 11300, paymentStatus: 'Pending', notes: 'GST Returns May 2026' },
  { id: 'INV-003', invoiceNo: 'INV-24-003', clientName: 'Sri Murugan Stores', serviceType: 'ITR Filing', invoiceDate: '2026-04-01', dueDate: '2026-04-15', amount: 15000, gstPercent: 18, cgst: 1350, sgst: 1350, igst: 0, gstAmount: 2700, discount: 0, totalAmount: 17700, paidAmount: 10000, balanceAmount: 7700, paymentStatus: 'Partial', notes: 'ITR-3 Filing' },
  { id: 'INV-004', invoiceNo: 'INV-24-004', clientName: 'RK Constructions', serviceType: 'Tax Consultation', invoiceDate: '2026-05-20', dueDate: '2026-05-30', amount: 25000, gstPercent: 18, cgst: 0, sgst: 0, igst: 4500, gstAmount: 4500, discount: 0, totalAmount: 29500, paidAmount: 0, balanceAmount: 29500, paymentStatus: 'Overdue', notes: 'Consultation on new property tax.' },
  { id: 'INV-005', invoiceNo: 'INV-24-005', clientName: 'ABC Textiles Pvt Ltd', serviceType: 'Bookkeeping', invoiceDate: '2026-06-10', dueDate: '2026-06-25', amount: 12000, gstPercent: 18, cgst: 1080, sgst: 1080, igst: 0, gstAmount: 2160, discount: 0, totalAmount: 14160, paidAmount: 0, balanceAmount: 14160, paymentStatus: 'Pending', notes: 'Monthly bookkeeping June 2026' },
  { id: 'INV-006', invoiceNo: 'INV-24-006', clientName: 'Green Traders', serviceType: 'ROC Filing', invoiceDate: '2026-03-15', dueDate: '2026-03-30', amount: 5000, gstPercent: 18, cgst: 450, sgst: 450, igst: 0, gstAmount: 900, discount: 0, totalAmount: 5900, paidAmount: 0, balanceAmount: 5900, paymentStatus: 'Cancelled', notes: 'ROC Filing delayed' }
];

export const paymentKpiData = {
  totalReceived: 14500000,
  outstandingAmount: 3200000,
  overduePayments: 15,
  partiallyPaid: 8,
  pendingPayments: 24,
  todaysCollection: 45000,
  thisMonthCollection: 1250000,
  failedPayments: 3,
  refunds: 2,
  advancePayments: 5
};

export const paymentAlertsData = [
  { id: 'PA-001', type: 'Overdue', message: 'Follow up with ABC Textiles for ₹50,000 pending since May 15.', time: '2 hrs ago' },
  { id: 'PA-002', type: 'Partial', message: 'Green Traders has a balance of ₹11,300 on INV-24-002.', time: 'Yesterday' },
  { id: 'PA-003', type: 'Cheque Pending', message: 'Cheque CHQ-998877 from Murugan Stores awaiting clearance.', time: '2 days ago' },
  { id: 'PA-004', type: 'Failed', message: 'UPI transaction TXN-8877 failed for RK Constructions.', time: '3 days ago' }
];

export const paymentAnalyticsData = {
  monthlyCollections: [
    { name: 'Jan', amount: 1200000 },
    { name: 'Feb', amount: 1500000 },
    { name: 'Mar', amount: 2200000 },
    { name: 'Apr', amount: 1100000 },
    { name: 'May', amount: 1800000 },
    { name: 'Jun', amount: 1250000 }
  ],
  paidVsOutstanding: [
    { name: 'Received', value: 82 },
    { name: 'Outstanding', value: 18 }
  ],
  paymentModes: [
    { name: 'Bank Transfer', value: 45 },
    { name: 'UPI', value: 30 },
    { name: 'Cheque', value: 15 },
    { name: 'Cash', value: 5 },
    { name: 'Card', value: 5 }
  ],
  overdueByClient: [
    { name: 'ABC Textiles', amount: 120000 },
    { name: 'RK Const.', amount: 85000 },
    { name: 'Green Traders', amount: 45000 },
    { name: 'Murugan', amount: 25000 }
  ]
};

export const paymentsData = [
  { id: 'PAY-001', clientName: 'ABC Textiles Pvt Ltd', invoiceNo: 'INV-24-001', invoiceAmount: 59000, amountPaid: 59000, balanceAmount: 0, paymentMode: 'Bank Transfer', paymentDate: '2026-05-10', dueDate: '2026-05-15', receiptNo: 'RCT-001', transactionRef: 'NEFT-HDFC123456', status: 'Completed' },
  { id: 'PAY-002', clientName: 'Sri Murugan Stores', invoiceNo: 'INV-24-003', invoiceAmount: 17700, amountPaid: 10000, balanceAmount: 7700, paymentMode: 'UPI', paymentDate: '2026-04-20', dueDate: '2026-04-15', receiptNo: 'RCT-002', transactionRef: 'UPI-987654321', status: 'Partial' },
  { id: 'PAY-003', clientName: 'Green Traders', invoiceNo: 'INV-24-002', invoiceAmount: 11300, amountPaid: 0, balanceAmount: 11300, paymentMode: '-', paymentDate: '-', dueDate: '2026-06-15', receiptNo: '-', transactionRef: '-', status: 'Pending' },
  { id: 'PAY-004', clientName: 'RK Constructions', invoiceNo: 'INV-24-004', invoiceAmount: 29500, amountPaid: 0, balanceAmount: 29500, paymentMode: '-', paymentDate: '-', dueDate: '2026-05-30', receiptNo: '-', transactionRef: '-', status: 'Overdue' },
  { id: 'PAY-005', clientName: 'ABC Textiles Pvt Ltd', invoiceNo: 'INV-24-005', invoiceAmount: 14160, amountPaid: 14160, balanceAmount: 0, paymentMode: 'Cheque', paymentDate: '2026-06-12', dueDate: '2026-06-25', receiptNo: '-', transactionRef: 'CHQ-554433', status: 'Pending' },
  { id: 'PAY-006', clientName: 'Green Traders', invoiceNo: 'INV-24-006', invoiceAmount: 5900, amountPaid: 5900, balanceAmount: 0, paymentMode: 'UPI', paymentDate: '2026-03-20', dueDate: '2026-03-30', receiptNo: 'RCT-003', transactionRef: 'UPI-FAILED99', status: 'Failed' },
  { id: 'PAY-007', clientName: 'Murugan Stores', invoiceNo: 'INV-24-007', invoiceAmount: 8500, amountPaid: 8500, balanceAmount: 0, paymentMode: 'Card', paymentDate: '2026-02-15', dueDate: '2026-02-28', receiptNo: 'RCT-004', transactionRef: 'CARD-1122', status: 'Refunded' }
];

export const staffKpiData = {
  totalStaff: 45,
  activeStaff: 42,
  activeTasks: 125,
  completedTasks: 850,
  highWorkloadStaff: 4,
  pendingTasks: 35,
  clientsAssigned: 120,
  staffOnLeave: 3,
  newStaffThisMonth: 2,
  avgProductivity: 92
};

export const staffAnalyticsData = {
  workloadAnalysis: [
    { name: 'Ravi K.', workload: 95 },
    { name: 'Priya S.', workload: 65 },
    { name: 'Arun K.', workload: 88 },
    { name: 'Meena D.', workload: 45 },
    { name: 'Karthik', workload: 75 },
    { name: 'Sanjay', workload: 55 }
  ],
  taskCompletion: [
    { name: 'Ravi K.', completed: 150 },
    { name: 'Priya S.', completed: 85 },
    { name: 'Arun K.', completed: 110 },
    { name: 'Meena D.', completed: 60 }
  ],
  deptDistribution: [
    { name: 'Audit', value: 15 },
    { name: 'Tax', value: 12 },
    { name: 'Accounting', value: 10 },
    { name: 'Compliance', value: 8 }
  ],
  monthlyProductivity: [
    { name: 'Jan', value: 85 },
    { name: 'Feb', value: 88 },
    { name: 'Mar', value: 92 },
    { name: 'Apr', value: 87 },
    { name: 'May', value: 94 },
    { name: 'Jun', value: 95 }
  ],
  clientAllocation: [
    { name: 'Ravi K.', clients: 45 },
    { name: 'Priya S.', clients: 15 },
    { name: 'Arun K.', clients: 25 },
    { name: 'Meena D.', clients: 10 }
  ],
  pendingVsCompleted: [
    { name: 'Completed', value: 850 },
    { name: 'Pending', value: 35 },
    { name: 'In Progress', value: 90 }
  ]
};

export const staffPerformanceData = {
  topPerformer: 'Ravi Kumar (Manager)',
  highestClientCount: 'Arun Kumar (25 Clients)',
  highestTaskCompletion: 'Priya Sharma (98%)',
  lowestPendingTasks: 'Meena Devi (2)'
};

export const staffData = [
  { id: 'EMP-001', empCode: 'CA-001', name: 'Ravi Kumar', role: 'Manager', department: 'Tax', email: 'ravi@caoffice.com', mobile: '9876543220', joinedDate: '2020-01-15', assignedClients: 45, activeTasks: 12, completedTasks: 150, workload: 95, attendance: 98, status: 'Active' },
  { id: 'EMP-002', empCode: 'CA-002', name: 'Priya Sharma', role: 'Senior Accountant', department: 'Accounting', email: 'priya@caoffice.com', mobile: '9876543221', joinedDate: '2021-03-10', assignedClients: 15, activeTasks: 8, completedTasks: 85, workload: 65, attendance: 100, status: 'Active' },
  { id: 'EMP-003', empCode: 'CA-003', name: 'Arun Kumar', role: 'Audit Executive', department: 'Audit', email: 'arun@caoffice.com', mobile: '9876543222', joinedDate: '2022-06-01', assignedClients: 25, activeTasks: 15, completedTasks: 110, workload: 88, attendance: 95, status: 'Active' },
  { id: 'EMP-004', empCode: 'CA-004', name: 'Meena Devi', role: 'GST Executive', department: 'Compliance', email: 'meena@caoffice.com', mobile: '9876543223', joinedDate: '2023-01-20', assignedClients: 10, activeTasks: 5, completedTasks: 60, workload: 45, attendance: 90, status: 'On Leave' },
  { id: 'EMP-005', empCode: 'CA-005', name: 'Karthik S', role: 'Tax Consultant', department: 'Tax', email: 'karthik@caoffice.com', mobile: '9876543224', joinedDate: '2021-11-05', assignedClients: 12, activeTasks: 7, completedTasks: 90, workload: 75, attendance: 99, status: 'Active' },
  { id: 'EMP-006', empCode: 'CA-006', name: 'Sanjay V', role: 'Data Entry Operator', department: 'Accounting', email: 'sanjay@caoffice.com', mobile: '9876543225', joinedDate: '2024-02-15', assignedClients: 0, activeTasks: 25, completedTasks: 200, workload: 55, attendance: 100, status: 'Resigned' }
];

export const staffTaskData = [
  { id: 'TSK-101', clientName: 'ABC Textiles', taskType: 'GST Filing', dueDate: '2026-06-20', priority: 'High', status: 'Pending' },
  { id: 'TSK-102', clientName: 'Green Traders', taskType: 'ITR Filing', dueDate: '2026-07-31', priority: 'Medium', status: 'In Progress' },
  { id: 'TSK-103', clientName: 'Murugan Stores', taskType: 'Tax Audit', dueDate: '2026-09-30', priority: 'High', status: 'Completed' },
  { id: 'TSK-104', clientName: 'RK Const.', taskType: 'Bookkeeping', dueDate: '2026-06-15', priority: 'Low', status: 'Overdue' }
];

export const staffLeaveData = [
  { id: 'LV-001', employee: 'Meena Devi', leaveType: 'Sick Leave', fromDate: '2026-06-10', toDate: '2026-06-12', status: 'Approved' },
  { id: 'LV-002', employee: 'Arun Kumar', leaveType: 'Casual Leave', fromDate: '2026-06-25', toDate: '2026-06-26', status: 'Pending' }
];

export const documentKpiData = {
  total: 1250,
  pendingVerification: 45,
  approved: 1120,
  rejected: 12,
  expired: 18,
  expiringSoon: 26,
  missing: 34,
  storage: '45.2 GB'
};

export const documentChecklistData = [
  {
    clientName: 'ABC Textiles Pvt Ltd',
    completion: 66,
    documents: [
      { name: 'PAN Card', status: 'Received' },
      { name: 'GST Certificate', status: 'Received' },
      { name: 'Aadhaar', status: 'Received' },
      { name: 'Bank Statement', status: 'Received' },
      { name: 'Audit Report', status: 'Missing' },
      { name: 'Financial Statement', status: 'Missing' }
    ]
  },
  {
    clientName: 'Green Traders',
    completion: 100,
    documents: [
      { name: 'PAN Card', status: 'Received' },
      { name: 'GST Certificate', status: 'Received' },
      { name: 'Aadhaar', status: 'Received' },
      { name: 'Bank Statement', status: 'Received' }
    ]
  }
];

export const documentFolderData = [
  {
    clientName: 'ABC Textiles Pvt Ltd',
    folders: [
      { name: 'PAN', count: 1 },
      { name: 'GST', count: 4 },
      { name: 'ITR', count: 3 },
      { name: 'Audit', count: 2 },
      { name: 'TDS', count: 5 }
    ]
  },
  {
    clientName: 'Green Traders',
    folders: [
      { name: 'PAN', count: 1 },
      { name: 'GST', count: 2 },
      { name: 'Financial Statements', count: 1 }
    ]
  }
];

export const documentAnalyticsData = {
  byCategory: [
    { name: 'GST', value: 350 },
    { name: 'ITR', value: 280 },
    { name: 'Bank', value: 210 },
    { name: 'Audit', value: 150 },
    { name: 'KYC', value: 260 }
  ],
  verificationStatus: [
    { name: 'Verified', value: 1150 },
    { name: 'Pending', value: 85 },
    { name: 'Rejected', value: 15 }
  ],
  approvalStatus: [
    { name: 'Approved', value: 1120 },
    { name: 'Pending', value: 115 },
    { name: 'Rejected', value: 15 }
  ],
  monthlyUploads: [
    { name: 'Jan', uploads: 120 },
    { name: 'Feb', uploads: 150 },
    { name: 'Mar', uploads: 200 },
    { name: 'Apr', uploads: 180 },
    { name: 'May', uploads: 220 },
    { name: 'Jun', uploads: 280 }
  ],
  expiryTracking: [
    { name: 'Active', value: 1180 },
    { name: 'Expiring <30d', value: 26 },
    { name: 'Expired', value: 18 }
  ]
};

export const documentAlertsData = [
  { id: 'DA-001', type: 'Missing', message: 'Audit Report missing for ABC Textiles', time: '1 hr ago' },
  { id: 'DA-002', type: 'Expired', message: 'DSC Expired for Green Traders', time: 'Yesterday' },
  { id: 'DA-003', type: 'Approval', message: '5 Bank Statements awaiting approval', time: '2 hrs ago' },
  { id: 'DA-004', type: 'Verification', message: 'GST Certificates uploaded by client', time: 'Just now' }
];

export const documentAuditTrailData = [
  { id: 'AT-001', documentName: 'HDFC_May_2024.pdf', action: 'Approved', user: 'Ravi Kumar', timestamp: '2026-06-16 10:30 AM' },
  { id: 'AT-002', documentName: 'Audit_Consent.pdf', action: 'Verified', user: 'Meena Devi', timestamp: '2026-06-16 09:15 AM' },
  { id: 'AT-003', documentName: 'Purchases_May.xlsx', action: 'Uploaded', user: 'Priya Sharma', timestamp: '2026-06-15 04:45 PM' },
  { id: 'AT-004', documentName: 'DSC_Token.pdf', action: 'Rejected', user: 'Admin', timestamp: '2026-06-15 11:20 AM' }
];

export const documentsData = [
  { id: 'DOC-001', clientName: 'ABC Textiles Pvt Ltd', clientType: 'Corporate', documentCategory: 'Bank Statements', documentType: 'Bank Statement', fileName: 'HDFC_May_2024.pdf', fileSize: '2.4 MB', uploadedBy: 'Client', uploadedDate: '2026-06-01', expiryDate: '-', verificationStatus: 'Verified', approvalStatus: 'Approved', version: 'v1.0', lastUpdated: '2026-06-02', notes: 'Checked against ledger.' },
  { id: 'DOC-002', clientName: 'Green Traders', clientType: 'Partnership', documentCategory: 'GST Documents', documentType: 'Purchase Register', fileName: 'Purchases_May.xlsx', fileSize: '1.1 MB', uploadedBy: 'Priya Sharma', uploadedDate: '2026-06-05', expiryDate: '-', verificationStatus: 'Pending Verification', approvalStatus: 'Pending Approval', version: 'v1.2', lastUpdated: '2026-06-05', notes: 'Need to verify ITC claims.' },
  { id: 'DOC-003', clientName: 'Sri Murugan Stores', clientType: 'Proprietorship', documentCategory: 'Audit Documents', documentType: 'Consent Form', fileName: 'Audit_Consent.pdf', fileSize: '0.8 MB', uploadedBy: 'Manager', uploadedDate: '2026-05-10', expiryDate: '2026-06-18', verificationStatus: 'Verified', approvalStatus: 'Approved', version: 'v1.0', lastUpdated: '2026-05-11', notes: 'Signed physically.' },
  { id: 'DOC-004', clientName: 'RK Constructions', clientType: 'LLP', documentCategory: 'KYC Documents', documentType: 'DSC Token', fileName: 'DSC_Karthik.pdf', fileSize: '1.5 MB', uploadedBy: 'Client', uploadedDate: '2025-01-15', expiryDate: '2026-06-10', verificationStatus: 'Verified', approvalStatus: 'Approved', version: 'v2.0', lastUpdated: '2025-01-16', notes: 'Expired last week.' },
  { id: 'DOC-005', clientName: 'ABC Textiles Pvt Ltd', clientType: 'Corporate', documentCategory: 'PAN Documents', documentType: 'PAN Card', fileName: 'PAN_Company.pdf', fileSize: '0.5 MB', uploadedBy: 'Admin', uploadedDate: '2022-04-10', expiryDate: '-', verificationStatus: 'Verified', approvalStatus: 'Approved', version: 'v1.0', lastUpdated: '2022-04-10', notes: '-' },
  { id: 'DOC-006', clientName: 'Green Traders', clientType: 'Partnership', documentCategory: 'Financial Statements', documentType: 'Balance Sheet', fileName: 'BS_2025_26.pdf', fileSize: '3.2 MB', uploadedBy: 'Arun Kumar', uploadedDate: '2026-06-14', expiryDate: '-', verificationStatus: 'Pending Verification', approvalStatus: 'Rejected', version: 'v3.1', lastUpdated: '2026-06-15', notes: 'Missing director signatures.' }
];

export const auditLogsData = [
  { id: 'AL-001', userName: 'Admin', role: 'Super Admin', actionType: 'Client Created', module: 'Client Management', clientName: 'ABC Textiles Pvt Ltd', description: 'Admin added new corporate client', oldValue: '-', newValue: 'ABC Textiles Pvt Ltd', ipAddress: '192.168.1.1', device: 'Windows PC', browser: 'Chrome', dateTime: '2026-06-16 10:30 AM', status: 'Success' },
  { id: 'AL-002', userName: 'Ravi Kumar', role: 'Manager', actionType: 'Filing Approved', module: 'Compliance', clientName: 'Green Traders', description: 'Manager approved GSTR-1 filing', oldValue: 'Pending', newValue: 'Approved', ipAddress: '192.168.1.5', device: 'MacBook Pro', browser: 'Safari', dateTime: '2026-06-16 09:15 AM', status: 'Success' },
  { id: 'AL-003', userName: 'Priya Sharma', role: 'Staff Accountant', actionType: 'Document Uploaded', module: 'Documents', clientName: 'ABC Textiles Pvt Ltd', description: 'Staff uploaded Bank Statement', oldValue: '-', newValue: 'HDFC_Statement_May.pdf', ipAddress: '192.168.1.10', device: 'Windows PC', browser: 'Edge', dateTime: '2026-06-15 04:45 PM', status: 'Success' },
  { id: 'AL-004', userName: 'Meena Devi', role: 'GST Executive', actionType: 'Login Failed', module: 'User Management', clientName: '-', description: 'Invalid password attempt', oldValue: '-', newValue: '-', ipAddress: '192.168.1.72', device: 'MacBook Air', browser: 'Safari', dateTime: '2026-06-15 02:10 PM', status: 'Failed' },
  { id: 'AL-005', userName: 'Admin', role: 'Super Admin', actionType: 'Role Updated', module: 'Settings', clientName: '-', description: 'Updated permissions for Manager role', oldValue: 'View Only', newValue: 'Full Access', ipAddress: '192.168.1.1', device: 'Windows PC', browser: 'Chrome', dateTime: '2026-06-14 11:20 AM', status: 'Success' },
  { id: 'AL-006', userName: 'Arun Kumar', role: 'Audit Executive', actionType: 'Invoice Generated', module: 'Invoices', clientName: 'Sri Murugan Stores', description: 'Generated invoice INV-24-045', oldValue: '-', newValue: '₹ 15,000', ipAddress: '192.168.1.12', device: 'Windows Laptop', browser: 'Firefox', dateTime: '2026-06-14 09:30 AM', status: 'Success' }
];

export const notificationsData = [
  { id: 'N-001', type: 'GST Due Reminder', clientName: 'Multiple Clients', message: 'GSTR-1 due in 3 days for 15 clients', priority: 'High', date: '2024-06-08', status: 'Unread' },
  { id: 'N-002', type: 'Payment Overdue', clientName: 'Green Traders', message: 'Invoice INV-24-002 is overdue by 5 days', priority: 'Medium', date: '2024-06-03', status: 'Unread' },
  { id: 'N-003', type: 'Document Pending', clientName: 'ABC Textiles Pvt Ltd', message: 'Waiting for Q1 Bank statements', priority: 'Low', date: '2024-06-01', status: 'Read' }
];

export const chartData = {
  monthlyRevenue: [
    { name: 'Jan', revenue: 300000 },
    { name: 'Feb', revenue: 350000 },
    { name: 'Mar', revenue: 500000 },
    { name: 'Apr', revenue: 400000 },
    { name: 'May', revenue: 450000 },
    { name: 'Jun', revenue: 200000 }
  ],
  filingStatus: [
    { name: 'Filed', value: 400 },
    { name: 'Pending', value: 150 },
    { name: 'In Progress', value: 100 }
  ],
  filingTrend: [
    { name: 'Jan', GST: 120, ITR: 10, TDS: 25 },
    { name: 'Feb', GST: 125, ITR: 5, TDS: 20 },
    { name: 'Mar', GST: 130, ITR: 45, TDS: 40 },
    { name: 'Apr', GST: 120, ITR: 15, TDS: 10 },
    { name: 'May', GST: 140, ITR: 20, TDS: 30 },
    { name: 'Jun', GST: 110, ITR: 50, TDS: 15 }
  ],
  staffWorkload: [
    { name: 'Ravi', workload: 85 },
    { name: 'Priya', workload: 60 },
    { name: 'Arun', workload: 90 },
    { name: 'Meena', workload: 40 }
  ]
};

// ACCOUNTS MOCK DATA - EXTENDED
export const ledgerData = [
  { id: 'VCH-001', voucherNo: 'VCH-001', date: '2024-06-01', clientName: 'ABC Textiles Pvt Ltd', accountHead: 'Cash A/c', transactionType: 'Receipt', debit: 120000, credit: 0, balance: 120000, narration: 'Cash Sales', createdBy: 'Priya Sharma', lastUpdated: '2024-06-01', status: 'Posted' },
  { id: 'VCH-002', voucherNo: 'VCH-002', date: '2024-06-02', clientName: 'Green Traders', accountHead: 'Bank A/c', transactionType: 'Payment', debit: 0, credit: 55000, balance: 65000, narration: 'Vendor Payment', createdBy: 'Ravi Kumar', lastUpdated: '2024-06-02', status: 'Posted' },
  { id: 'VCH-003', voucherNo: 'VCH-003', date: '2024-06-05', clientName: 'ABC Textiles Pvt Ltd', accountHead: 'Rent A/c', transactionType: 'Journal', debit: 45000, credit: 0, balance: 45000, narration: 'Office Rent', createdBy: 'Arun Kumar', lastUpdated: '2024-06-05', status: 'Pending' }
];

export const journalData = [
  { id: 'JV-001', journalNo: 'JV-001', date: '2024-06-02', debitAccount: 'Salary A/c', creditAccount: 'Bank A/c', amount: 350000, narration: 'May Salaries Processing', createdBy: 'Ravi Kumar', status: 'Approved' },
  { id: 'JV-002', journalNo: 'JV-002', date: '2024-06-05', debitAccount: 'Depreciation A/c', creditAccount: 'Machinery A/c', amount: 15000, narration: 'Monthly Depreciation', createdBy: 'Priya Sharma', status: 'Pending' },
  { id: 'JV-003', journalNo: 'JV-003', date: '2024-06-10', debitAccount: 'Rent A/c', creditAccount: 'Outstanding Rent A/c', amount: 45000, narration: 'June Rent Due', createdBy: 'Arun Kumar', status: 'Approved' }
];

export const trialBalanceData = [
  { accountName: 'Cash A/c', debit: 680000, credit: 0 },
  { accountName: 'Bank A/c', debit: 1450000, credit: 0 },
  { accountName: 'Purchases A/c', debit: 270000, credit: 0 },
  { accountName: 'Rent Expense', debit: 45000, credit: 0 },
  { accountName: 'Salary Expense', debit: 350000, credit: 0 },
  { accountName: 'Debtors', debit: 220000, credit: 0 },
  { accountName: 'Creditors', debit: 0, credit: 115000 },
  { accountName: 'Sales A/c', debit: 0, credit: 1250000 },
  { accountName: 'Service Income', debit: 0, credit: 450000 },
  { accountName: 'Capital A/c', debit: 0, credit: 1200000 }
];

export const profitAndLossData = {
  income: [
    { category: 'Sales Income', amount: 1250000 },
    { category: 'Service Income', amount: 450000 },
    { category: 'Professional Fees', amount: 300000 },
    { category: 'Interest Income', amount: 25000 },
    { category: 'Other Income', amount: 15000 }
  ],
  expense: [
    { category: 'Salary', amount: 350000 },
    { category: 'Rent', amount: 120000 },
    { category: 'Electricity', amount: 25000 },
    { category: 'Internet', amount: 8000 },
    { category: 'Office Expense', amount: 45000 },
    { category: 'Audit Expense', amount: 150000 },
    { category: 'Professional Charges', amount: 75000 },
    { category: 'Miscellaneous', amount: 7000 }
  ]
};

export const balanceSheetData = {
  assets: [
    { category: 'Cash in Hand', amount: 45000 },
    { category: 'Bank Balance', amount: 680000 },
    { category: 'Debtors', amount: 220000 },
    { category: 'Fixed Assets', amount: 1500000 },
    { category: 'Investments', amount: 400000 }
  ],
  liabilities: [
    { category: 'Creditors', amount: 115000 },
    { category: 'Loans', amount: 500000 },
    { category: 'Outstanding Expenses', amount: 45000 },
    { category: 'GST Payable', amount: 85000 },
    { category: 'TDS Payable', amount: 35000 }
  ],
  capital: {
    opening: 1500000,
    currentProfit: 470000,
    drawings: 100000,
    closing: 1870000
  }
};

export const expenseTrackingData = [
  { id: 'EXP-001', date: '2024-06-01', category: 'Rent', vendor: 'DLF Cyber City', gstAmount: 18000, amount: 118000, paymentMode: 'Bank Transfer', status: 'Paid' },
  { id: 'EXP-002', date: '2024-06-05', category: 'Internet', vendor: 'Airtel', gstAmount: 1800, amount: 11800, paymentMode: 'Credit Card', status: 'Paid' },
  { id: 'EXP-003', date: '2024-06-10', category: 'Office Expense', vendor: 'Stationery Mart', gstAmount: 450, amount: 5450, paymentMode: 'Cash', status: 'Pending' }
];

export const incomeTrackingData = [
  { invoiceNo: 'INV-001', clientName: 'ABC Textiles Pvt Ltd', service: 'Audit', invoiceAmount: 150000, gst: 27000, receivedAmount: 177000, pendingAmount: 0, status: 'Paid' },
  { invoiceNo: 'INV-002', clientName: 'Green Traders', service: 'GST Filing', invoiceAmount: 25000, gst: 4500, receivedAmount: 15000, pendingAmount: 14500, status: 'Partial' },
  { invoiceNo: 'INV-003', clientName: 'Sri Murugan Stores', service: 'Bookkeeping', invoiceAmount: 40000, gst: 7200, receivedAmount: 0, pendingAmount: 47200, status: 'Pending' }
];

export const cashBookData = [
  { id: 'CB-001', date: '2024-06-01', voucherNo: 'RCP-001', particulars: 'Cash Sales', receipt: 45000, payment: 0, balance: 45000 },
  { id: 'CB-002', date: '2024-06-02', voucherNo: 'PMT-001', particulars: 'Office Supplies', receipt: 0, payment: 5450, balance: 39550 },
  { id: 'CB-003', date: '2024-06-05', voucherNo: 'RCP-002', particulars: 'Advance from Client', receipt: 15000, payment: 0, balance: 54550 }
];

export const bankBookData = [
  { id: 'BB-001', date: '2024-06-01', bankName: 'HDFC Bank', voucherNo: 'RCP-101', deposit: 150000, withdrawal: 0, balance: 150000 },
  { id: 'BB-002', date: '2024-06-03', bankName: 'HDFC Bank', voucherNo: 'PMT-101', deposit: 0, withdrawal: 45000, balance: 105000 },
  { id: 'BB-003', date: '2024-06-05', bankName: 'HDFC Bank', voucherNo: 'PMT-102', deposit: 0, withdrawal: 12000, balance: 93000 }
];

export const dayBookData = [
  { id: 'DB-001', date: '2024-06-05', voucherNo: 'JV-002', transactionType: 'Journal', debit: 15000, credit: 15000, narration: 'Monthly Depreciation' },
  { id: 'DB-002', date: '2024-06-05', voucherNo: 'RCP-002', transactionType: 'Receipt', debit: 15000, credit: 0, narration: 'Advance from Client' },
  { id: 'DB-003', date: '2024-06-05', voucherNo: 'PMT-102', transactionType: 'Payment', debit: 0, credit: 12000, narration: 'Vendor Payment' }
];

export const bankReconData = [
  { id: 'BR-001', date: '2024-06-01', bankRef: 'NEFT-1234', bookAmount: 150000, bankAmount: 150000, difference: 0, status: 'Reconciled' },
  { id: 'BR-002', date: '2024-06-03', bankRef: 'CHQ-5678', bookAmount: 45000, bankAmount: 45000, difference: 0, status: 'Reconciled' },
  { id: 'BR-003', date: '2024-06-05', bankRef: '-', bookAmount: 12000, bankAmount: 0, difference: 12000, status: 'Pending' },
  { id: 'BR-004', date: '2024-06-06', bankRef: 'IMPS-9012', bookAmount: 25000, bankAmount: 20000, difference: 5000, status: 'Mismatch' }
];

export const gstReconData = [
  { id: 'GR-001', gstType: 'IGST', taxableValue: 500000, gstAmount: 90000, returnStatus: 'Filed' },
  { id: 'GR-002', gstType: 'CGST', taxableValue: 250000, gstAmount: 22500, returnStatus: 'Pending' },
  { id: 'GR-003', gstType: 'SGST', taxableValue: 250000, gstAmount: 22500, returnStatus: 'Pending' }
];

export const tdsReconData = [
  { id: 'TR-001', deductor: 'ABC Textiles', section: '194J', amount: 150000, tdsPercent: 10, status: 'Filed' },
  { id: 'TR-002', deductor: 'Green Traders', section: '194C', amount: 250000, tdsPercent: 2, status: 'Pending' },
  { id: 'TR-003', deductor: 'Sri Murugan', section: '194H', amount: 50000, tdsPercent: 5, status: 'Filed' }
];

export const accountsChartData = {
  monthlyRevenueVsExpense: [
    { name: 'Jan', revenue: 120000, expense: 80000 },
    { name: 'Feb', revenue: 150000, expense: 95000 },
    { name: 'Mar', revenue: 200000, expense: 110000 },
    { name: 'Apr', revenue: 180000, expense: 105000 },
    { name: 'May', revenue: 220000, expense: 125000 },
    { name: 'Jun', revenue: 250000, expense: 130000 }
  ],
  profitTrend: [
    { name: 'Jan', profit: 40000 },
    { name: 'Feb', profit: 55000 },
    { name: 'Mar', profit: 90000 },
    { name: 'Apr', profit: 75000 },
    { name: 'May', profit: 95000 },
    { name: 'Jun', profit: 120000 }
  ],
  expenseCategories: [
    { name: 'Salary', value: 350000 },
    { name: 'Rent', value: 120000 },
    { name: 'Audit', value: 150000 },
    { name: 'Office', value: 45000 },
    { name: 'Other', value: 115000 }
  ],
  receivablesVsPayables: [
    { name: 'ABC Textiles', receivable: 45000, payable: 10000 },
    { name: 'Green Traders', receivable: 15000, payable: 25000 },
    { name: 'Murugan Stores', receivable: 60000, payable: 5000 },
    { name: 'RK Const.', receivable: 25000, payable: 40000 }
  ],
  gstLiability: [
    { name: 'Jan', liability: 25000 },
    { name: 'Feb', liability: 30000 },
    { name: 'Mar', liability: 45000 },
    { name: 'Apr', liability: 35000 },
    { name: 'May', liability: 50000 },
    { name: 'Jun', liability: 65000 }
  ],
  cashFlow: [
    { name: 'Jan', inflow: 150000, outflow: 100000 },
    { name: 'Feb', inflow: 180000, outflow: 120000 },
    { name: 'Mar', inflow: 250000, outflow: 180000 },
    { name: 'Apr', inflow: 210000, outflow: 150000 },
    { name: 'May', inflow: 260000, outflow: 190000 },
    { name: 'Jun', inflow: 300000, outflow: 210000 }
  ]
};

export const userKpiData = {
  totalUsers: 125,
  activeUsers: 110,
  inactiveUsers: 8,
  lockedAccounts: 7,
  managers: 12,
  staffUsers: 78,
  clientUsers: 35,
  newUsersThisMonth: 5
};

export const usersData = [
  { id: 'U-001', empId: 'EMP-001', name: 'Ravi Kumar', email: 'ravi@caoffice.com', mobile: '9876543220', role: 'CA Admin', department: 'Management', assignedClients: 'All', lastLogin: '2026-06-16 10:30 AM', loginCount: 154, status: 'Active' },
  { id: 'U-002', empId: 'EMP-002', name: 'Priya Sharma', email: 'priya@caoffice.com', mobile: '9876543221', role: 'Manager', department: 'Audit', assignedClients: '15', lastLogin: '2026-06-16 09:15 AM', loginCount: 120, status: 'Active' },
  { id: 'U-003', empId: 'EMP-003', name: 'Arun Kumar', email: 'arun@caoffice.com', mobile: '9876543222', role: 'Senior Accountant', department: 'Accounting', assignedClients: '12', lastLogin: '2026-06-15 05:45 PM', loginCount: 85, status: 'Inactive' },
  { id: 'U-004', empId: 'EMP-004', name: 'Meena Devi', email: 'meena@caoffice.com', mobile: '9876543223', role: 'GST Executive', department: 'Compliance', assignedClients: '25', lastLogin: '2026-06-10 11:20 AM', loginCount: 45, status: 'Locked' },
  { id: 'U-005', empId: 'EMP-005', name: 'Sanjay V', email: 'sanjay@caoffice.com', mobile: '9876543225', role: 'Data Entry Operator', department: 'Accounting', assignedClients: '0', lastLogin: '2026-05-20 02:10 PM', loginCount: 12, status: 'Suspended' },
  { id: 'C-001', empId: '-', name: 'Suresh Raina', email: 'suresh@greentraders.in', mobile: '9988776655', role: 'Client', department: '-', assignedClients: 'Green Traders', lastLogin: '2026-06-15 04:20 PM', loginCount: 30, status: 'Active' }
];

export const rolesData = [
  { id: 'R-001', name: 'CA Admin', usersCount: 2, description: 'Super administrator with full access to all modules and settings.', status: 'Active' },
  { id: 'R-002', name: 'Manager', usersCount: 12, description: 'Can manage clients, assign tasks, and view firm-wide reports.', status: 'Active' },
  { id: 'R-003', name: 'Senior Accountant', usersCount: 15, description: 'Full access to accounting, invoices, and payments modules.', status: 'Active' },
  { id: 'R-004', name: 'GST Executive', usersCount: 20, description: 'Access restricted to Compliance and Compliance Calendar modules.', status: 'Active' },
  { id: 'R-005', name: 'Audit Executive', usersCount: 18, description: 'Access restricted to Audit management and Client documents.', status: 'Active' },
  { id: 'R-006', name: 'Client', usersCount: 35, description: 'External user access. Can view only their own documents and status.', status: 'Active' }
];

export const clientMappingData = [
  { id: 'CM-001', userName: 'Priya Sharma', role: 'Manager', assignedClient: 'ABC Textiles Pvt Ltd', assignedServices: 'Audit, Tax', accessLevel: 'Full Access' },
  { id: 'CM-002', userName: 'Meena Devi', role: 'GST Executive', assignedClient: 'Green Traders', assignedServices: 'GST Filing', accessLevel: 'Limited Access' },
  { id: 'CM-003', userName: 'Arun Kumar', role: 'Senior Accountant', assignedClient: 'Sri Murugan Stores', assignedServices: 'Bookkeeping', accessLevel: 'Full Access' },
  { id: 'CM-004', userName: 'Suresh Raina', role: 'Client', assignedClient: 'Green Traders', assignedServices: 'All Client Services', accessLevel: 'Read Only' }
];

export const loginActivityData = [
  { id: 'LA-001', userName: 'Ravi Kumar', date: '2026-06-16', loginTime: '09:00 AM', logoutTime: 'Active', ipAddress: '192.168.1.45', device: 'Windows PC', browser: 'Chrome', status: 'Success' },
  { id: 'LA-002', userName: 'Meena Devi', date: '2026-06-16', loginTime: '09:15 AM', logoutTime: '-', ipAddress: '192.168.1.72', device: 'MacBook', browser: 'Safari', status: 'Failed' },
  { id: 'LA-003', userName: 'Meena Devi', date: '2026-06-16', loginTime: '09:18 AM', logoutTime: '-', ipAddress: '192.168.1.72', device: 'MacBook', browser: 'Safari', status: 'Locked' },
  { id: 'LA-004', userName: 'Priya Sharma', date: '2026-06-15', loginTime: '10:30 AM', logoutTime: '06:45 PM', ipAddress: '192.168.1.55', device: 'Windows PC', browser: 'Edge', status: 'Success' }
];

export const accessAuditData = [
  { id: 'AA-001', userName: 'Ravi Kumar', module: 'User Management', action: 'Update', date: '2026-06-16', time: '10:45 AM', remarks: 'Changed role of Meena Devi to Locked' },
  { id: 'AA-002', userName: 'Priya Sharma', module: 'Invoices', action: 'Create', date: '2026-06-16', time: '11:20 AM', remarks: 'Generated Invoice INV-008' },
  { id: 'AA-003', userName: 'Arun Kumar', module: 'Accounting', action: 'Delete', date: '2026-06-15', time: '04:15 PM', remarks: 'Deleted Journal Entry JV-012' },
  { id: 'AA-004', userName: 'Suresh Raina', module: 'Documents', action: 'View', date: '2026-06-15', time: '02:10 PM', remarks: 'Viewed ITR Acknowledgment' }
];

export const recentActivitiesData = [
  { id: 'RA-001', activity: 'Uploaded Bank Statement', clientName: 'ABC Textiles Pvt Ltd', user: 'Client', dateTime: '2026-06-16 10:30 AM', status: 'Success' },
  { id: 'RA-002', activity: 'Approved GSTR-1', clientName: 'Green Traders', user: 'Ravi Kumar', dateTime: '2026-06-16 09:15 AM', status: 'Success' },
  { id: 'RA-003', activity: 'Generated Invoice INV-008', clientName: 'Sri Murugan Stores', user: 'Priya Sharma', dateTime: '2026-06-15 04:15 PM', status: 'Success' },
  { id: 'RA-004', activity: 'Failed Login Attempt', clientName: '-', user: 'Meena Devi', dateTime: '2026-06-15 02:10 PM', status: 'Failed' }
];

export const auditKpiData = {
  totalActivities: 12450,
  todayActivities: 245,
  loginEvents: 4250,
  failedLogins: 18,
  dataChanges: 3520,
  approvals: 1120,
  documentActivities: 1850,
  complianceActivities: 2310
};

export const auditLoginHistoryData = [
  { id: 'LH-001', userName: 'Admin', loginTime: '2026-06-16 09:00 AM', logoutTime: 'Active', ipAddress: '192.168.1.1', device: 'Windows PC', browser: 'Chrome', status: 'Successful' },
  { id: 'LH-002', userName: 'Ravi Kumar', loginTime: '2026-06-16 09:10 AM', logoutTime: 'Active', ipAddress: '192.168.1.5', device: 'MacBook Pro', browser: 'Safari', status: 'Successful' },
  { id: 'LH-003', userName: 'Meena Devi', loginTime: '2026-06-15 02:10 PM', logoutTime: '-', ipAddress: '192.168.1.72', device: 'MacBook Air', browser: 'Safari', status: 'Failed' },
  { id: 'LH-004', userName: 'Meena Devi', loginTime: '2026-06-15 02:12 PM', logoutTime: '-', ipAddress: '192.168.1.72', device: 'MacBook Air', browser: 'Safari', status: 'Locked' },
  { id: 'LH-005', userName: 'Priya Sharma', loginTime: '2026-06-14 10:30 AM', logoutTime: '2026-06-14 06:45 PM', ipAddress: '192.168.1.10', device: 'Windows PC', browser: 'Edge', status: 'Successful' }
];

export const auditApprovalHistoryData = [
  { id: 'AH-001', userName: 'Ravi Kumar', approvalType: 'GST Filing Approval', clientName: 'Green Traders', date: '2026-06-16 09:15 AM', status: 'Approved', remarks: 'GSTR-1 verified.' },
  { id: 'AH-002', userName: 'Admin', approvalType: 'User Approval', clientName: '-', date: '2026-06-15 11:20 AM', status: 'Approved', remarks: 'New staff account approved.' },
  { id: 'AH-003', userName: 'Ravi Kumar', approvalType: 'Invoice Approval', clientName: 'ABC Textiles Pvt Ltd', date: '2026-06-14 04:30 PM', status: 'Rejected', remarks: 'Amount mismatch in line items.' }
];

export const auditDocumentActivityData = [
  { id: 'DA-001', userName: 'Priya Sharma', clientName: 'ABC Textiles Pvt Ltd', documentName: 'HDFC_Statement_May.pdf', activity: 'Upload', date: '2026-06-15 04:45 PM', status: 'Success' },
  { id: 'DA-002', userName: 'Client', clientName: 'Green Traders', documentName: 'GST_Challan.pdf', activity: 'Download', date: '2026-06-15 02:10 PM', status: 'Success' },
  { id: 'DA-003', userName: 'Admin', clientName: 'Sri Murugan Stores', documentName: 'Old_Agreement.pdf', activity: 'Delete', date: '2026-06-14 11:00 AM', status: 'Success' }
];

export const auditComplianceActivityData = [
  { id: 'CA-001', userName: 'Arun Kumar', clientName: 'ABC Textiles Pvt Ltd', complianceType: 'GST', activity: 'GSTR-3B Filed', filingPeriod: 'May 2026', date: '2026-06-16 11:30 AM', status: 'Success' },
  { id: 'CA-002', userName: 'Meena Devi', clientName: 'Green Traders', complianceType: 'TDS', activity: 'Challan Generated', filingPeriod: 'Q1', date: '2026-06-15 03:20 PM', status: 'Warning' },
  { id: 'CA-003', userName: 'Priya Sharma', clientName: 'RK Constructions', complianceType: 'ITR', activity: 'ITR-3 Drafted', filingPeriod: 'AY 2026-27', date: '2026-06-14 10:15 AM', status: 'Success' }
];

export const securityEventsData = [
  { id: 'SE-001', event: 'Failed Login Attempt', user: 'Meena Devi', ipAddress: '192.168.1.72', date: '2026-06-15 02:10 PM', severity: 'Medium' },
  { id: 'SE-002', event: 'Locked Account', user: 'Meena Devi', ipAddress: '192.168.1.72', date: '2026-06-15 02:12 PM', severity: 'High' },
  { id: 'SE-003', event: 'Password Reset', user: 'Priya Sharma', ipAddress: '192.168.1.10', date: '2026-06-14 09:00 AM', severity: 'Low' },
  { id: 'SE-004', event: 'Unauthorized Access Attempt', user: 'Unknown', ipAddress: '203.0.113.45', date: '2026-06-13 11:45 PM', severity: 'High' }
];

export const systemActivityTimelineData = [
  { time: '11:30 AM', title: 'GST Return filed', description: 'Arun Kumar filed GSTR-3B for ABC Textiles.', type: 'compliance' },
  { time: '10:30 AM', title: 'New Client created', description: 'Admin added Sri Murugan Stores.', type: 'user' },
  { time: '09:15 AM', title: 'Filing Approved', description: 'Ravi Kumar approved GSTR-1 for Green Traders.', type: 'approval' },
  { time: '08:45 AM', title: 'System Backup', description: 'Automated daily backup completed successfully.', type: 'system' }
];

export const topActiveUsersData = [
  { name: 'Ravi Kumar', role: 'Manager', totalActivities: 1450, lastActivity: '10 mins ago' },
  { name: 'Priya Sharma', role: 'Staff Accountant', totalActivities: 1220, lastActivity: '25 mins ago' },
  { name: 'Admin', role: 'Super Admin', totalActivities: 980, lastActivity: '1 hour ago' }
];

export const auditAnalyticsData = {
  activityByModule: [
    { name: 'Compliance', value: 4500 },
    { name: 'Documents', value: 3200 },
    { name: 'Invoices', value: 2100 },
    { name: 'Client Mgmt', value: 1500 },
    { name: 'Auth', value: 1150 }
  ],
  loginTrend: [
    { name: 'Mon', logins: 120 },
    { name: 'Tue', logins: 150 },
    { name: 'Wed', logins: 180 },
    { name: 'Thu', logins: 160 },
    { name: 'Fri', logins: 140 },
    { name: 'Sat', logins: 40 },
    { name: 'Sun', logins: 20 }
  ],
  userActivityDist: [
    { name: 'Ravi Kumar', value: 35 },
    { name: 'Priya Sharma', value: 30 },
    { name: 'Admin', value: 15 },
    { name: 'Others', value: 20 }
  ],
  successVsFailed: [
    { name: 'Success', value: 95 },
    { name: 'Failed', value: 5 }
  ],
  complianceTrend: [
    { name: 'Jan', value: 400 },
    { name: 'Feb', value: 450 },
    { name: 'Mar', value: 800 },
    { name: 'Apr', value: 500 },
    { name: 'May', value: 600 },
    { name: 'Jun', value: 750 }
  ],
  documentTrend: [
    { name: 'Jan', value: 200 },
    { name: 'Feb', value: 250 },
    { name: 'Mar', value: 350 },
    { name: 'Apr', value: 300 },
    { name: 'May', value: 400 },
    { name: 'Jun', value: 450 }
  ]
};

export const auditAlertsData = [
  { id: 'ALT-001', type: 'Lockout', message: 'Meena Devi account locked (5 failed attempts).', time: '1 day ago' },
  { id: 'ALT-002', type: 'Suspicious', message: 'Login attempt from unrecognized IP 203.0.113.45.', time: '3 days ago' },
  { id: 'ALT-003', type: 'High Risk', message: 'Mass document deletion by Admin.', time: '5 days ago' }
];