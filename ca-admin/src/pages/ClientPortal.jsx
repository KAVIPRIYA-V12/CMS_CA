import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { 
  clientsData, complianceGstData, complianceItrData, complianceTdsData,
  invoicesData, documentsData, staffData, complianceNoticesData
} from '../data/mockData';
import { 
  FiLock, FiWifi, FiBattery, FiSettings, FiActivity, FiUser, 
  FiChevronRight, FiFolder, FiDollarSign, FiFileText, FiSend,
  FiUploadCloud, FiDownload, FiCheckCircle, FiAlertCircle, 
  FiHelpCircle, FiClock, FiPlus, FiArrowRight, FiInfo, 
  FiShield, FiRefreshCw, FiEye, FiPhone, FiMail, 
  FiMessageSquare, FiCheck, FiBell, FiSmartphone, FiUpload
} from 'react-icons/fi';

const ClientPortal = () => {
  const navigate = useNavigate();
  const [selectedClientId, setSelectedClientId] = useState(clientsData[0]?.id || 'C-001');
  const [activeTab, setActiveTab] = useState('filings');
  const [appTheme, setAppTheme] = useState('indigo'); // indigo, emerald, rose, slate
  
  // Simulation settings
  const [networkDelay, setNetworkDelay] = useState(false);
  const [isSimulatingLoading, setIsSimulatingLoading] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(2);
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Draft GSTR-3B ready for review", time: "Just now", type: "warning" },
    { id: 2, text: "New Invoice INV-24-005 generated", time: "2 hours ago", type: "info" }
  ]);
  const [showNotificationPopup, setShowNotificationPopup] = useState(false);
  const [latestNotification, setLatestNotification] = useState("");

  // Get active client
  const client = clientsData.find(c => c.id === selectedClientId) || clientsData[0];

  // Client data states (local to allow interactive simulation)
  const [allClientDocs, setAllClientDocs] = useState([]);
  const [allClientInvoices, setAllClientInvoices] = useState([]);
  const [filingsList, setFilingsList] = useState([]);
  
  // Interactive Upload states
  const [uploadCategory, setUploadCategory] = useState('KYC Documents');
  const [uploadDocName, setUploadDocName] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Interactive Payment states
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [paymentMode, setPaymentMode] = useState(''); // 'upi' or 'card'
  const [cardNo, setCardNo] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Interactive Filing Approve/Sign states
  const [filingToApprove, setFilingToApprove] = useState(null);
  const [otpInput, setOtpInput] = useState('');
  const [sentOtp, setSentOtp] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [isApproving, setIsApproving] = useState(false);

  // Interactive Chat states
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isManagerTyping, setIsManagerTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Initialize and Sync local simulation state when active client changes
  useEffect(() => {
    if (!client) return;

    // Load documents
    const clientDocs = documentsData.filter(d => d.clientName === client.businessName || d.clientName === client.name);
    setAllClientDocs(clientDocs);

    // Load invoices
    const clientInvoices = invoicesData.filter(i => i.clientName === client.businessName || i.clientName === client.name);
    setAllClientInvoices(clientInvoices);

    // Build Filings list from global data
    const gstFilings = complianceGstData.filter(f => f.clientName === client.businessName).map(f => ({ ...f, type: 'GST', title: f.returnType, period: f.filingPeriod }));
    const itrFilings = complianceItrData.filter(f => f.clientName === client.name || f.clientName === client.businessName).map(f => ({ ...f, type: 'ITR', title: f.returnType, period: f.assessmentYear }));
    const tdsFilings = complianceTdsData.filter(f => f.clientName === client.businessName).map(f => ({ ...f, type: 'TDS', title: f.formType, period: f.quarter }));
    
    setFilingsList([...gstFilings, ...itrFilings, ...tdsFilings]);

    // Reset payment & filing approvals
    setSelectedInvoice(null);
    setPaymentSuccess(false);
    setFilingToApprove(null);
    setOtpStep(false);

    // Initialize chat session
    setChatMessages([
      { sender: 'manager', text: `Hello ${client.name}! Welcome to your client dashboard. I am ${client.assignedManager}, your Dedicated Relationship Manager.`, time: '10:00 AM' },
      { sender: 'manager', text: `Your accounting and compliance files are up to date. You have ${gstFilings.filter(f => f.status !== 'Filed').length} filings requiring review. Let me know if you have any questions!`, time: '10:01 AM' }
    ]);

  }, [selectedClientId, client]);

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isManagerTyping]);

  // Tab switching with simulated network delay
  const handleTabChange = (tabId) => {
    if (networkDelay) {
      setIsSimulatingLoading(true);
      setTimeout(() => {
        setActiveTab(tabId);
        setIsSimulatingLoading(false);
      }, 700);
    } else {
      setActiveTab(tabId);
    }
  };

  // Switch Client
  const handleClientChange = (e) => {
    setSelectedClientId(e.target.value);
    toast.success(`Simulating session for: ${clientsData.find(c => c.id === e.target.value)?.name}`);
  };

  // Simulation: Trigger push notification
  const triggerPushNotification = (text = "Reminder: Approve GSTR-3B Draft Return") => {
    setLatestNotification(text);
    setUnreadNotifications(prev => prev + 1);
    setNotifications(prev => [
      { id: Date.now(), text, time: "Just now", type: "warning" },
      ...prev
    ]);
    setShowNotificationPopup(true);
    // Play alert sound if wanted
    toast.success("Notification sent to simulated device!", { icon: '🔔' });
    setTimeout(() => {
      setShowNotificationPopup(false);
    }, 4000);
  };

  // Simulation: Trigger request document
  const triggerDocRequest = () => {
    setIsManagerTyping(true);
    toast.success("CA Manager requesting document in chat...");
    setTimeout(() => {
      setIsManagerTyping(false);
      setChatMessages(prev => [
        ...prev,
        { sender: 'manager', text: `Hi ${client.name}, we are preparing your documentation and noticed that we are missing your recent bank statements. Could you please upload them in the Documents tab?`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
      ]);
      // Trigger notification too
      triggerPushNotification(`Request from ${client.assignedManager}: Please upload bank statements`);
    }, 1200);
  };

  // Simulating document upload
  const handleUploadSubmit = (e) => {
    e.preventDefault();
    if (!uploadDocName) {
      toast.error("Please enter a document name");
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate progress bar
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            const newDoc = {
              id: `DOC-NEW-${Date.now()}`,
              clientName: client.businessName,
              clientType: client.businessType,
              documentCategory: uploadCategory,
              documentType: uploadCategory.replace(' Documents', ''),
              fileName: uploadDocName.endsWith('.pdf') || uploadDocName.endsWith('.xlsx') ? uploadDocName : `${uploadDocName}.pdf`,
              fileSize: '1.8 MB',
              uploadedBy: 'Client',
              uploadedDate: new Date().toISOString().split('T')[0],
              expiryDate: '-',
              verificationStatus: 'Pending Verification',
              approvalStatus: 'Pending Approval',
              version: 'v1.0',
              lastUpdated: new Date().toISOString().split('T')[0],
              notes: 'Uploaded via simulated client portal.'
            };
            
            setAllClientDocs(prevDocs => [newDoc, ...prevDocs]);
            setIsUploading(false);
            setUploadDocName('');
            toast.success("Document uploaded successfully!");
            
            // Add activity inside chat from manager
            setIsManagerTyping(true);
            setTimeout(() => {
              setIsManagerTyping(false);
              setChatMessages(prevMsg => [
                ...prevMsg,
                { sender: 'manager', text: `Thank you for uploading "${newDoc.fileName}". I will review this and update your filing draft shortly.`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
              ]);
            }, 1000);

          }, 400);
          return 100;
        }
        return prev + 25;
      });
    }, 150);
  };

  // Simulating payment submission
  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (paymentMode === 'card' && (!cardNo || !cardExpiry || !cardCvv)) {
      toast.error("Please fill in card details");
      return;
    }

    setIsPaying(true);
    setTimeout(() => {
      setIsPaying(false);
      setPaymentSuccess(true);

      // Update outstanding amount in invoice list
      setAllClientInvoices(prevInvoices => 
        prevInvoices.map(inv => 
          inv.id === selectedInvoice.id 
            ? { ...inv, paymentStatus: 'Paid', paidAmount: inv.totalAmount, balanceAmount: 0 } 
            : inv
        )
      );

      toast.success("Payment Received Successfully!");
      
      // Auto close payment modal after delay
      setTimeout(() => {
        setSelectedInvoice(null);
        setPaymentSuccess(false);
        setPaymentMode('');
        setCardNo('');
        setCardExpiry('');
        setCardCvv('');
      }, 2000);

    }, 1500);
  };

  // Simulating Filing Sign/OTP
  const startFilingApproval = (filing) => {
    setFilingToApprove(filing);
    setOtpStep(false);
    setOtpInput('');
  };

  const sendOtpRequest = () => {
    const mockOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setSentOtp(mockOtp);
    setOtpStep(true);
    toast.success("OTP Sent to client mobile number!");
    
    // Send a push notification as well with the OTP
    triggerPushNotification(`CMS Verification Code: ${mockOtp}. Do not share this with anyone.`);
  };

  const verifyOtpAndSubmit = (e) => {
    e.preventDefault();
    if (otpInput !== sentOtp) {
      toast.error("Invalid verification code. Please check your messages.");
      return;
    }

    setIsApproving(true);
    setTimeout(() => {
      // Update local filing status
      setFilingsList(prev => 
        prev.map(f => 
          f.id === filingToApprove.id 
            ? { ...f, status: 'Filed', filingDate: new Date().toISOString().split('T')[0] } 
            : f
        )
      );

      setIsApproving(false);
      setFilingToApprove(null);
      setOtpStep(false);
      setOtpInput('');
      toast.success("Return signed & filed successfully!");

      // Manager reply
      setIsManagerTyping(true);
      setTimeout(() => {
        setIsManagerTyping(false);
        setChatMessages(prev => [
          ...prev,
          { sender: 'manager', text: `Great job! Your return has been officially submitted. The acknowledgment number will be generated by the department shortly.`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
        ]);
      }, 1500);

    }, 2000);
  };

  // Client sends chat message
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMessage = chatInput.trim();
    setChatMessages(prev => [
      ...prev,
      { sender: 'client', text: userMessage, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ]);
    setChatInput('');

    // Trigger Manager automated reply
    setIsManagerTyping(true);
    
    setTimeout(() => {
      setIsManagerTyping(false);
      let replyText = "";
      const lowerMsg = userMessage.toLowerCase();

      if (lowerMsg.includes('gst') || lowerMsg.includes('filing') || lowerMsg.includes('return')) {
        replyText = `Yes, your GSTR-3B return is drafted and ready for your review under the 'Filings' tab. Please review and authorize it using the mobile OTP verification.`;
      } else if (lowerMsg.includes('invoice') || lowerMsg.includes('bill') || lowerMsg.includes('pay') || lowerMsg.includes('outstanding')) {
        const outstanding = allClientInvoices.reduce((acc, curr) => curr.paymentStatus !== 'Paid' ? acc + curr.balanceAmount : acc, 0);
        replyText = outstanding > 0 
          ? `Your total outstanding balance is ₹${outstanding.toLocaleString()}. You can view your invoice list and pay securely under the 'Billing' tab in the portal.`
          : `All your billing files show fully paid. Thank you! Let me know if you need an copy of any specific receipt.`;
      } else if (lowerMsg.includes('document') || lowerMsg.includes('upload') || lowerMsg.includes('pan') || lowerMsg.includes('bank')) {
        replyText = `You can upload files directly through the 'Documents' tab. Once uploaded, they will be instantly verified by our team.`;
      } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
        replyText = `Hello! Hope you're doing well. Let me know how I can assist you with your compliance filings or accounts today.`;
      } else {
        replyText = `I have received your message regarding this. Let me check the records and I will follow up with you. You can also upload any files directly through the 'Documents' tab if required.`;
      }

      setChatMessages(prev => [
        ...prev,
        { sender: 'manager', text: replyText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
      ]);
    }, 1500);
  };

  // Color theme mapper
  const themeColors = {
    indigo: {
      primary: 'bg-indigo-600',
      text: 'text-indigo-600',
      border: 'border-indigo-600',
      hover: 'hover:bg-indigo-700',
      bgLight: 'bg-indigo-50',
      header: 'bg-indigo-700'
    },
    emerald: {
      primary: 'bg-emerald-600',
      text: 'text-emerald-600',
      border: 'border-emerald-600',
      hover: 'hover:bg-emerald-700',
      bgLight: 'bg-emerald-50',
      header: 'bg-emerald-700'
    },
    rose: {
      primary: 'bg-rose-600',
      text: 'text-rose-600',
      border: 'border-rose-600',
      hover: 'hover:bg-rose-700',
      bgLight: 'bg-rose-50',
      header: 'bg-rose-700'
    },
    slate: {
      primary: 'bg-slate-800',
      text: 'text-slate-800',
      border: 'border-slate-800',
      hover: 'hover:bg-slate-900',
      bgLight: 'bg-slate-100',
      header: 'bg-slate-900'
    }
  };

  const activeTheme = themeColors[appTheme] || themeColors.indigo;

  // Calculate compliance statistics
  const totalFilings = filingsList.length;
  const completedFilings = filingsList.filter(f => f.status === 'Filed').length;
  const pendingFilings = filingsList.filter(f => f.status !== 'Filed').length;
  const compliancePercentage = totalFilings > 0 ? Math.round((completedFilings / totalFilings) * 100) : 0;

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      
      {/* Page Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <FiSmartphone className="text-primary-500" />
            <span>Secure Client Portal Simulator</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Simulate and interact with the secure mobile view your CA customers use to sign filings, upload files, and pay invoices.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-400">Simulator Theme:</span>
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg">
            {['indigo', 'emerald', 'rose', 'slate'].map((theme) => (
              <button 
                key={theme} 
                onClick={() => setAppTheme(theme)}
                className={`w-6 h-6 rounded-full cursor-pointer transition-all border-2 ${
                  theme === 'indigo' ? 'bg-indigo-600' :
                  theme === 'emerald' ? 'bg-emerald-600' :
                  theme === 'rose' ? 'bg-rose-600' : 'bg-slate-700'
                } ${appTheme === theme ? 'border-white ring-2 ring-slate-800' : 'border-transparent'}`}
                title={`Switch to ${theme} theme`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Grid Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Controls & Client Information (col-span-5) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Panel 1: Session Selector & Simulator Actions */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <FiSettings className="text-indigo-600" />
                <span>Simulation Controls</span>
              </h3>
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
            </div>
            
            <div className="space-y-4">
              {/* Select Client */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Simulate Active Customer</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 font-semibold focus:outline-none focus:border-indigo-500 focus:bg-white transition-all cursor-pointer"
                  value={selectedClientId} 
                  onChange={handleClientChange}
                >
                  {clientsData.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.businessName})</option>
                  ))}
                </select>
              </div>

              {/* Simulation Toggles */}
              <div className="space-y-3 pt-2">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Interactive Test Triggers</span>
                
                {/* Trigger Push Notification */}
                <button
                  onClick={() => triggerPushNotification()}
                  className="w-full py-2.5 bg-indigo-50 hover:bg-indigo-100/80 border border-indigo-100 rounded-xl text-xs font-bold text-indigo-700 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <FiBell size={13} />
                  <span>Send OTP Notification (Biometric Trigger)</span>
                </button>

                {/* Trigger Document Request */}
                <button
                  onClick={triggerDocRequest}
                  className="w-full py-2.5 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-100 rounded-xl text-xs font-bold text-emerald-700 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <FiMessageSquare size={13} />
                  <span>Simulate "Request Document" Chat Message</span>
                </button>

                {/* Toggle Network Delay */}
                <label className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl cursor-pointer hover:bg-slate-100/55 transition-all">
                  <div className="flex items-center gap-2">
                    <FiRefreshCw className={`text-slate-500 ${networkDelay ? 'animate-spin' : ''}`} size={14} />
                    <div className="text-left">
                      <p className="text-xs font-bold text-slate-700">Simulate Network Delay</p>
                      <p className="text-[10px] text-slate-400">Adds 700ms latency to tab switching</p>
                    </div>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={networkDelay} 
                    onChange={() => setNetworkDelay(!networkDelay)} 
                    className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Panel 2: Profile Overview */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
              <FiUser className="text-indigo-600" />
              <span>Customer Details (Admin Sync)</span>
            </h3>

            {/* Profile Row */}
            <div className="flex items-center gap-3.5 pb-2">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 border border-indigo-100 flex items-center justify-center font-bold text-lg shadow-sm">
                {client.businessName ? client.businessName.charAt(0) : 'C'}
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800 leading-tight">{client.businessName}</h4>
                <p className="text-xs text-slate-400 mt-1 font-semibold">
                  Contact: {client.name} · {client.businessType}
                </p>
              </div>
            </div>

            {/* Credentials Info */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex flex-col justify-between">
                <span className="text-[9px] font-bold text-slate-400 uppercase leading-none">PAN Number</span>
                <span className="text-xs font-mono font-bold text-slate-800 mt-2">{client.pan}</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex flex-col justify-between">
                <span className="text-[9px] font-bold text-slate-400 uppercase leading-none">GSTIN ID</span>
                <span className="text-xs font-mono font-bold text-slate-800 mt-2 truncate" title={client.gstin}>{client.gstin || 'N/A'}</span>
              </div>
            </div>

            {/* Assignment & Compliance Summary */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2.5 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-semibold">Assigned Manager</span>
                <span className="font-bold text-slate-700">{client.assignedManager}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-semibold">Assigned Executive</span>
                <span className="font-bold text-slate-700">{client.assignedStaff}</span>
              </div>
              
              {/* Filing Bar */}
              <div className="border-t border-slate-200/50 pt-2 mt-2">
                <div className="flex justify-between text-[10px] font-bold mb-1">
                  <span className="text-slate-400 uppercase">Compliance Filing Health</span>
                  <span className="text-indigo-600">{compliancePercentage}% Completed</span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-indigo-600 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${compliancePercentage}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Quick Redirect Link */}
            <button 
              onClick={() => navigate(`/clients/${client.id}`)}
              className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
            >
              <span>View Full Admin Record</span>
              <FiArrowRight size={12} />
            </button>
          </div>

          {/* Panel 3: Security & Standard compliance info */}
          <div className="bg-gradient-to-r from-indigo-50/50 to-slate-50 rounded-2xl border border-indigo-100 p-5 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-indigo-600 shadow-sm border border-slate-100 flex-shrink-0">
              <FiShield size={18} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">Secure Client Access Framework</p>
              <p className="text-[10px] text-slate-500 mt-1 leading-normal">
                This simulator showcases client data using isolated sandboxed memory. Any uploads or payments are simulated locally and will reset when selecting a different client.
              </p>
            </div>
          </div>

        </div>

        {/* Right Side: High-Fidelity Mobile Device Mockup (col-span-7) */}
        <div className="lg:col-span-7 flex justify-center items-center p-4 lg:p-8 bg-slate-100 rounded-3xl border border-slate-200 shadow-inner w-full">
          
          {/* Smartphone Container */}
          <div className="relative w-[365px] h-[730px] bg-slate-950 rounded-[50px] shadow-2xl border-[12px] border-slate-900 flex flex-col overflow-hidden ring-[6px] ring-slate-800 ring-offset-4 ring-offset-slate-100">
            
            {/* Dynamic Island Notch */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-50 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-900/60 ml-auto mr-4"></div>
            </div>

            {/* Status Bar */}
            <div className={`h-11 px-6 ${activeTheme.header} text-white flex items-end justify-between pb-1.5 text-[10.5px] font-bold z-40 select-none transition-colors duration-300`}>
              <span>9:41 AM</span>
              <div className="flex items-center gap-1.5">
                <FiWifi size={10.5} />
                <span className="text-[8.5px] tracking-tighter">5G</span>
                <FiBattery size={11} className="rotate-0" />
              </div>
            </div>

            {/* App Content Frame */}
            <div className="flex-grow bg-slate-50 flex flex-col overflow-hidden h-[calc(100%-44px)] relative select-none">
              
              {/* App Notification Banner Pop Up */}
              {showNotificationPopup && (
                <div className="absolute top-2 left-3 right-3 bg-slate-900/95 text-white p-3 rounded-2xl shadow-xl z-50 border border-slate-800 flex items-start gap-2.5 animate-slideDown">
                  <div className={`p-1.5 rounded-lg ${activeTheme.primary} text-white`}>
                    <FiBell size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-indigo-400">CA Notification</p>
                    <p className="text-[11px] font-semibold text-slate-100 leading-tight mt-0.5">{latestNotification}</p>
                  </div>
                </div>
              )}

              {/* Main App Body */}
              <div className="flex-grow overflow-y-auto flex flex-col h-[calc(100%-60px)] pb-12">
                
                {/* App Header */}
                <div className={`${activeTheme.header} text-white p-5 pt-3 flex flex-col gap-3.5 flex-shrink-0 transition-colors duration-300 shadow-md`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <FiLock size={10} className="text-slate-300" />
                      <span className="text-[9px] font-extrabold tracking-widest text-slate-300 uppercase">Secure Client Portal</span>
                    </div>
                    <div className="relative">
                      <button 
                        onClick={() => {
                          setUnreadNotifications(0);
                          toast.success("Notification box opened (simulated)");
                        }}
                        className="p-1 rounded-full hover:bg-white/10 transition-colors relative"
                      >
                        <FiBell size={13} />
                        {unreadNotifications > 0 && (
                          <span className="absolute -top-1 -right-1 bg-rose-500 text-white font-black text-[8px] h-4 w-4 rounded-full flex items-center justify-center border-2 border-slate-900">
                            {unreadNotifications}
                          </span>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mt-0.5">
                    <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/10 flex items-center justify-center font-extrabold text-sm text-white shadow-inner">
                      {client.businessName ? client.businessName.charAt(0) : 'C'}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-white leading-tight truncate">{client.businessName}</h4>
                      <p className="text-[9px] text-slate-300 mt-1 font-semibold">
                        Manager: {client.assignedManager}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sub Tab Navigation */}
                <div className="flex bg-white border-b border-slate-100 flex-shrink-0 shadow-sm sticky top-0 z-30">
                  {[
                    { id: 'filings', name: 'Filings', icon: FiCheckCircle },
                    { id: 'documents', name: 'Documents', icon: FiFolder },
                    { id: 'billing', name: 'Billing', icon: FiDollarSign },
                    { id: 'support', name: 'Support', icon: FiMessageSquare }
                  ].map((tab) => {
                    const TabIcon = tab.icon;
                    const isTabActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => handleTabChange(tab.id)}
                        className={`flex-1 py-3 flex flex-col items-center gap-1 border-b-2 text-[10px] font-bold transition-all duration-200 cursor-pointer ${
                          isTabActive 
                            ? `border-indigo-600 text-indigo-600 bg-indigo-50/10 font-extrabold` 
                            : 'border-transparent text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        <TabIcon size={12} className={isTabActive ? 'text-indigo-600' : 'text-slate-400'} />
                        <span>{tab.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Screen Content Wrapper */}
                <div className="p-4 flex-1 relative min-h-[300px]">
                  
                  {/* Simulated Tab Loading Spinner */}
                  {isSimulatingLoading && (
                    <div className="absolute inset-0 bg-slate-50/80 flex items-center justify-center z-20">
                      <div className="flex flex-col items-center gap-2">
                        <FiRefreshCw size={24} className="text-indigo-600 animate-spin" />
                        <span className="text-[10px] font-bold text-slate-400">Secure sync...</span>
                      </div>
                    </div>
                  )}

                  {/* SCREEN VIEW: FILINGS */}
                  {activeTab === 'filings' && (
                    <div className="space-y-3.5">
                      <div className="flex justify-between items-center">
                        <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider">Compliance Filings</span>
                        <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                          AY 2025-26
                        </span>
                      </div>

                      {filingsList.length > 0 ? (
                        <div className="space-y-3">
                          {filingsList.map((filing) => (
                            <div 
                              key={filing.id} 
                              className="bg-white rounded-xl border border-slate-200/70 p-3.5 shadow-sm hover:shadow-md transition-shadow duration-150 flex flex-col gap-2.5"
                            >
                              <div className="flex items-start justify-between">
                                <div>
                                  <div className="flex items-center gap-1.5">
                                    <span className={`text-[8.5px] font-extrabold uppercase px-2 py-0.5 rounded ${
                                      filing.type === 'GST' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                                      filing.type === 'ITR' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                                      'bg-pink-50 text-pink-700 border border-pink-200'
                                    }`}>
                                      {filing.type}
                                    </span>
                                    <span className="text-[10px] font-bold text-slate-500">Period: {filing.period}</span>
                                  </div>
                                  <h5 className="text-[12px] font-bold text-slate-800 mt-1.5">{filing.title}</h5>
                                </div>
                                <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                                  filing.status === 'Filed' || filing.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                                  filing.status === 'Overdue' ? 'bg-rose-50 text-rose-700 border border-rose-200' :
                                  'bg-amber-50 text-amber-700 border border-amber-200'
                                }`}>
                                  {filing.status}
                                </span>
                              </div>

                              <div className="flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-50 pt-2 font-medium">
                                <span>Due: {filing.dueDate}</span>
                                {filing.filingDate && filing.filingDate !== '-' ? (
                                  <span className="text-emerald-600 font-bold">Filed: {filing.filingDate}</span>
                                ) : (
                                  <span className="text-slate-500">Staff: {filing.assignedStaff || client.assignedStaff}</span>
                                )}
                              </div>

                              {/* Sign Return Action Button */}
                              {filing.status !== 'Filed' && filing.status !== 'Completed' && (
                                <button 
                                  onClick={() => startFilingApproval(filing)}
                                  className="w-full mt-1 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[10px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1 shadow-sm"
                                >
                                  <FiLock size={9.5} />
                                  <span>Review & Authorize Return</span>
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-10 bg-white rounded-xl border border-slate-200/50 text-[10px] text-slate-400 font-bold">
                          No filings registered for this client.
                        </div>
                      )}
                    </div>
                  )}

                  {/* SCREEN VIEW: DOCUMENTS */}
                  {activeTab === 'documents' && (
                    <div className="space-y-4">
                      
                      {/* Upload Panel */}
                      <form onSubmit={handleUploadSubmit} className="bg-white rounded-xl border border-slate-200/80 p-3 shadow-sm flex flex-col gap-2.5">
                        <span className="text-[10px] font-black text-slate-700 uppercase">Upload Missing Document</span>
                        
                        <div className="grid grid-cols-2 gap-2">
                          <select 
                            value={uploadCategory} 
                            onChange={(e) => setUploadCategory(e.target.value)}
                            className="bg-slate-50 border border-slate-200 rounded-lg p-1.5 text-[9px] font-bold text-slate-600 focus:outline-none"
                          >
                            <option value="KYC Documents">KYC Details</option>
                            <option value="Bank Statements">Bank Statements</option>
                            <option value="GST Documents">GST Invoices</option>
                            <option value="Tax Returns">Tax Returns</option>
                          </select>
                          <input 
                            type="text" 
                            placeholder="e.g. HDFC Statement June" 
                            value={uploadDocName}
                            onChange={(e) => setUploadDocName(e.target.value)}
                            className="bg-slate-50 border border-slate-200 rounded-lg p-1.5 text-[9px] text-slate-700 focus:outline-none placeholder-slate-400 font-semibold"
                            required
                          />
                        </div>

                        {isUploading ? (
                          <div className="space-y-1 pt-1">
                            <div className="flex justify-between text-[8px] font-extrabold text-indigo-600">
                              <span>Uploading...</span>
                              <span>{uploadProgress}%</span>
                            </div>
                            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-indigo-600 h-full rounded-full transition-all duration-100" style={{ width: `${uploadProgress}%` }}></div>
                            </div>
                          </div>
                        ) : (
                          <button 
                            type="submit"
                            className="w-full py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-[9.5px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1"
                          >
                            <FiUploadCloud size={11} />
                            <span>Submit to CA Vault</span>
                          </button>
                        )}
                      </form>

                      {/* Documents List */}
                      <div className="space-y-2">
                        <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider block">Your Vault Documents</span>
                        
                        {allClientDocs.length > 0 ? (
                          <div className="space-y-2 max-h-[220px] overflow-y-auto custom-scrollbar">
                            {allClientDocs.map((doc) => (
                              <div key={doc.id} className="bg-white rounded-xl border border-slate-150 p-2.5 shadow-sm flex items-center justify-between gap-2.5">
                                <div className="flex items-center gap-2 min-w-0">
                                  <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center flex-shrink-0">
                                    <FiFileText size={12} />
                                  </div>
                                  <div className="min-w-0 text-left">
                                    <p className="text-[10.5px] font-bold text-slate-700 truncate leading-snug">{doc.fileName}</p>
                                    <p className="text-[8.5px] text-slate-400 font-semibold mt-0.5">
                                      {doc.documentCategory} · {doc.fileSize}
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-1.5 flex-shrink-0">
                                  <span className={`text-[7.5px] font-bold px-1.5 py-0.5 rounded ${
                                    doc.verificationStatus === 'Verified' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-amber-50 text-amber-600 border border-amber-100'
                                  }`}>
                                    {doc.verificationStatus === 'Verified' ? 'Verified' : 'Pending'}
                                  </span>
                                  <button 
                                    onClick={() => toast.success(`Simulating download of ${doc.fileName}...`)}
                                    className="p-1 text-slate-400 hover:text-indigo-600 rounded bg-slate-50 border border-slate-100 cursor-pointer"
                                    title="Download File"
                                  >
                                    <FiDownload size={10} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-8 bg-white rounded-xl border border-slate-200/50 text-[10px] text-slate-400 font-bold">
                            No documents found in vault.
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* SCREEN VIEW: BILLING & INVOICES */}
                  {activeTab === 'billing' && (
                    <div className="space-y-4">
                      
                      {/* Summary Card */}
                      <div className="bg-slate-900 text-white rounded-xl p-3.5 shadow-md flex items-center justify-between">
                        <div>
                          <p className="text-[8.5px] uppercase font-bold text-slate-400">Total Outstanding Balance</p>
                          <h4 className="text-base font-black mt-1">
                            ₹{allClientInvoices
                              .reduce((acc, curr) => curr.paymentStatus !== 'Paid' && curr.paymentStatus !== 'Cancelled' ? acc + curr.balanceAmount : acc, 0)
                              .toLocaleString()}
                          </h4>
                        </div>
                        <div className="p-2 bg-white/10 rounded-lg border border-white/10">
                          <FiDollarSign size={14} className="text-emerald-400" />
                        </div>
                      </div>

                      {/* Invoice list */}
                      <div className="space-y-2">
                        <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider block">Invoices & Receipts</span>
                        
                        {allClientInvoices.length > 0 ? (
                          <div className="space-y-2.5 max-h-[220px] overflow-y-auto custom-scrollbar">
                            {allClientInvoices.map((inv) => (
                              <div key={inv.id} className="bg-white rounded-xl border border-slate-200/70 p-3 shadow-sm flex flex-col gap-2">
                                <div className="flex justify-between items-start">
                                  <div>
                                    <div className="flex items-center gap-1.5">
                                      <span className="text-[10px] font-bold text-slate-800">{inv.invoiceNo}</span>
                                      <span className={`text-[8px] font-extrabold px-1.5 py-0.2 rounded-full border ${
                                        inv.paymentStatus === 'Paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                        inv.paymentStatus === 'Overdue' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                                        'bg-amber-50 text-amber-700 border-amber-200'
                                      }`}>
                                        {inv.paymentStatus}
                                      </span>
                                    </div>
                                    <p className="text-[10px] text-slate-400 font-bold mt-0.5">{inv.serviceType}</p>
                                  </div>
                                  <div className="text-right">
                                    <p className="text-[11.5px] font-black text-slate-800">₹{inv.totalAmount.toLocaleString()}</p>
                                    <p className="text-[8.5px] text-slate-400 font-semibold mt-0.5">Due: {inv.dueDate}</p>
                                  </div>
                                </div>

                                {inv.paymentStatus !== 'Paid' && inv.paymentStatus !== 'Cancelled' && (
                                  <button 
                                    onClick={() => setSelectedInvoice(inv)}
                                    className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[9.5px] font-black transition-all cursor-pointer flex items-center justify-center gap-1 mt-1 shadow-sm"
                                  >
                                    <span>Pay Securely</span>
                                    <FiChevronRight size={10} />
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-8 bg-white rounded-xl border border-slate-200/50 text-[10px] text-slate-400 font-bold">
                            No billing history found.
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* SCREEN VIEW: CHAT SUPPORT */}
                  {activeTab === 'support' && (
                    <div className="flex flex-col h-[320px] bg-white rounded-xl border border-slate-200 overflow-hidden shadow-inner">
                      
                      {/* Agent status */}
                      <div className="bg-slate-50 border-b border-slate-100 p-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-700">
                            {client.assignedManager ? client.assignedManager.charAt(0) : 'M'}
                          </div>
                          <div className="text-left">
                            <p className="text-[9.5px] font-extrabold text-slate-800">{client.assignedManager}</p>
                            <span className="text-[7.5px] text-slate-400 font-semibold flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
                              Active Rep
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => toast.success(`Calling manager ${client.assignedManager}...`)} className="p-1 rounded text-slate-400 hover:text-indigo-600 bg-white border border-slate-150 cursor-pointer">
                            <FiPhone size={10} />
                          </button>
                          <button onClick={() => toast.success(`Emailing rep: ${client.assignedManager.replace(' ', '').toLowerCase()}@caoffice.com`)} className="p-1 rounded text-slate-400 hover:text-indigo-600 bg-white border border-slate-150 cursor-pointer">
                            <FiMail size={10} />
                          </button>
                        </div>
                      </div>

                      {/* Chat messages scroll container */}
                      <div className="flex-grow p-3 space-y-2.5 overflow-y-auto custom-scrollbar flex flex-col">
                        {chatMessages.map((msg, index) => (
                          <div 
                            key={index} 
                            className={`flex flex-col max-w-[80%] ${
                              msg.sender === 'client' 
                                ? 'self-end items-end' 
                                : 'self-start items-start'
                            }`}
                          >
                            <div className={`p-2.5 rounded-2xl text-[10.5px] leading-normal ${
                              msg.sender === 'client'
                                ? 'bg-indigo-600 text-white rounded-tr-none'
                                : 'bg-slate-100 text-slate-800 rounded-tl-none'
                            }`}>
                              <p className="text-left font-medium whitespace-pre-wrap">{msg.text}</p>
                            </div>
                            <span className="text-[7.5px] text-slate-400 mt-1 font-bold px-1">{msg.time}</span>
                          </div>
                        ))}

                        {/* Manager Typing Indicator */}
                        {isManagerTyping && (
                          <div className="self-start flex flex-col items-start max-w-[80%]">
                            <div className="bg-slate-100 p-2.5 rounded-2xl rounded-tl-none flex items-center gap-1">
                              <div className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce"></div>
                              <div className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce delay-100"></div>
                              <div className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce delay-200"></div>
                            </div>
                          </div>
                        )}

                        <div ref={chatEndRef} />
                      </div>

                      {/* Message input */}
                      <form onSubmit={handleSendMessage} className="border-t border-slate-100 p-1.5 bg-slate-50 flex items-center gap-1.5">
                        <input 
                          type="text" 
                          placeholder="Type your message..." 
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-[10px] text-slate-800 focus:outline-none font-medium placeholder-slate-400"
                        />
                        <button 
                          type="submit" 
                          className="p-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl cursor-pointer"
                        >
                          <FiSend size={11} />
                        </button>
                      </form>
                    </div>
                  )}

                </div>
              </div>

              {/* Secure App Footer indicator */}
              <div className="absolute bottom-1.5 left-0 right-0 h-4 flex items-center justify-center z-50 pointer-events-none select-none">
                <div className="w-24 h-1 bg-slate-800/40 rounded-full"></div>
              </div>

            </div>

            {/* Simulated Filing Verification OTP Modal */}
            {filingToApprove && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl p-5 w-full max-w-[280px] shadow-2xl border border-slate-100 text-center flex flex-col gap-4 animate-scaleUp">
                  <div className="w-10 h-10 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mx-auto shadow-sm">
                    <FiLock size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-800">Authorize Return Submission</h4>
                    <p className="text-[10px] text-slate-400 mt-1">
                      You are about to sign and submit the drafted <span className="font-extrabold text-slate-700">{filingToApprove.title}</span> return for <span className="font-bold text-slate-700">{filingToApprove.period}</span>.
                    </p>
                  </div>

                  {!otpStep ? (
                    <div className="space-y-2 pt-1">
                      <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-left text-[9px] text-slate-500">
                        <span className="font-bold text-slate-700 block">Draft Summary:</span>
                        Filing Type: {filingToApprove.returnType || filingToApprove.title} <br />
                        Assigned Rep: {filingToApprove.assignedStaff || client.assignedStaff}
                      </div>
                      <button 
                        onClick={sendOtpRequest}
                        className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold rounded-xl cursor-pointer"
                      >
                        Request Secure OTP Sign
                      </button>
                      <button 
                        onClick={() => setFilingToApprove(null)}
                        className="w-full py-1.5 text-slate-500 text-[10px] font-semibold hover:underline cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={verifyOtpAndSubmit} className="space-y-3">
                      <div>
                        <input 
                          type="text" 
                          placeholder="Enter 6-digit OTP code"
                          value={otpInput}
                          onChange={(e) => setOtpInput(e.target.value)}
                          className="w-full text-center bg-slate-50 border border-slate-200 rounded-xl py-2 text-xs font-mono font-bold tracking-wider focus:outline-none focus:border-indigo-600 focus:bg-white"
                          maxLength={6}
                          required
                        />
                        <span className="text-[8px] text-slate-400 mt-1 block">OTP sent to +91 ******{client.mobile?.slice(-4) || '9999'}</span>
                      </div>

                      {isApproving ? (
                        <div className="flex items-center justify-center gap-1.5 py-1">
                          <FiRefreshCw size={10} className="animate-spin text-indigo-600" />
                          <span className="text-[10px] text-slate-500 font-bold">Submitting to Department...</span>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <button 
                            type="button" 
                            onClick={() => setOtpStep(false)}
                            className="flex-1 py-2 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-xl cursor-pointer"
                          >
                            Back
                          </button>
                          <button 
                            type="submit"
                            className="flex-1 py-2 bg-indigo-600 text-white text-[10px] font-bold rounded-xl cursor-pointer"
                          >
                            Sign & File
                          </button>
                        </div>
                      )}
                    </form>
                  )}
                </div>
              </div>
            )}

            {/* Simulated Mobile Billing payment modal */}
            {selectedInvoice && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl p-5 w-full max-w-[290px] shadow-2xl border border-slate-100 text-left flex flex-col gap-3 animate-scaleUp">
                  
                  {paymentSuccess ? (
                    <div className="py-8 text-center flex flex-col items-center gap-3">
                      <div className="w-12 h-12 bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center text-emerald-600 animate-scaleUp">
                        <FiCheck size={24} />
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-slate-800">Transaction Successful</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">Receipt RCT-{Math.floor(Math.random() * 900 + 100)} generated.</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                        <div>
                          <span className="text-[8px] font-bold text-slate-400 uppercase">Payment Summary</span>
                          <h4 className="text-xs font-bold text-slate-800 mt-0.5">{selectedInvoice.invoiceNo}</h4>
                        </div>
                        <button 
                          onClick={() => setSelectedInvoice(null)}
                          className="text-slate-400 hover:text-slate-700 text-xs font-black p-1 cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>

                      <div className="bg-slate-50 rounded-xl p-2.5 flex justify-between items-center text-[10px]">
                        <span className="text-slate-500 font-semibold">{selectedInvoice.serviceType}</span>
                        <span className="font-black text-slate-800">₹{selectedInvoice.totalAmount.toLocaleString()}</span>
                      </div>

                      {/* Payment Method Selector */}
                      {!paymentMode ? (
                        <div className="space-y-2 pt-1">
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block">Select Payment Mode</span>
                          
                          {/* UPI Option */}
                          <button 
                            onClick={() => setPaymentMode('upi')}
                            className="w-full p-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-[10px] font-bold text-slate-700 transition-all flex items-center gap-2 cursor-pointer"
                          >
                            <span className="w-4 h-4 bg-indigo-50 border border-indigo-200 rounded-full flex items-center justify-center text-[7px] text-indigo-700 font-extrabold">₹</span>
                            <span>Simulate Instant UPI (Scan QR)</span>
                          </button>

                          {/* Card Option */}
                          <button 
                            onClick={() => setPaymentMode('card')}
                            className="w-full p-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-[10px] font-bold text-slate-700 transition-all flex items-center gap-2 cursor-pointer"
                          >
                            <span className="w-4 h-4 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center text-[8px] text-emerald-700 font-extrabold">💳</span>
                            <span>Credit / Debit Card</span>
                          </button>
                        </div>
                      ) : (
                        <form onSubmit={handlePaymentSubmit} className="space-y-3.5 pt-1">
                          
                          {paymentMode === 'upi' ? (
                            <div className="text-center space-y-2.5 py-2">
                              {/* Inline custom SVG QR Code */}
                              <div className="w-24 h-24 bg-slate-100 border border-slate-200 rounded-xl mx-auto flex items-center justify-center p-2">
                                <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-slate-800">
                                  <path d="M3 3h4v4H3zM17 3h4v4h-4zM3 17h4v4H3zM9 3h2v2H9zM13 5h2v2h-2zM9 9h2v2H9zM13 9h2v2h-2zM9 13h2v2H9zM13 13h2v2h-2zM17 9h2v2h-2zM17 13h2v2h-2zM9 17h2v2H9zM13 17h2v2h-2zM17 17h2v2h-2zM5 5h0M19 5h0M5 19h0" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                              </div>
                              <p className="text-[8.5px] text-slate-400 leading-snug">
                                Scan the simulated merchant QR code using any UPI App or click below to force authorization.
                              </p>
                              
                              <button 
                                type="submit"
                                className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-black rounded-xl transition-all cursor-pointer"
                              >
                                Scan and Pay (Simulated)
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <div>
                                <input 
                                  type="text" 
                                  placeholder="Card Number"
                                  value={cardNo}
                                  onChange={(e) => setCardNo(e.target.value)}
                                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-[10px] focus:outline-none"
                                  maxLength={16}
                                  required
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <input 
                                  type="text" 
                                  placeholder="MM/YY"
                                  value={cardExpiry}
                                  onChange={(e) => setCardExpiry(e.target.value)}
                                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-[10px] focus:outline-none"
                                  maxLength={5}
                                  required
                                />
                                <input 
                                  type="password" 
                                  placeholder="CVV"
                                  value={cardCvv}
                                  onChange={(e) => setCardCvv(e.target.value)}
                                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-[10px] focus:outline-none"
                                  maxLength={3}
                                  required
                                />
                              </div>

                              <div className="flex gap-2 pt-2">
                                <button 
                                  type="button" 
                                  onClick={() => setPaymentMode('')}
                                  className="flex-1 py-2 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-xl cursor-pointer"
                                >
                                  Back
                                </button>
                                <button 
                                  type="submit"
                                  disabled={isPaying}
                                  className="flex-1 py-2 bg-emerald-600 text-white text-[10px] font-bold rounded-xl cursor-pointer disabled:bg-slate-400"
                                >
                                  {isPaying ? 'Processing...' : 'Pay Fee'}
                                </button>
                              </div>
                            </div>
                          )}
                        </form>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
};

export default ClientPortal;
