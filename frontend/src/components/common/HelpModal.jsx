import React, { useState, useEffect } from 'react';
import { Mail, HelpCircle, X, Phone, MessageSquare, Send, ChevronRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import api from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import { useSettings } from '@/context/SettingsContext';

const HelpModal = ({ onClose }) => {
  const { user } = useAuth();
  const { settings } = useSettings();
  const [activeTab, setActiveTab] = useState('contact');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    category: 'General Support',
    subject: '',
    description: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  // Pre-fill user data when user logs in or is available
  useEffect(() => {
    if (user) {
      setForm(prev => ({
        ...prev,
        name: user.name || prev.name,
        email: user.email || prev.email,
        phone: user.phone || prev.phone || ''
      }));
    }
  }, [user]);

  const categories = [
    'General Support', 'Login Issue', 'Billing & Payment',
    'Feature Request', 'Bug Report', 'Account Access'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await api.post('/support/public-ticket', form);
      setSubmitted(true);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to submit ticket. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div
        className="relative w-full max-w-md bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh] z-10 transform transition-all duration-300 scale-100"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-2xl flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-black text-sm uppercase tracking-tight text-slate-800">Help & Support</h3>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                {settings?.restaurantName || 'Restaurant SaaS'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex shrink-0 border-b border-slate-100">
          {[
            { id: 'contact', label: 'Contact Info' },
            { id: 'ticket', label: 'Raise a Ticket' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${
                activeTab === tab.id
                  ? 'border-primary text-primary bg-primary/5'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {activeTab === 'contact' ? (
            <div className="p-6 space-y-4 transition-all duration-300">
              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                Our support team is available Monday–Saturday, 9 AM – 7 PM IST.
              </p>

              <a
                href="mailto:info@kiaantechnology.com"
                className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-primary/5 border-2 border-transparent hover:border-primary/20 transition-all group"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Email Support</p>
                  <p className="text-sm font-black text-slate-700 mt-0.5">info@kiaantechnology.com</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-colors" />
              </a>

              <a
                href="tel:+919752100980"
                className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-primary/5 border-2 border-transparent hover:border-primary/20 transition-all group"
              >
                <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-emerald-500" />
                </div>
                <div className="flex-1">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Phone Support</p>
                  <p className="text-sm font-black text-slate-700 mt-0.5">+91 97521 00980</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-colors" />
              </a>

              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                <p className="text-[9px] font-black text-amber-600 uppercase tracking-widest mb-1">Response Time</p>
                <p className="text-xs font-bold text-amber-700">Usually responds within 2–4 business hours.</p>
              </div>

              <button
                onClick={() => setActiveTab('ticket')}
                className="w-full py-3 bg-primary text-white rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:bg-primary-hover transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                Raise a Support Ticket
              </button>
            </div>
          ) : submitted ? (
            <div className="p-8 flex flex-col items-center justify-center text-center gap-5 min-h-[300px] transition-all duration-300">
              <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
              </div>
              <div>
                <h4 className="text-xl font-black text-slate-800 uppercase">Ticket Raised!</h4>
                <p className="text-sm text-slate-500 font-medium mt-2 leading-relaxed">
                  Your support ticket has been submitted. Our team will contact you within 2–4 business hours.
                </p>
              </div>
              <button
                onClick={onClose}
                className="px-8 py-3 bg-primary text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20"
              >
                Done
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-6 space-y-4 transition-all duration-300"
            >
              {error && (
                <div className="flex items-center gap-3 p-3 bg-red-50 rounded-xl border border-red-100 text-red-600 text-xs font-bold">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Full Name *</label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/30 focus:bg-white rounded-xl outline-none font-bold text-sm transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Phone</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 9876543210"
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/30 focus:bg-white rounded-xl outline-none font-bold text-sm transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Email Address</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/30 focus:bg-white rounded-xl outline-none font-bold text-sm transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Issue Category</label>
                <select
                  value={form.category}
                  onChange={e => setForm({ ...form, category: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/30 focus:bg-white rounded-xl outline-none font-bold text-sm transition-all appearance-none"
                >
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Subject *</label>
                <input
                  required
                  type="text"
                  value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })}
                  placeholder="Brief summary of your issue"
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/30 focus:bg-white rounded-xl outline-none font-bold text-sm transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Description *</label>
                <textarea
                  required
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe your issue in detail..."
                  rows={4}
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/30 focus:bg-white rounded-xl outline-none font-bold text-sm transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-primary text-white rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 shadow-xl shadow-primary/20 hover:bg-primary-hover transition-all active:scale-95 disabled:opacity-60"
              >
                {submitting ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Ticket
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default HelpModal;
