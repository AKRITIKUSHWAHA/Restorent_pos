import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare,
  Ticket,
  Send,
  ChevronRight,
  PlusCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  AlertCircle,
  ShieldCheck,
  User,
  Tag,
  AlertTriangle,
  HelpCircle,
  X
} from 'lucide-react';
import api from '@/services/api';
import { useAuth } from '@/context/AuthContext';

const SupportAndFaq = () => {
  const { user } = useAuth();
  
  // State variables
  const [activeTab, setActiveTab] = useState('list'); // 'list' | 'create' | 'chat'
  const [ticketSource, setTicketSource] = useState('my-tickets'); // 'my-tickets' | 'company-tickets'
  const [tickets, setTickets] = useState([]);
  const [activeTicket, setActiveTicket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [replyText, setReplyText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  // Create ticket form state
  const [form, setForm] = useState({
    subject: '',
    category: 'General Support',
    priority: 'Medium',
    description: ''
  });

  // FAQ state
  const [faqSearch, setFaqSearch] = useState('');
  const [expandedFaq, setExpandedFaq] = useState(null);

  const messagesEndRef = useRef(null);

  // Role check: Admin or Manager acts as Admin/HR
  const isAdminOrHR = user?.role_name?.toLowerCase() === 'admin' || user?.role_name?.toLowerCase() === 'manager';

  // Categories list
  const categories = [
    'Biometric Sync Issue',
    'Attendance Verification',
    'Face Registration',
    'Billing Issue',
    'Technical Bug',
    'Feature Request',
    'General Support'
  ];

  // Load tickets on component mount or tab/source change
  useEffect(() => {
    if (activeTab === 'list') {
      fetchTickets();
    }
  }, [activeTab, ticketSource]);

  // Scroll to bottom of chat when messages update
  useEffect(() => {
    if (activeTab === 'chat') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, activeTab]);

  const fetchTickets = async () => {
    setIsLoading(true);
    setError('');
    try {
      const endpoint = isAdminOrHR && ticketSource === 'company-tickets' 
        ? '/support/company-tickets' 
        : '/support/my-tickets';
      const response = await api.get(endpoint);
      setTickets(response.data.tickets || []);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to fetch tickets.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenChat = async (ticket) => {
    setActiveTicket(ticket);
    setActiveTab('chat');
    setIsLoading(true);
    setError('');
    try {
      const response = await api.get(`/support/ticket/${ticket.id}`);
      setMessages(response.data.messages || []);
      // If server returned ticket details, sync active ticket status
      if (response.data.ticket) {
        setActiveTicket(response.data.ticket);
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to retrieve ticket discussion.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      const response = await api.post('/support/create-ticket', form);
      if (response.data.success) {
        // Reset form
        setForm({
          subject: '',
          category: 'General Support',
          priority: 'Medium',
          description: ''
        });
        setActiveTab('list');
        fetchTickets();
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to submit ticket.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!replyText.trim() || !activeTicket) return;
    
    const currentReplyText = replyText;
    setReplyText('');
    setError('');
    try {
      const response = await api.post(`/support/reply/${activeTicket.id}`, { message: currentReplyText });
      if (response.data.success) {
        // Append local message for instant update
        const senderType = isAdminOrHR ? 'admin' : 'employee';
        setMessages(prev => [
          ...prev, 
          { 
            id: Date.now(), 
            message: currentReplyText, 
            sender_type: senderType, 
            created_at: new Date().toISOString() 
          }
        ]);
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to send message.');
      setReplyText(currentReplyText); // restore text on error
    }
  };

  const handleMarkResolved = async () => {
    if (!activeTicket) return;
    setError('');
    try {
      const response = await api.put(`/support/ticket/${activeTicket.id}/status`, { status: 'Resolved' });
      if (response.data.success) {
        setActiveTicket(prev => ({ ...prev, status: 'Resolved' }));
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to mark ticket resolved.');
    }
  };

  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'Critical':
        return 'bg-rose-500/10 text-rose-400 border border-rose-500/20';
      case 'High':
        return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'Medium':
        return 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20';
      case 'Low':
      default:
        return 'bg-slate-500/10 text-slate-400 border border-slate-500/20';
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Resolved':
        return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      case 'Closed':
        return 'bg-slate-500/10 text-slate-450 border border-slate-500/20';
      case 'In Progress':
      case 'Waiting For Client':
        return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'Open':
      default:
        return 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20';
    }
  };

  const getStatusStep = (status) => {
    switch (status) {
      case 'Open':
        return 1;
      case 'Assigned':
      case 'In Progress':
      case 'Waiting For Client':
        return 2;
      case 'Resolved':
        return 3;
      case 'Closed':
        return 4;
      default:
        return 1;
    }
  };

  const formatTime = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    return `${hours}:${minutes} ${ampm}`;
  };

  // FAQs
  const faqs = [
    {
      q: 'How do I synchronize biometric devices with the system?',
      a: 'Biometric sync requires the local service application to be running on your gateway PC. Go to Settings > Biometrics and click Sync Devices. Make sure your gateway status is green.'
    },
    {
      q: 'Why are attendance logs not reflecting in real-time?',
      a: 'Logs are pushed in batches every 5 minutes from the biometric device. If you see delays beyond 10 minutes, try restarting the Biometric Bridge agent or raise a ticket under Biometric Sync Issue.'
    },
    {
      q: 'How do I add face registrations for new employees?',
      a: 'Go to Staff Directory, click on the employee name, and select Face Registration. Position them 3 feet in front of your system camera or capture terminal, then follow the on-screen calibration prompts.'
    },
    {
      q: 'How do I upgrade our current SaaS plan or check invoices?',
      a: 'Administrators can manage subscriptions under Settings > Billing. Here you can change payment frequencies, view payment receipts, and upgrade options.'
    },
    {
      q: 'What should I do in case of biometric sensor hardware failure?',
      a: 'First, disconnect and reconnect the device USB/LAN cable. If the hardware warning remains, raise a Critical support ticket detailing the model name, and our hardware support desk will ship a replacement unit.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 flex flex-col font-sans select-none antialiased">
      <div className="max-w-6xl mx-auto w-full flex-grow flex flex-col space-y-6">
        
        {/* Error alert toast */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex items-center justify-between p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-2xl"
            >
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span className="text-xs font-semibold">{error}</span>
              </div>
              <button onClick={() => setError('')} className="p-1 hover:bg-rose-500/20 rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tab state render switcher */}
        {activeTab === 'list' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6 flex-grow flex flex-col"
          >
            {/* Header section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/40 p-6 rounded-3xl border border-slate-800/60 backdrop-blur-md">
              <div>
                <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white flex items-center gap-3">
                  <Ticket className="w-8 h-8 text-cyan-400" />
                  SUPPORT CENTER
                </h1>
                <p className="text-slate-400 text-xs mt-1.5 font-medium max-w-lg">
                  Submit a ticket for biometric sync, billing queries, face registration, and bugs. Our tech agents are online 24/7.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('create')}
                className="px-5 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 hover:scale-[1.02] active:scale-95 transition-all self-start md:self-auto"
              >
                <PlusCircle className="w-4 h-4" />
                Raise Ticket
              </button>
            </div>

            {/* Role based segmented control toggle */}
            {isAdminOrHR && (
              <div className="flex items-center p-1 bg-slate-900 border border-slate-800/80 rounded-2xl max-w-sm self-start">
                <button
                  onClick={() => setTicketSource('my-tickets')}
                  className={`flex-1 px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${
                    ticketSource === 'my-tickets'
                      ? 'bg-cyan-500 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Platform Issues
                </button>
                <button
                  onClick={() => setTicketSource('company-tickets')}
                  className={`flex-1 px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${
                    ticketSource === 'company-tickets'
                      ? 'bg-cyan-500 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Employee Issues
                </button>
              </div>
            )}

            {/* Tickets table area */}
            <div className="bg-slate-900/40 border border-slate-800/60 rounded-3xl overflow-hidden backdrop-blur-md shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800/60 bg-slate-900/60">
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400">Ticket No</th>
                      {ticketSource === 'company-tickets' && (
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400">Sender</th>
                      )}
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400">Subject</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400">Category</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400">Priority</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400">Status</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400">Created At</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/40">
                    {isLoading ? (
                      <tr>
                        <td colSpan={ticketSource === 'company-tickets' ? 8 : 7} className="px-6 py-12 text-center text-slate-500 font-medium text-xs">
                          <div className="flex justify-center items-center gap-3">
                            <div className="w-4 h-4 border-2 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin" />
                            Loading ticketing information...
                          </div>
                        </td>
                      </tr>
                    ) : tickets.length > 0 ? (
                      tickets.map((t) => (
                        <tr key={t.id} className="hover:bg-slate-900/30 transition-colors">
                          <td className="px-6 py-4 text-xs font-bold text-cyan-400">{t.ticket_number}</td>
                          {ticketSource === 'company-tickets' && (
                            <td className="px-6 py-4">
                              <div className="flex flex-col">
                                <span className="text-xs font-bold text-slate-200">{t.sender_name}</span>
                                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-0.5">{t.sender_role}</span>
                              </div>
                            </td>
                          )}
                          <td className="px-6 py-4 text-xs font-medium text-slate-200 truncate max-w-[200px]">{t.subject}</td>
                          <td className="px-6 py-4 text-xs text-slate-350">{t.category}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 text-[9px] font-black uppercase tracking-wider rounded-lg border ${getPriorityBadgeClass(t.priority)}`}>
                              {t.priority}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 text-[9px] font-black uppercase tracking-wider rounded-lg border ${getStatusBadgeClass(t.status)}`}>
                              {t.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-xs text-slate-400">
                            {new Date(t.created_at).toLocaleDateString(undefined, {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </td>
                          <td className="px-6 py-4 text-center">
                            <button
                              onClick={() => handleOpenChat(t)}
                              className="px-4 py-1.5 bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-slate-300 border border-slate-700/60 hover:border-cyan-400 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-1.5 mx-auto transition-all"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                              Chat
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={ticketSource === 'company-tickets' ? 8 : 7} className="px-6 py-16 text-center">
                          <Ticket className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                          <p className="text-slate-400 font-bold text-xs uppercase tracking-wider">No support tickets found</p>
                          <p className="text-slate-500 text-[10px] mt-1 font-medium">Any tickets raised will appear in this workspace.</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* FAQ Accordion Section */}
            <div className="bg-slate-900/40 border border-slate-800/60 rounded-3xl p-6 md:p-8 space-y-6 backdrop-blur-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/60 pb-5">
                <div className="flex items-center gap-3">
                  <HelpCircle className="w-6 h-6 text-cyan-400" />
                  <div>
                    <h2 className="text-lg font-black tracking-tight text-white uppercase leading-none">Frequently Asked Questions</h2>
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1.5">Common hardware and app support items</p>
                  </div>
                </div>
                <input
                  type="text"
                  placeholder="Search FAQ database..."
                  value={faqSearch}
                  onChange={e => setFaqSearch(e.target.value)}
                  className="px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-[10px] font-black uppercase tracking-widest outline-none focus:border-cyan-500 w-full sm:w-60 transition-all text-slate-200"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {faqs.filter(faq => {
                  const query = faqSearch.toLowerCase();
                  return faq.q.toLowerCase().includes(query) || faq.a.toLowerCase().includes(query);
                }).map((faq, idx) => (
                  <div key={idx} className="bg-slate-900/40 rounded-2xl border border-slate-800/50 overflow-hidden transition-all duration-300">
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between group"
                    >
                      <span className="text-xs font-bold text-slate-200 group-hover:text-cyan-400 transition-colors">
                        {faq.q}
                      </span>
                      <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform duration-300 shrink-0 ml-3 ${expandedFaq === idx ? 'rotate-90 text-cyan-400' : ''}`} />
                    </button>
                    {expandedFaq === idx && (
                      <div className="px-5 pb-4">
                        <p className="text-xs text-slate-400 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-900 shadow-inner">
                          {faq.a}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Raise Ticket View */}
        {activeTab === 'create' && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-xl mx-auto w-full bg-slate-900/40 border border-slate-800/60 p-6 md:p-8 rounded-3xl backdrop-blur-md flex flex-col space-y-6"
          >
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveTab('list')}
                className="p-2 bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl border border-slate-800 transition-all active:scale-95"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h1 className="text-lg font-black tracking-tight text-white uppercase leading-none">Submit a Support Ticket</h1>
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1.5">Raise hardware or technical issue desk ticket</p>
              </div>
            </div>

            <form onSubmit={handleCreateTicket} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Subject</label>
                <input
                  required
                  type="text"
                  value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })}
                  placeholder="e.g. Attendance synchronization fail at check-out"
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-850 focus:border-cyan-500 rounded-xl outline-none font-semibold text-xs text-slate-200 transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
                  <div className="relative">
                    <select
                      value={form.category}
                      onChange={e => setForm({ ...form, category: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-850 focus:border-cyan-500 rounded-xl outline-none font-semibold text-xs text-slate-200 appearance-none transition-all"
                    >
                      {categories.map(c => <option key={c} value={c} className="bg-slate-950">{c}</option>)}
                    </select>
                    <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 rotate-90 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Priority</label>
                  <div className="relative">
                    <select
                      value={form.priority}
                      onChange={e => setForm({ ...form, priority: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-850 focus:border-cyan-500 rounded-xl outline-none font-semibold text-xs text-slate-200 appearance-none transition-all"
                    >
                      <option value="Low" className="bg-slate-950">Low</option>
                      <option value="Medium" className="bg-slate-950">Medium</option>
                      <option value="High" className="bg-slate-950">High</option>
                      <option value="Critical" className="bg-slate-950">Critical</option>
                    </select>
                    <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 rotate-90 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Detailed Description</label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe your issue in detail. Add biometric bridge client version if applicable..."
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-850 focus:border-cyan-500 rounded-xl outline-none font-semibold text-xs text-slate-200 resize-none transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/10 active:scale-98 disabled:opacity-60 transition-all mt-4"
              >
                {isSubmitting ? (
                  <div className="w-4 h-4 border-2 border-slate-950/20 border-t-slate-950 rounded-full animate-spin" />
                ) : (
                  <>
                    <Ticket className="w-3.5 h-3.5" />
                    Submit Support Ticket
                  </>
                )}
              </button>
            </form>
          </motion.div>
        )}

        {/* Support Chat Workspace */}
        {activeTab === 'chat' && activeTicket && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-grow bg-slate-900/40 border border-slate-800/60 rounded-3xl backdrop-blur-md flex flex-col overflow-hidden h-[calc(100vh-140px)] max-h-[800px] shadow-sm"
          >
            {/* Chat header */}
            <div className="p-5 border-b border-slate-800/60 bg-slate-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setActiveTab('list');
                    setActiveTicket(null);
                    setMessages([]);
                  }}
                  className="p-2 bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl border border-slate-800 transition-all active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-sm font-bold text-white leading-none">{activeTicket.subject}</h2>
                    <span className="text-[10px] font-bold text-cyan-400">({activeTicket.ticket_number})</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`px-2 py-0.5 text-[8px] font-black uppercase tracking-wider rounded border ${getPriorityBadgeClass(activeTicket.priority)}`}>
                      {activeTicket.priority} Priority
                    </span>
                    <span className={`px-2 py-0.5 text-[8px] font-black uppercase tracking-wider rounded border ${getStatusBadgeClass(activeTicket.status)}`}>
                      {activeTicket.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button: Mark Resolved (Only visible to admin viewing an employee issue or client issue) */}
              {isAdminOrHR && activeTicket.status !== 'Resolved' && activeTicket.status !== 'Closed' && (
                <button
                  onClick={handleMarkResolved}
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-450 text-slate-950 font-black text-[10px] uppercase tracking-widest rounded-xl transition-all self-start sm:self-auto hover:scale-[1.02] active:scale-95"
                >
                  Mark Resolved
                </button>
              )}
            </div>

            {/* Progress Stepper */}
            <div className="p-4 bg-slate-900/30 border-b border-slate-800/30 shrink-0">
              <div className="max-w-2xl mx-auto flex items-center justify-between relative px-2">
                {/* Connector line */}
                <div className="absolute top-[18px] left-6 right-6 h-[2px] bg-slate-800 -z-10" />
                
                {/* Active progress highlight */}
                <div 
                  className="absolute top-[18px] left-6 h-[2px] bg-gradient-to-r from-cyan-500 to-emerald-500 transition-all duration-500 -z-10"
                  style={{ 
                    width: `${((getStatusStep(activeTicket.status) - 1) / 3) * 100}%`,
                    maxWidth: 'calc(100% - 48px)'
                  }} 
                />

                {/* Steps */}
                {[
                  { step: 1, label: 'Submitted', key: 'Open' },
                  { step: 2, label: 'In Progress', key: 'In Progress' },
                  { step: 3, label: 'Resolved', key: 'Resolved' },
                  { step: 4, label: 'Closed', key: 'Closed' }
                ].map((s) => {
                  const currentActiveStep = getStatusStep(activeTicket.status);
                  const isCompleted = currentActiveStep >= s.step;
                  const isActive = currentActiveStep === s.step;
                  
                  return (
                    <div key={s.step} className="flex flex-col items-center">
                      <div 
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-black transition-all border duration-500 ${
                          isCompleted
                            ? s.step === 3 
                              ? 'bg-emerald-500 border-emerald-400 text-slate-950 shadow-md shadow-emerald-500/20'
                              : 'bg-cyan-500 border-cyan-400 text-slate-950 shadow-md shadow-cyan-500/20'
                            : 'bg-slate-900 border-slate-800 text-slate-500'
                        }`}
                      >
                        {isCompleted && s.step < currentActiveStep ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          s.step
                        )}
                      </div>
                      <span className={`text-[9px] font-black uppercase tracking-widest mt-2 transition-colors duration-500 ${
                        isActive 
                          ? s.step === 3 
                            ? 'text-emerald-400' 
                            : 'text-cyan-400' 
                          : isCompleted 
                            ? 'text-slate-200' 
                            : 'text-slate-500'
                      }`}>
                        {s.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Message Timeline */}
            <div className="flex-grow overflow-y-auto p-6 space-y-4 bg-slate-950/40">
              {isLoading ? (
                <div className="h-full flex justify-center items-center text-slate-500 text-xs font-medium">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 border-2 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin" />
                    Loading discussion history...
                  </div>
                </div>
              ) : messages.length > 0 ? (
                messages.map((m) => {
                  // Determine alignment
                  // If logged in user is admin, messages from 'admin' are right-aligned (Me).
                  // If logged in user is normal employee, messages from 'employee' or 'client' are right-aligned (Me).
                  const isAdminSender = m.sender_type === 'admin';
                  const isMe = isAdminOrHR ? isAdminSender : !isAdminSender;

                  return (
                    <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                        {/* Sender info */}
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1 px-1">
                          {isMe ? 'Me' : m.sender_type === 'admin' ? 'Super Admin' : 'Staff / Employee'}
                        </span>
                        {/* Bubble */}
                        <div 
                          className={`px-4 py-3 text-xs font-medium leading-relaxed border shadow-sm ${
                            isMe 
                              ? 'bg-cyan-500 text-slate-950 border-cyan-400 rounded-2xl rounded-br-none' 
                              : 'bg-slate-900 text-slate-200 border-slate-800 rounded-2xl rounded-bl-none'
                          }`}
                        >
                          <p className="whitespace-pre-line">{m.message}</p>
                        </div>
                        {/* Time */}
                        <span className="text-[8px] text-slate-550 mt-1 px-1 font-semibold">
                          {formatTime(m.created_at)}
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="h-full flex flex-col justify-center items-center text-slate-600">
                  <MessageSquare className="w-8 h-8 mb-2 text-slate-700" />
                  <p className="text-[10px] font-black uppercase tracking-widest">No messages in timeline</p>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Reply Form */}
            <div className="p-4 border-t border-slate-800/60 bg-slate-900/30 shrink-0">
              {activeTicket.status === 'Closed' ? (
                <div className="flex items-center gap-3 p-4 bg-slate-900 border border-slate-850 rounded-2xl text-slate-400 text-xs font-semibold justify-center">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  This ticket has been closed.
                </div>
              ) : (
                <form onSubmit={handleSendReply} className="flex gap-3">
                  <input
                    type="text"
                    value={replyText}
                    onChange={e => setReplyText(e.target.value)}
                    placeholder="Type your message reply here..."
                    className="flex-grow px-4 py-3.5 bg-slate-950 border border-slate-850 focus:border-cyan-500 rounded-2xl outline-none font-semibold text-xs text-slate-200 transition-all"
                  />
                  <button
                    type="submit"
                    className="px-5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/10 active:scale-95 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span className="hidden sm:inline">Send</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
};

export default SupportAndFaq;
