import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, AlertCircle, Building, User, Mail, Phone, Box, Zap } from 'lucide-react';
import { createSubscriptionOrder, verifySubscription } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const CreateAccountModal = ({ isOpen, onClose, selectedPlan }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    software: 'Kiaan POS',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [generatedPassword, setGeneratedPassword] = useState('');
  
  const { setAuthData, getDashboardPath } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreateAccount = async (e) => {
    e.preventDefault();
    setError(null);
    
    if (!formData.fullName || !formData.email || !formData.phone || !formData.company) {
      setError('All fields are required.');
      return;
    }

    setLoading(true);

    try {
      // 1. Create order
      const orderRes = await createSubscriptionOrder(selectedPlan.id);
      
      if (orderRes.isFree) {
        // Free Trial Registration
        const verifyRes = await verifySubscription({
          planId: selectedPlan.id,
          ...formData
        });
        
        if (verifyRes.success) {
          handleSuccess(verifyRes.data);
        } else {
          setError(verifyRes.message || 'Registration failed');
          setLoading(false);
        }
      } else {
        // Paid Plan - Open Razorpay
        if (!window.Razorpay) {
          setError('Payment gateway failed to load. Please try again.');
          setLoading(false);
          return;
        }

        const options = {
          key: orderRes.key,
          amount: orderRes.order.amount,
          currency: orderRes.order.currency,
          name: "Kiaan's Restaurant",
          description: `Subscription to ${selectedPlan.title}`,
          order_id: orderRes.order.id,
          handler: async function (response) {
            try {
              const verifyRes = await verifySubscription({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                planId: selectedPlan.id,
                ...formData
              });

              if (verifyRes.success) {
                handleSuccess(verifyRes.data);
              } else {
                setError(verifyRes.message || 'Registration failed after payment.');
              }
            } catch (err) {
              setError(err.response?.data?.message || err.message);
            }
          },
          prefill: {
            name: formData.fullName,
            email: formData.email,
            contact: formData.phone
          },
          theme: {
            color: '#4f46e5'
          },
          modal: {
            ondismiss: function() {
              setLoading(false);
            }
          }
        };

        const rzp1 = new window.Razorpay(options);
        rzp1.on('payment.failed', function (response){
          setError(response.error.description);
          setLoading(false);
        });
        rzp1.open();
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  const handleSuccess = (data) => {
    setLoading(false);
    setSuccess(true);
    setGeneratedPassword(data.generatedPassword);
    
    // Auto login
    setAuthData(data.user, data.token);
  };

  const handleGoToDashboard = () => {
    onClose();
    // Use timeout to allow modal animation to complete
    setTimeout(() => {
      navigate('/admin');
    }, 300);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
          onClick={success ? undefined : onClose}
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative z-10 w-full max-w-lg bg-slate-900 border border-white/10 rounded-3xl shadow-2xl overflow-hidden my-8"
        >
          {success ? (
            <div className="p-8 md:p-10 text-center">
              <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={40} className="text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Account Created!</h3>
              <p className="text-slate-400 mb-8">
                Your account has been successfully set up with the {selectedPlan?.title} plan.
              </p>

              <div className="bg-slate-800/50 rounded-2xl p-6 border border-white/5 mb-8 text-left">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Your Login Credentials</p>
                <div className="space-y-3">
                  <div>
                    <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1">Email</label>
                    <div className="text-white font-medium">{formData.email}</div>
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1">Generated Password</label>
                    <div className="flex items-center justify-between bg-slate-900 px-4 py-2 rounded-lg">
                      <span className="text-emerald-400 font-mono tracking-wider">{generatedPassword}</span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-2">Please save this password. You can change it later in settings.</p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleGoToDashboard}
                className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-bold hover:shadow-lg transition-all"
              >
                Go to Dashboard
              </button>
            </div>
          ) : (
            <>
              <div className="p-6 md:p-8 border-b border-white/10 flex justify-between items-center bg-slate-800/20">
                <div>
                  <h3 className="text-xl font-bold text-white">Create Account</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    You've selected the <span className="text-indigo-400 font-semibold">{selectedPlan?.title}</span> plan
                  </p>
                </div>
                <button 
                  onClick={onClose}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 md:p-8 overflow-y-auto max-h-[70vh]">
                {error && (
                  <div className="mb-6 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-sm font-medium">
                    <AlertCircle size={18} />
                    {error}
                  </div>
                )}

                <form className="space-y-5" onSubmit={handleCreateAccount}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2 col-span-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2"><Box size={12}/> Software</label>
                      <input 
                        type="text" 
                        value="Kiaan POS"
                        disabled
                        className="w-full px-5 py-3.5 bg-slate-950/50 border border-white/5 rounded-2xl text-slate-500 font-bold outline-none cursor-not-allowed text-sm" 
                      />
                    </div>
                    
                    <div className="space-y-2 col-span-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2"><Zap size={12}/> Selected Plan</label>
                      <input 
                        type="text" 
                        value={`${selectedPlan?.title} - ${selectedPlan?.price}${selectedPlan?.period}`}
                        disabled
                        className="w-full px-5 py-3.5 bg-slate-950/50 border border-white/5 rounded-2xl text-slate-500 font-bold outline-none cursor-not-allowed text-sm" 
                      />
                    </div>

                    <div className="space-y-2 col-span-2 md:col-span-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2"><User size={12}/> Full Name</label>
                      <input 
                        type="text" 
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full px-5 py-3.5 bg-slate-800/50 border border-white/5 rounded-2xl text-white font-bold focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-600 text-sm" 
                        placeholder="John Doe" 
                      />
                    </div>

                    <div className="space-y-2 col-span-2 md:col-span-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2"><Building size={12}/> Company</label>
                      <input 
                        type="text" 
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-5 py-3.5 bg-slate-800/50 border border-white/5 rounded-2xl text-white font-bold focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-600 text-sm" 
                        placeholder="The Bistro" 
                      />
                    </div>

                    <div className="space-y-2 col-span-2 md:col-span-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2"><Mail size={12}/> Email Address</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-5 py-3.5 bg-slate-800/50 border border-white/5 rounded-2xl text-white font-bold focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-600 text-sm" 
                        placeholder="john@example.com" 
                      />
                    </div>

                    <div className="space-y-2 col-span-2 md:col-span-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2"><Phone size={12}/> Phone</label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-5 py-3.5 bg-slate-800/50 border border-white/5 rounded-2xl text-white font-bold focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-600 text-sm" 
                        placeholder="+1 (555) 000-0000" 
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-bold hover:shadow-lg transition-all active:scale-[0.98] uppercase tracking-[0.2em] text-xs disabled:opacity-70 flex justify-center items-center"
                  >
                    {loading ? (
                       <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : selectedPlan?.id === 'starter' ? (
                      'Start Free Trial'
                    ) : (
                      `Pay ${selectedPlan?.price} & Subscribe`
                    )}
                  </button>
                </form>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CreateAccountModal;
