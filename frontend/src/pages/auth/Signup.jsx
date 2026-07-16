import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserPlus, Mail, Lock, CheckCircle2, AlertCircle, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import foodHero from '../../assets/food-hero.png';

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    setError(null);
    if (!formData.fullName || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('All fields are required.');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Password and Confirm Password do not match.');
      return false;
    }
    return true;
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    const result = await signup(formData.fullName, formData.email, formData.password);
    setLoading(false);

    if (result.success) {
      setSuccess('Account created successfully. Please login.');
      setFormData({ fullName: '', email: '', password: '', confirmPassword: '' });
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="h-screen w-full bg-slate-950 flex shadow-2xl items-start md:items-center justify-center p-4 py-8 md:py-12 relative overflow-y-auto overflow-x-hidden scrollbar-hide">
      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 fixed">
        <div className="absolute top-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[35rem] h-[35rem] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-5xl bg-slate-900/70 border border-white/10 rounded-[40px] flex flex-col md:flex-row overflow-hidden backdrop-blur-xl shadow-2xl my-auto"
      >
        {/* Left Side: Info */}
        <div className="flex-1 relative overflow-hidden group min-h-[200px] md:min-h-full">
           <motion.img
             initial={{ scale: 1.1, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             transition={{ duration: 1.2 }}
             src={foodHero}
             alt="Restaurant Hero"
             className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-40"
           />
           <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20" />
           <div className="relative z-20 h-full flex flex-col justify-between p-6 md:p-12">
             <div className="flex items-center gap-3 mb-12">
                <img src="/logo.png" alt="Logo" className="w-12 h-12 object-contain" />
                <span className="text-2xl md:text-3xl font-black tracking-tight text-white drop-shadow-2xl font-display">Kiaan's <span className="font-light text-slate-400">Restaurant</span></span>
             </div>
             
             <div>
               <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
                 Build your dream restaurant with <span className="text-gradient">Kiaan POS</span>
               </h2>
               <p className="text-slate-200 mb-8 max-w-sm drop-shadow-md">
                 Join 500+ restaurants managing their orders, menu, billing, and staff with precision and automation.
               </p>

               <div className="space-y-4">
                  {[
                    '10-day free trial on all plans',
                    'No credit card required',
                    'Cancel at any time'
                  ].map(text => (
                    <div key={text} className="flex items-center gap-3 text-sm text-white font-medium drop-shadow-sm">
                      <CheckCircle2 size={18} className="text-emerald-400" /> {text}
                    </div>
                  ))}
               </div>
             </div>

             <div className="relative z-20 bg-slate-900/60 backdrop-blur-md p-6 rounded-3xl border border-white/10 mt-12 hidden md:block">
                <p className="italic text-sm text-slate-300">"Kiaan transformed our restaurant operations. Table management and order queues are so easy now!"</p>
                <div className="mt-2 font-bold text-white not-italic text-[10px] uppercase tracking-widest">— Arjun Mehta, Owner, The Bistro</div>
             </div>
           </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-[480px] p-6 md:p-12 bg-slate-900/80 border-l border-white/10 flex flex-col justify-center">
          <div className="mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight">Create Account</h3>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Join our restaurant management hub</p>
          </div>

          {error && (
            <div className="mb-6 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-sm font-medium">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 px-4 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-3 text-emerald-400 text-sm font-medium">
              <CheckCircle2 size={18} />
              {success}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSignup}>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
              <input 
                type="text" 
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-5 py-3.5 bg-slate-800/50 border border-white/5 rounded-2xl text-white font-bold focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all placeholder:text-slate-500 text-sm" 
                placeholder="John Doe" 
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-5 py-3.5 bg-slate-800/50 border border-white/5 rounded-2xl text-white font-bold focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all placeholder:text-slate-500 text-sm" 
                placeholder="john@restaurant.com" 
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
              <input 
                type="password" 
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-5 py-3.5 bg-slate-800/50 border border-white/5 rounded-2xl text-white font-bold focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all placeholder:text-slate-500 text-sm" 
                placeholder="••••••••" 
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Confirm Password</label>
              <input 
                type="password" 
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full px-5 py-3.5 bg-slate-800/50 border border-white/5 rounded-2xl text-white font-bold focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all placeholder:text-slate-500 text-sm" 
                placeholder="••••••••" 
              />
            </div>

            <button
              type="submit"
              disabled={loading || success}
              className="w-full py-4 mt-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-2xl font-bold hover:shadow-lg hover:shadow-purple-600/30 transition-all flex items-center justify-center gap-2 active:scale-[0.98] uppercase tracking-[0.2em] text-xs disabled:opacity-70"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Sign up <UserPlus className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-xs font-bold uppercase tracking-widest text-slate-500">
            Already have an account? <Link to="/login" className="text-purple-400 hover:text-purple-300 transition-colors ml-1">Log in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
