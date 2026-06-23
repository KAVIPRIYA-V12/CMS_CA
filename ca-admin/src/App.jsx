import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AdminLayout from './layouts/AdminLayout';
import Dashboard from './pages/Dashboard';
import ClientManagement from './pages/ClientManagement';
import ClientProfile from './pages/ClientProfile';
import Accounts from './pages/Accounts';
import Compliance from './pages/Compliance';
import ComplianceCalendar from './pages/ComplianceCalendar';
import Documents from './pages/Documents';
import Invoices from './pages/Invoices';
import Payments from './pages/Payments';
import StaffManagement from './pages/StaffManagement';
import Reports from './pages/Reports';
import UserManagement from './pages/UserManagement';
import Notifications from './pages/Notifications';
import AuditLogs from './pages/AuditLogs';
import Settings from './pages/Settings';
import ClientPortal from './pages/ClientPortal';

function App() {
  return (
    <Router>
      <Toaster 
        position="top-right" 
        containerStyle={{ zIndex: 99999 }}
        toastOptions={{
          duration: 3000,
          style: {
            background: '#333',
            color: '#fff',
            fontSize: '14px',
            borderRadius: '8px',
            padding: '12px 16px',
          },
          success: {
            iconTheme: { primary: '#10b981', secondary: '#fff' },
          },
        }}
      />
      <Routes>
        <Route path="/" element={<AdminLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="clients" element={<ClientManagement />} />
          <Route path="clients/:id" element={<ClientProfile />} />
          <Route path="accounts" element={<Accounts />} />
          <Route path="compliance" element={<Compliance />} />
          <Route path="compliance-calendar" element={<ComplianceCalendar />} />
          <Route path="documents" element={<Documents />} />
          <Route path="invoices" element={<Invoices />} />
          <Route path="payments" element={<Payments />} />
          <Route path="staff" element={<StaffManagement />} />
          <Route path="reports" element={<Reports />} />
          <Route path="user-management" element={<UserManagement />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="audit-logs" element={<AuditLogs />} />
          <Route path="settings" element={<Settings />} />
          <Route path="client-portal" element={<ClientPortal />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
