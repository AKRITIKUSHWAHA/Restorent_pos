import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Mail, User, Phone, CheckCircle2, Send, Sparkles, 
  Building2, MapPin, MessageSquare, AlertTriangle 
} from 'lucide-react';
import { submitDemoRequest } from '../../../services/commonApi';

const RequestDemoModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    city: '',
    serviceName: 'Restaurant POS',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle'); // 'idle' | 'success' | 'error'
  const [errors, setErrors] = useState({});
  const [backendError, setBackendError] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{10,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.serviceName) {
      newErrors.serviceName = 'Please select a software module';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setBackendError(null);

    try {
      // Send POST request centrally
      const response = await submitDemoRequest(formData);
      
      if (response && response.success) {
        setSubmitStatus('success');
      } else {
        setBackendError(response?.error || 'Failed to submit demo request. Please try again.');
        setSubmitStatus('error');
      }
    } catch (err) {
      console.error('[DemoRequest Central API Error] Failed to submit form:', err);
      setBackendError(err.response?.data?.error || 'A network error occurred. Please try again later.');
      setSubmitStatus('error');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    // Reset state on close
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      companyName: '',
      city: '',
      serviceName: 'Restaurant POS',
      message: '',
    });
    setErrors({});
    setBackendError(null);
    setSubmitStatus('idle');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-slate-950/85 backdrop-blur-md"
        />

        {/* Modal content card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative z-10 w-full max-w-xl bg-slate-900/95 border border-white/10 rounded-[32px] p-6 md:p-8 overflow-y-auto max-h-[90vh] shadow-2xl backdrop-blur-xl"
        >
          {/* Animated decorative glow blobs */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-6 right-6 p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>

          {submitStatus === 'idle' && (
            <>
              {/* Header */}
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-3">
                  <Sparkles size={12} className="animate-pulse" /> Live Demonstration
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-white leading-tight">
                  Request a Live <span className="text-gradient">Demo</span>
                </h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">
                  Experience Centralized Restaurant Innovation
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-500">
                      <User size={16} />
                    </div>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className={`w-full pl-12 pr-5 py-3 bg-slate-950/40 border rounded-2xl text-white font-semibold focus:ring-4 outline-none transition-all placeholder:text-slate-650 text-sm ${
                        errors.fullName 
                          ? 'border-rose-500/50 focus:ring-rose-500/20' 
                          : 'border-white/10 focus:ring-indigo-500/25 focus:border-indigo-500'
                      }`}
                    />
                  </div>
                  {errors.fullName && (
                    <span className="text-rose-500 text-[10px] font-bold mt-1 block ml-1">{errors.fullName}</span>
                  )}
                </div>

                {/* Email and Phone Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Email Address */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-500">
                        <Mail size={16} />
                      </div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@restaurant.com"
                        className={`w-full pl-12 pr-5 py-3 bg-slate-950/40 border rounded-2xl text-white font-semibold focus:ring-4 outline-none transition-all placeholder:text-slate-650 text-sm ${
                          errors.email 
                            ? 'border-rose-500/50 focus:ring-rose-500/20' 
                            : 'border-white/10 focus:ring-indigo-500/25 focus:border-indigo-500'
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <span className="text-rose-500 text-[10px] font-bold mt-1 block ml-1">{errors.email}</span>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                      Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-500">
                        <Phone size={16} />
                      </div>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98765 43210"
                        className={`w-full pl-12 pr-5 py-3 bg-slate-950/40 border rounded-2xl text-white font-semibold focus:ring-4 outline-none transition-all placeholder:text-slate-650 text-sm ${
                          errors.phone 
                            ? 'border-rose-500/50 focus:ring-rose-500/20' 
                            : 'border-white/10 focus:ring-indigo-500/25 focus:border-indigo-500'
                        }`}
                      />
                    </div>
                    {errors.phone && (
                      <span className="text-rose-500 text-[10px] font-bold mt-1 block ml-1">{errors.phone}</span>
                    )}
                  </div>
                </div>

                {/* Company Name and City Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Company Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                      Company Name (Optional)
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-500">
                        <Building2 size={16} />
                      </div>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        placeholder="Gila House Eats"
                        className="w-full pl-12 pr-5 py-3 bg-slate-950/40 border border-white/10 rounded-2xl text-white font-semibold focus:ring-4 focus:ring-indigo-500/25 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-650 text-sm"
                      />
                    </div>
                  </div>

                  {/* City */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                      City (Optional)
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-500">
                        <MapPin size={16} />
                      </div>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="Mumbai"
                        className="w-full pl-12 pr-5 py-3 bg-slate-950/40 border border-white/10 rounded-2xl text-white font-semibold focus:ring-4 focus:ring-indigo-500/25 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-650 text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Service Dropdown */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                    Restaurant Product / Service <span className="text-rose-500">*</span>
                  </label>
                  <select
                    name="serviceName"
                    value={formData.serviceName}
                    onChange={handleInputChange}
                    className="w-full px-5 py-3.5 bg-slate-950/60 border border-white/10 rounded-2xl text-white font-bold focus:ring-4 focus:ring-indigo-500/25 focus:border-indigo-500 outline-none transition-all text-sm cursor-pointer"
                  >
                    <option value="Restaurant POS" className="bg-slate-900 text-white">Restaurant POS</option>
                    <option value="Restaurant Management Software" className="bg-slate-900 text-white">Restaurant Management Software</option>
                    <option value="Restaurant Billing Software" className="bg-slate-900 text-white">Restaurant Billing Software</option>
                    <option value="Inventory Management" className="bg-slate-900 text-white">Inventory Management</option>
                    <option value="Kitchen Display System (KDS)" className="bg-slate-900 text-white">Kitchen Display System (KDS)</option>
                    <option value="QR Menu System" className="bg-slate-900 text-white">QR Menu System</option>
                    <option value="Online Ordering System" className="bg-slate-900 text-white">Online Ordering System</option>
                    <option value="Table Reservation System" className="bg-slate-900 text-white">Table Reservation System</option>
                    <option value="Multi Outlet Management" className="bg-slate-900 text-white">Multi Outlet Management</option>
                    <option value="Restaurant CRM" className="bg-slate-900 text-white">Restaurant CRM</option>
                    <option value="Custom Restaurant Software" className="bg-slate-900 text-white">Custom Restaurant Software</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                    Message (Optional)
                  </label>
                  <div className="relative">
                    <div className="absolute top-3.5 left-4 pointer-events-none text-slate-500">
                      <MessageSquare size={16} />
                    </div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your restaurant needs..."
                      rows="3"
                      className="w-full pl-12 pr-5 py-3 bg-slate-950/40 border border-white/10 rounded-2xl text-white font-semibold focus:ring-4 focus:ring-indigo-500/25 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-650 text-sm resize-none"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 mt-2 bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-2xl font-bold shadow-xl shadow-indigo-500/20 flex items-center justify-center gap-2 active:scale-[0.98] transition-all uppercase tracking-[0.2em] text-xs disabled:opacity-50"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>Submit Request <Send size={14} /></>
                  )}
                </button>
              </form>
            </>
          )}

          {submitStatus === 'success' && (
            /* Success confirmation screen */
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-8 flex flex-col items-center"
            >
              <div className="w-20 h-20 bg-yellow-500/10 border border-yellow-500/30 rounded-full flex items-center justify-center mb-6 shadow-[0_0_25px_rgba(234,179,8,0.25)]">
                <CheckCircle2 className="text-yellow-500 animate-bounce" size={42} />
              </div>
              <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-wide">
                Request Received!
              </h3>
              <p className="text-slate-300 text-sm max-w-md mb-8 leading-relaxed px-2">
                Thank you for your interest in <strong>Kiaan's Restaurant Core</strong>.
                <br /><br />
                Our Kiaan Technology team has received your demo request and will contact you shortly.
              </p>
              <button
                onClick={handleClose}
                className="w-full md:w-auto px-10 py-4 bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-2xl font-bold shadow-xl shadow-indigo-500/20 active:scale-[0.98] transition-all uppercase tracking-widest text-xs"
              >
                Close
              </button>
            </motion.div>
          )}

          {submitStatus === 'error' && (
            /* Error screen */
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-8 flex flex-col items-center"
            >
              <div className="w-20 h-20 bg-rose-500/10 border border-rose-500/30 rounded-full flex items-center justify-center mb-6 shadow-[0_0_25px_rgba(244,63,94,0.25)]">
                <AlertTriangle className="text-rose-500 animate-pulse" size={42} />
              </div>
              <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-wide">
                Request Failed
              </h3>
              <p className="text-slate-350 text-sm max-w-sm mb-8 leading-relaxed">
                {backendError || 'Something went wrong. Please try again later.'}
              </p>
              <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                <button
                  onClick={() => setSubmitStatus('idle')}
                  className="px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold text-xs uppercase tracking-wider transition-all"
                >
                  Try Again
                </button>
                <button
                  onClick={handleClose}
                  className="px-8 py-3.5 bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white rounded-xl font-bold text-xs uppercase tracking-wider shadow-lg shadow-rose-500/10 active:scale-[0.98] transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default RequestDemoModal;
